//! Plain-terminal IPC over the window's app-core client. The renderer sends no
//! launch specification: the shell comes from app-core's launch policy and the
//! start folder from the admitted vault's `.lapis/terminal.json`.
use super::{Admission, DesktopTerminalPolicy, context};
use lapis_app_protocol::terminal::{TerminalCommand, TerminalOutput, TerminalValue};
use lapis_desktop::terminal::policy;
use std::time::Duration;
use tauri::WebviewWindow;
use tauri_plugin_lapis_terminal::{HostContext, HostPolicy};
use uuid::Uuid;

/// The longest one output read may wait for news.
const MAX_WAIT_MS: u64 = 1_000;

impl DesktopTerminalPolicy {
    /// The admitted, re-verified window admission; revocation retires it.
    fn native(&self, context: &HostContext) -> Result<Admission, String> {
        self.authorize(context)?;
        self.admission(context)
    }
}

async fn blocking<T: Send + 'static>(
    work: impl FnOnce() -> Result<T, String> + Send + 'static,
) -> Result<T, String> {
    tauri::async_runtime::spawn_blocking(work)
        .await
        .map_err(|e| e.to_string())?
}

fn launch_folder(admission: &Admission) -> Result<Option<String>, String> {
    let services = admission
        .host
        .0
        .lock()
        .map_err(|_| "Vault owner unavailable")?;
    let root = services
        .vaults
        .get(&admission.session)
        .map_err(|e| e.to_string())?;
    policy::start_directory(root)
}

#[tauri::command]
pub async fn desktop_terminal_command(
    window: WebviewWindow,
    policy: tauri::State<'_, DesktopTerminalPolicy>,
    command: TerminalCommand,
) -> Result<TerminalValue, String> {
    let context = context(&window)?;
    let policy = policy.inner().clone();
    blocking(move || {
        let admission = policy.native(&context)?;
        let command = match command {
            TerminalCommand::Create { cwd: Some(_), .. } => {
                return Err("Terminal start folders come from vault settings".into());
            }
            TerminalCommand::Create {
                cwd: None,
                cols,
                rows,
            } => TerminalCommand::Create {
                cwd: launch_folder(&admission)?,
                cols,
                rows,
            },
            other => other,
        };
        admission
            .client
            .terminal(command)
            .map_err(|e| e.to_string())
    })
    .await
}

#[tauri::command]
pub async fn desktop_terminal_output(
    window: WebviewWindow,
    policy: tauri::State<'_, DesktopTerminalPolicy>,
    session_id: String,
    cursor: u64,
    wait_ms: u64,
) -> Result<TerminalOutput, String> {
    let context = context(&window)?;
    let policy = policy.inner().clone();
    let session = Uuid::parse_str(&session_id).map_err(|_| "Invalid terminal session")?;
    blocking(move || {
        let admission = policy.native(&context)?;
        let wait = Duration::from_millis(wait_ms.min(MAX_WAIT_MS));
        admission
            .client
            .terminal_output(session, cursor, wait)
            .map_err(|e| e.to_string())
    })
    .await
}
