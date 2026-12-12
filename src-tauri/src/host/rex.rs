//! Rex IPC adapter (LD-REX-001..003). Only the admitted main window reaches
//! the mirror, and each call re-verifies that window's vault. The renderer
//! never names a socket, an executable or a directory.

use crate::host::state::NativeHost;
use lapis_app_protocol::terminal::{MuxCommand, MuxEvents, MuxOutputs, MuxValue};
use lapis_desktop::rex::{DesktopRex, session_root};
use std::{
    collections::HashMap,
    path::PathBuf,
    sync::{Arc, Mutex},
    time::Duration,
};
use tauri::{Manager, WebviewWindow};
use uuid::Uuid;

#[derive(Clone)]
struct Admission {
    session: String,
    host: NativeHost,
    suspended: bool,
}

/// Window admissions for the one process-wide Rex mirror.
#[derive(Clone)]
pub struct DesktopRexState(Arc<RexState>);
struct RexState {
    rex: DesktopRex,
    entries: Mutex<HashMap<String, Admission>>,
}

impl DesktopRexState {
    pub fn new(rex: DesktopRex) -> Self {
        Self(Arc::new(RexState {
            rex,
            entries: Mutex::new(HashMap::new()),
        }))
    }

    /// The admitted window's verified vault root.
    fn authorize(&self, window: &str) -> Result<PathBuf, String> {
        let admission = self
            .0
            .entries
            .lock()
            .map_err(|_| "Rex admission unavailable")?
            .get(window)
            .filter(|entry| !entry.suspended)
            .cloned()
            .ok_or("Rex is disabled or no vault is admitted")?;
        let verified = (|| {
            let services = admission
                .host
                .0
                .lock()
                .map_err(|_| "Vault owner unavailable".to_string())?;
            let root = services
                .vaults
                .get(&admission.session)
                .map_err(|e| e.to_string())?;
            root.verify_physical_root().map_err(|e| e.to_string())?;
            Ok(root.path().to_path_buf())
        })();
        if verified.is_err() {
            // Revocation detaches only this window's sessions; Rex keeps them.
            self.forget(window);
        }
        verified
    }

    fn forget(&self, window: &str) {
        if let Ok(mut entries) = self.0.entries.lock() {
            entries.remove(window);
        }
        self.0.rex.release(window);
    }

    pub fn shutdown(&self) {
        self.0.rex.shutdown();
    }
}

fn window_label(window: &WebviewWindow) -> Result<String, String> {
    let url = window.url().map_err(|e| e.to_string())?;
    if window.label() != "main"
        || !crate::host::windows::navigation::allowed(&url, cfg!(debug_assertions))
    {
        return Err("Rex is unavailable to this window".into());
    }
    Ok(window.label().into())
}

async fn blocking<T: Send + 'static>(
    work: impl FnOnce() -> Result<T, String> + Send + 'static,
) -> Result<T, String> {
    tauri::async_runtime::spawn_blocking(work)
        .await
        .map_err(|e| e.to_string())?
}

/// The longest one output or event read may wait for news.
const MAX_WAIT_MS: u64 = 1_000;

#[tauri::command]
pub async fn desktop_rex_admit(
    window: WebviewWindow,
    host: tauri::State<'_, NativeHost>,
    state: tauri::State<'_, DesktopRexState>,
    session_id: String,
) -> Result<(), String> {
    let label = window_label(&window)?;
    let host = host.inner().clone();
    let state = state.inner().clone();
    blocking(move || {
        {
            let services = host.0.lock().map_err(|_| "Vault owner unavailable")?;
            let root = services
                .vaults
                .get(&session_id)
                .map_err(|e| e.to_string())?;
            root.verify_physical_root().map_err(|e| e.to_string())?;
        }
        let mut entries = state
            .0
            .entries
            .lock()
            .map_err(|_| "Rex admission unavailable")?;
        if entries
            .get(&label)
            .is_some_and(|old| old.session != session_id)
        {
            // Another vault in this window may not inherit the old sessions.
            state.0.rex.release(&label);
        }
        entries.insert(
            label,
            Admission {
                session: session_id,
                host,
                suspended: false,
            },
        );
        Ok(())
    })
    .await
}

/// Reload suspends admission and keeps held sessions for the same window;
/// any other release detaches them. Rex itself keeps every session.
#[tauri::command]
pub fn desktop_rex_release(
    window: WebviewWindow,
    state: tauri::State<'_, DesktopRexState>,
    reload: bool,
) -> Result<(), String> {
    let label = window_label(&window)?;
    if reload {
        if let Some(entry) = state
            .0
            .entries
            .lock()
            .map_err(|_| "Rex admission unavailable")?
            .get_mut(&label)
        {
            entry.suspended = true;
        }
    } else {
        state.forget(&label);
    }
    Ok(())
}

#[tauri::command]
pub async fn desktop_rex_command(
    window: WebviewWindow,
    state: tauri::State<'_, DesktopRexState>,
    command: MuxCommand,
) -> Result<MuxValue, String> {
    let label = window_label(&window)?;
    let state = state.inner().clone();
    blocking(move || {
        let root = state.authorize(&label)?;
        state
            .0
            .rex
            .mirror()
            .command(&label, |cwd| session_root(&root, cwd), command)
            .map_err(|e| e.to_string())
    })
    .await
}

#[tauri::command]
pub async fn desktop_rex_outputs(
    window: WebviewWindow,
    state: tauri::State<'_, DesktopRexState>,
    streams: Vec<(String, u64)>,
    wait_ms: u64,
) -> Result<MuxOutputs, String> {
    let label = window_label(&window)?;
    let state = state.inner().clone();
    let streams = streams
        .into_iter()
        .map(|(id, cursor)| {
            Ok((
                Uuid::parse_str(&id).map_err(|_| "Invalid Rex stream")?,
                cursor,
            ))
        })
        .collect::<Result<Vec<_>, String>>()?;
    blocking(move || {
        state.authorize(&label)?;
        let wait = Duration::from_millis(wait_ms.min(MAX_WAIT_MS));
        state
            .0
            .rex
            .mirror()
            .outputs(&label, &streams, wait)
            .map_err(|e| e.to_string())
    })
    .await
}

#[tauri::command]
pub async fn desktop_rex_events(
    window: WebviewWindow,
    state: tauri::State<'_, DesktopRexState>,
    cursor: u64,
    wait_ms: u64,
) -> Result<MuxEvents, String> {
    let label = window_label(&window)?;
    let state = state.inner().clone();
    blocking(move || {
        state.authorize(&label)?;
        let wait = Duration::from_millis(wait_ms.min(MAX_WAIT_MS));
        state
            .0
            .rex
            .mirror()
            .events(&label, cursor, wait)
            .map_err(|e| e.to_string())
    })
    .await
}

/// Vault closure detaches the Rex sessions of every window that admitted it.
pub fn close_vault(app: &tauri::AppHandle, session: &str) {
    let state = app.state::<DesktopRexState>();
    let windows: Vec<String> = state
        .0
        .entries
        .lock()
        .map(|entries| {
            entries
                .iter()
                .filter(|(_, entry)| entry.session == session)
                .map(|(window, _)| window.clone())
                .collect()
        })
        .unwrap_or_default();
    for window in windows {
        state.forget(&window);
    }
}
