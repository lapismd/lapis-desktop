//! Desktop Rex mirroring through lapis-app-core's shared Rex service
//! (LD-REX-001). Desktop owns only where the local Rex Server lives and where
//! a new session starts; every Rex operation is the shared service's.

use lapis_app_core::services::{
    self,
    rex::{Rex, RexConnection},
};
use std::{
    io,
    path::{Path, PathBuf},
    sync::{Arc, Mutex},
};

/// The local Rex Server socket: `REX_SERVER` (a path or `unix://` URL), else
/// the per-OS default. `None` when the endpoint is not a local socket.
pub fn local_socket(os: &str, env: impl Fn(&str) -> Option<String>) -> Option<PathBuf> {
    if let Some(server) = env("REX_SERVER").filter(|value| !value.is_empty()) {
        let path = server.strip_prefix("unix://").unwrap_or(&server);
        return (!path.contains("://") && Path::new(path).is_absolute()).then(|| path.into());
    }
    match os {
        "macos" => env("HOME")
            .map(|home| PathBuf::from(home).join("Library/Application Support/rex/server.sock")),
        "linux" => env("XDG_RUNTIME_DIR").map(|dir| PathBuf::from(dir).join("rex/server.sock")),
        _ => None,
    }
    .filter(|path| path.is_absolute())
}

/// One Rex mirror per Desktop process. Each admitted window is one client of
/// it, so a window holds only the sessions it attached. The mirror connects
/// lazily, and only once the local Rex Server's socket exists.
pub struct DesktopRex {
    socket: Option<PathBuf>,
    mirror: Mutex<Option<Arc<Rex<String>>>>,
}

impl DesktopRex {
    pub fn new(socket: Option<PathBuf>) -> Self {
        Self {
            socket,
            mirror: Mutex::new(None),
        }
    }

    /// The process's own Rex Server, from its environment.
    pub fn from_process() -> Self {
        Self::new(local_socket(std::env::consts::OS, |name| {
            std::env::var(name).ok()
        }))
    }

    /// The shared mirror. Without a running Rex Server it is disabled, and a
    /// later call retries once the socket appears.
    pub fn mirror(&self) -> Arc<Rex<String>> {
        let mut mirror = self.mirror.lock().unwrap_or_else(|e| e.into_inner());
        if let Some(rex) = mirror.as_ref().filter(|rex| rex.enabled()) {
            return rex.clone();
        }
        let rex = Arc::new(
            self.socket
                .as_ref()
                .filter(|socket| socket.exists())
                .and_then(|socket| Rex::new(RexConnection::Socket(socket.clone())).ok())
                .unwrap_or_default(),
        );
        if rex.enabled() {
            *mirror = Some(rex.clone());
        }
        rex
    }

    /// Detaches every session `window` held; Rex keeps them.
    pub fn release(&self, window: &str) {
        let mirror = self.mirror.lock().unwrap_or_else(|e| e.into_inner());
        if let Some(rex) = mirror.as_ref() {
            rex.release(&window.to_string());
        }
    }

    pub fn shutdown(&self) {
        if let Some(rex) = self.mirror.lock().unwrap_or_else(|e| e.into_inner()).take() {
            rex.shutdown();
        }
    }
}

/// New local Rex sessions start at the admitted vault's root. Desktop sends
/// no other directory, so any requested `cwd` is refused.
pub fn session_root(root: &Path, requested: Option<&str>) -> services::Result<PathBuf> {
    if requested.is_some_and(|cwd| !cwd.is_empty() && cwd != ".") {
        return Err(io::Error::new(
            io::ErrorKind::InvalidInput,
            "Rex sessions start in the vault folder",
        )
        .into());
    }
    root.canonicalize().map_err(Into::into)
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::HashMap;

    fn env(values: &[(&str, &str)]) -> impl Fn(&str) -> Option<String> {
        let values: HashMap<String, String> = values
            .iter()
            .map(|(k, v)| (k.to_string(), v.to_string()))
            .collect();
        move |name| values.get(name).cloned()
    }

    #[test]
    fn finds_the_platform_socket_or_an_explicit_override() {
        assert_eq!(
            local_socket("macos", env(&[("HOME", "/Users/a")])),
            Some("/Users/a/Library/Application Support/rex/server.sock".into())
        );
        assert_eq!(
            local_socket("linux", env(&[("XDG_RUNTIME_DIR", "/run/user/1")])),
            Some("/run/user/1/rex/server.sock".into())
        );
        let explicit = env(&[("REX_SERVER", "unix:///tmp/rex.sock"), ("HOME", "/h")]);
        assert_eq!(
            local_socket("macos", explicit),
            Some("/tmp/rex.sock".into())
        );
        assert_eq!(
            local_socket("macos", env(&[("REX_SERVER", "https://x")])),
            None
        );
        assert_eq!(
            local_socket("macos", env(&[("REX_SERVER", "rex.sock")])),
            None
        );
        assert_eq!(local_socket("windows", env(&[("HOME", "/h")])), None);
    }

    #[test]
    fn missing_server_leaves_the_mirror_disabled() {
        let rex = DesktopRex::new(Some("/nonexistent/lapis-rex-test.sock".into()));
        assert!(!rex.mirror().enabled());
        assert!(!DesktopRex::new(None).mirror().enabled());
    }

    #[test]
    fn sessions_start_only_at_the_vault_root() {
        let root = std::env::temp_dir().canonicalize().unwrap();
        assert_eq!(session_root(&root, None).unwrap(), root);
        assert_eq!(session_root(&root, Some("")).unwrap(), root);
        assert!(session_root(&root, Some("sub")).is_err());
        assert!(session_root(&root, Some("/etc")).is_err());
    }
}
