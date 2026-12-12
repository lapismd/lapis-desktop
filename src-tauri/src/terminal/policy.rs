use super::shell;
use lapis_app_core::{
    services::{ShellCommand, TerminalLaunchError},
    vault::VaultRoot,
};
use serde_json::Value;
use std::path::{Path, PathBuf};
use tauri_plugin_lapis_terminal::runtime::{LaunchSpec, Target};

pub const TARGET: &str = "vault-shell";

pub fn target() -> Target {
    Target {
        id: TARGET.into(),
        label: "Vault shell".into(),
    }
}

fn settings(root: &VaultRoot) -> Result<Value, String> {
    match root.read_text(".lapis/terminal.json") {
        Ok(text) if text.len() <= 16 * 1024 => {
            serde_json::from_str::<Value>(&text).map_err(|_| "Invalid Terminal settings".into())
        }
        Ok(_) => Err("Terminal settings are too large".into()),
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => Ok(Value::Null),
        Err(error) => Err(error.to_string()),
    }
}

fn setting(settings: &Value, name: &str, old: &str) -> Result<String, String> {
    match settings.get(name).or_else(|| settings.get(old)) {
        Some(Value::String(value)) if value.len() <= 4096 && !value.contains('\0') => {
            Ok(value.trim().into())
        }
        Some(Value::Null) | None => Ok(String::new()),
        _ => Err(format!("Invalid Terminal {name} preference")),
    }
}

fn preferred_shell(settings: &Value) -> Result<Option<PathBuf>, String> {
    let preferred = setting(settings, "shell", "terminal.shell")?;
    if preferred.is_empty() {
        return Ok(None);
    }
    let path = PathBuf::from(preferred);
    if !path.is_absolute() || !shell::is_executable_file(&path) {
        return Err("Choose an absolute executable shell file".into());
    }
    Ok(Some(path))
}

/// The configured start folder, canonical and relative to the vault root.
fn start(root: &VaultRoot, settings: &Value) -> Result<Option<(PathBuf, String)>, String> {
    let cwd = setting(settings, "cwd", "terminal.cwd")?;
    if cwd.is_empty() {
        return Ok(None);
    }
    let path = PathBuf::from(cwd);
    let absolute = if path.is_absolute() {
        path
    } else {
        root.path().join(path)
    };
    let resolved = absolute
        .canonicalize()
        .map_err(|_| "Terminal start directory is unavailable")?;
    let relative = resolved
        .strip_prefix(root.path())
        .map_err(|_| "Terminal start directory must be inside this vault")?
        .to_str()
        .ok_or("Invalid Terminal start directory")?
        .to_owned();
    if root
        .stat(&relative)
        .map_err(|e| e.to_string())?
        .is_none_or(|s| s.r#type != "folder")
    {
        return Err("Terminal start directory must be a folder".into());
    }
    Ok(Some((resolved, relative)))
}

/// Launch configuration comes from admitted on-disk preferences, never IPC.
pub fn resolve(root: &VaultRoot, id: &str) -> Result<LaunchSpec, String> {
    if id != TARGET {
        return Err("Unknown terminal target".into());
    }
    let settings = settings(root)?;
    let mut spec = LaunchSpec::new(target(), root.path());
    if let Some(shell) = preferred_shell(&settings)? {
        spec.shell = shell.to_string_lossy().into_owned();
    }
    if let Some((resolved, _)) = start(root, &settings)? {
        spec.cwd = resolved;
    }
    // A replaced or symlinked physical root must not inherit the old admission.
    root.verify_physical_root()
        .map_err(|error| error.to_string())?;
    Ok(spec)
}

/// The vault-relative start folder for a new app-core shell; `None` is the root.
pub fn start_directory(root: &VaultRoot) -> Result<Option<String>, String> {
    let directory = start(root, &settings(root)?)?.map(|(_, relative)| relative);
    root.verify_physical_root().map_err(|e| e.to_string())?;
    Ok(directory.filter(|relative| !relative.is_empty()))
}

/// app-core's per-create launch policy: the preferred shell, else the user's
/// login shell, always behind the environment fence.
pub fn launch(root: &Path) -> Result<ShellCommand, TerminalLaunchError> {
    let refuse = |message: String| TerminalLaunchError::new(message);
    let root = VaultRoot::open(root).map_err(|e| refuse(e.to_string()))?;
    let program = preferred_shell(&settings(&root).map_err(refuse)?)
        .map_err(refuse)?
        .unwrap_or_else(|| shell::login_shell(std::env::var_os("SHELL")));
    root.verify_physical_root()
        .map_err(|e| refuse(e.to_string()))?;
    Ok(shell::command(&program))
}
