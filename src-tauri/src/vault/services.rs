//! Native admission adapter. Call under the host's existing shared file IO gate.
mod background;
use super::VaultManager;
use lapis_app_core::{
    embedding::host::NativeEmbeddingHost,
    services::{BackupStorage, Client, DatabaseStorage, Runtime, TaskStorage, VaultService},
    vault::VaultRoot,
};
use lapis_app_protocol::files::{FileCommand, FileValue};
use std::{
    collections::{HashMap, HashSet},
    io,
    path::Path,
    sync::{Arc, Mutex},
};
use uuid::Uuid;

/// Every new shell resolves Desktop's on-disk launch policy (LD-TERM-001).
fn terminal_runtime(runtime: Runtime) -> Runtime {
    runtime.with_terminal_launch(|root, _| crate::terminal::policy::launch(root))
}

pub struct VaultServices {
    pub content: Arc<lapis_app_core::services::content::ContentGrants>,
    runtime: Runtime,
    profile: Option<VaultRoot>,
    clients: HashMap<String, Arc<Client>>,
    detached: HashSet<Uuid>,
}
impl Default for VaultServices {
    fn default() -> Self {
        Self {
            runtime: terminal_runtime(Runtime::default()),
            profile: None,
            clients: HashMap::new(),
            detached: HashSet::new(),
            content: Arc::new(lapis_app_core::services::content::ContentGrants::disabled()),
        }
    }
}
impl VaultServices {
    /// Connect the packaged skills and installed Tasks provider to loopback access.
    pub fn with_cli_operations(
        mut self,
        bundles: Vec<lapis_app_core::skills::PackagedSkill>,
    ) -> io::Result<Self> {
        use lapis_app_core::{
            services::{content::ContentGrants, plugin_operations::OperationRegistry},
            skills::provider::SkillsProvider,
        };
        let mut operations = OperationRegistry::default();
        operations
            .register(Arc::new(SkillsProvider::default().with_bundled(bundles)))
            .map_err(|error| io::Error::other(error.message))?;
        operations
            .register_installed(Arc::new(lapis_task_operations::TaskOperations))
            .map_err(|error| io::Error::other(error.message))?;
        self.content = Arc::new(ContentGrants::with_operations(Arc::new(operations)));
        Ok(self)
    }

    pub fn with_remotes(mut self, storage: lapis_app_core::services::RemoteStorage) -> Self {
        self.runtime = self.runtime.with_remotes(storage);
        self
    }
    /// Response delivery cannot attach a new client or revive a retired session.
    pub fn verify_client(
        &self,
        vaults: &VaultManager,
        session: &str,
        client: &Arc<Client>,
    ) -> io::Result<()> {
        vaults.get(session)?.verify_physical_root()?;
        if !self
            .clients
            .get(session)
            .is_some_and(|current| Arc::ptr_eq(current, client))
        {
            return Err(io::Error::new(
                io::ErrorKind::PermissionDenied,
                "Native client was retired",
            ));
        }
        Ok(())
    }
    /// Installation policy selects the shared owner, never an IPC-supplied path.
    pub fn new(profile: &Path) -> io::Result<Self> {
        let profile = VaultRoot::open(profile)?;
        for name in ["databases", "models"] {
            if let Err(error) = profile.mkdir(name, false)
                && error.kind() != io::ErrorKind::AlreadyExists
            {
                return Err(error);
            }
            let directory = profile.open_directory(name)?;
            #[cfg(unix)]
            {
                use std::os::unix::fs::PermissionsExt;
                directory
                    .open(".")?
                    .into_std()
                    .set_permissions(std::fs::Permissions::from_mode(0o700))?;
            }
            #[cfg(not(unix))]
            drop(directory);
        }
        let embeddings = NativeEmbeddingHost::managed(&profile.path().join("models"))
            .map_err(io::Error::other)?;
        let storage = DatabaseStorage::new(&profile.path().join("databases"), embeddings)
            .map_err(io::Error::other)?;
        profile.verify_physical_root()?;
        Ok(Self {
            runtime: terminal_runtime(Runtime::with_database(storage)),
            content: Arc::new(lapis_app_core::services::content::ContentGrants::disabled()),
            profile: Some(profile),
            clients: HashMap::new(),
            detached: HashSet::new(),
        })
    }

    pub fn new_with_backup(
        profile: &Path,
        history: &Path,
        files: Arc<Mutex<()>>,
    ) -> io::Result<Self> {
        let mut services = Self::new(profile)?;
        let mut directories = std::fs::DirBuilder::new();
        directories.recursive(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::DirBuilderExt;
            directories.mode(0o700);
        }
        directories.create(history)?;
        let storage = BackupStorage::new(history)
            .map_err(io::Error::other)?
            .with_files_gate(files)
            .with_history_indexing(true);
        services.runtime = services.runtime.with_backup(storage);
        Ok(services)
    }

