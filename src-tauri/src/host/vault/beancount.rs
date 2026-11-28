//! Bounded Beancount calls use the same admitted client as App file services.

use crate::host::state::{NativeError, NativeHost, access};
use lapis_app_protocol::beancount::{BeancountServiceReply, BeancountServiceRequest};
use lapis_desktop::vault::beancount::BeancountHost;
use std::io;
use tauri::WebviewWindow;

#[tauri::command]
pub async fn vault_beancount(
    window: WebviewWindow,
    host: tauri::State<'_, NativeHost>,
    beancount: tauri::State<'_, BeancountHost>,
    session_id: String,
    request: BeancountServiceRequest,
) -> Result<BeancountServiceReply, NativeError> {
    let url = window.url().map_err(io::Error::other)?;
    if window.label() != "main"
        || !crate::host::windows::navigation::allowed(&url, cfg!(debug_assertions))
    {
        return Err(io::Error::new(
            io::ErrorKind::PermissionDenied,
            "Local main window required",
        )
        .into());
    }
    let client = access(host.inner().clone(), move |services| {
        services.core_vaults.client(&services.vaults, &session_id)
    })
    .await?;
    let executor = beancount.executor();
    tauri::async_runtime::spawn_blocking(move || {
        client.beancount_request(request, executor.as_ref())
    })
    .await
    .map_err(|_| io::Error::other("Beancount request did not complete"))?
    .map_err(io::Error::other)
    .map_err(Into::into)
}