    pub fn with_tasks(mut self, profile: &Path) -> io::Result<Self> {
        let root = VaultRoot::open(profile)?;
        if let Err(error) = root.mkdir("tasks", false)
            && error.kind() != io::ErrorKind::AlreadyExists
        {
            return Err(error);
        }
        let directory = root.open_directory("tasks")?;
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            directory
                .open(".")?
                .into_std()
                .set_permissions(std::fs::Permissions::from_mode(0o700))?;
        }
        #[cfg(not(unix))]
        drop(directory);
        root.verify_physical_root()?;
        self.runtime = self
            .runtime
            .with_tasks(TaskStorage::new(&root.path().join("tasks")).map_err(io::Error::other)?);
        Ok(self)
    }

    pub fn with_turns(
        mut self,
        profile: &Path,
        policy: Arc<dyn lapis_app_core::services::AgentPolicy>,
        runtime: tokio::runtime::Handle,
    ) -> io::Result<Self> {
        let root = VaultRoot::open(profile)?;
        if let Err(error) = root.mkdir("turns", false)
            && error.kind() != io::ErrorKind::AlreadyExists
        {
            return Err(error);
        }
        let directory = root.open_directory("turns")?;
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            directory
                .open(".")?
                .into_std()
                .set_permissions(std::fs::Permissions::from_mode(0o700))?;
        }
        root.verify_physical_root()?;
        let storage =
            lapis_app_core::services::TurnStorage::new(&root.path().join("turns"), policy, runtime)
                .map_err(io::Error::other)?;
        self.runtime = self.runtime.with_turns(storage);
        Ok(self)
    }

    pub fn client(&mut self, vaults: &VaultManager, session: &str) -> io::Result<Arc<Client>> {
        let root = vaults.get(session)?;
        root.verify_physical_root()?;
        if let Some(profile) = &self.profile {
            profile.verify_physical_root()?;
            if profile.path().starts_with(root.path()) || root.path().starts_with(profile.path()) {
                return Err(io::Error::new(
                    io::ErrorKind::PermissionDenied,
                    "Native profile, database and model storage must stay outside vault content",
                ));
            }
        }
        if !self.clients.contains_key(session) {
            let id = Uuid::parse_str(&vaults.descriptor(session)?.profile_id)
                .map_err(|_| io::Error::other("Invalid native vault identity"))?;
            let service = self
                .runtime
                .admit_root(id, root.try_clone()?)
                .map_err(io::Error::other)?;
            self.clients.insert(
                session.into(),
                Arc::new(service.attach().map_err(io::Error::other)?),
            );
            self.detached.remove(&id);
        }
        Ok(self.clients[session].clone())
    }

    /// Retain the admitted vault owner for work outside the NativeHost mutex.
    pub fn service(
        &mut self,
        vaults: &VaultManager,
        session: &str,
    ) -> io::Result<Arc<VaultService>> {
        let client = self.client(vaults, session)?;
        self.runtime
            .get(client.descriptor().vault_id)
            .map_err(io::Error::other)
    }

    pub fn files(
        &mut self,
        vaults: &VaultManager,
        session: &str,
        command: FileCommand,
    ) -> io::Result<FileValue> {
        self.client(vaults, session)?
            .files(command)
            .map_err(io::Error::other)
    }
    /// Explicit vault closure, not a client/window disconnection. Never hold the
    /// file IO gate while a service drains its previously admitted workers.
    pub fn close(&mut self, vaults: &VaultManager, session: &str) -> io::Result<()> {
        vaults.get(session)?;
        if let Some(client) = self.clients.get(session) {
            let id = client.descriptor().vault_id;
            // Host admissions, not temporary Arc clones or response waiters,
            // determine when the last explicit vault close drains its owner.
            if self
                .clients
                .values()
                .filter(|client| client.descriptor().vault_id == id)
                .count()
                == 1
            {
                self.content
                    .revoke_vault(id)
                    .map_err(|e| io::Error::other(e.message))?;
                self.runtime.close_vault(id).map_err(io::Error::other)?;
                self.detached.remove(&id);
            }
        }
        self.clients.remove(session);
        Ok(())
    }

    /// Renderer reload retires admission, not the vault-owned backup/database.
    pub fn detach(&mut self, vaults: &VaultManager, session: &str) -> io::Result<()> {
        vaults.get(session)?;
        if let Some(client) = self.clients.remove(session) {
            let id = client.descriptor().vault_id;
            if !self
                .clients
                .values()
                .any(|client| client.descriptor().vault_id == id)
            {
                self.detached.insert(id);
            }
        }
        Ok(())
    }

    /// Before destructive App teardown on Quit, reconcile vaults left by reload.
    pub fn close_detached(&mut self) -> io::Result<()> {
        for id in self.detached.clone() {
            self.content
                .revoke_vault(id)
                .map_err(|e| io::Error::other(e.message))?;
            self.runtime.close_vault(id).map_err(io::Error::other)?;
            self.detached.remove(&id);
        }
        Ok(())
    }

    pub fn shutdown(&mut self) -> io::Result<()> {
        self.content
            .set_enabled(false)
            .map_err(|e| io::Error::other(e.message))?;
        self.runtime.shutdown().map_err(io::Error::other)?;
        self.content
            .shutdown()
            .map_err(|e| io::Error::other(e.message))?;
        self.clients.clear();
        self.detached.clear();
        Ok(())
    }
}
