use lapis_desktop::oauth::{check_consent_url, loopback};
use std::time::Duration;
use tauri::{AppHandle, WebviewWindow};
use tauri_plugin_opener::OpenerExt;

const SIGN_IN_LIMIT: Duration = Duration::from_secs(300);

/// Open an admitted provider's consent page in the system browser and return
/// the loopback redirect URL. The listener is bound before the browser opens.
#[tauri::command]
pub async fn desktop_oauth_authorize(
    app: AppHandle,
    window: WebviewWindow,
    authorization_url: String,
    port: u16,
) -> Result<String, String> {
    if window.label() != "main" {
        return Err("Sign-in requires the main window".into());
    }
    let url = check_consent_url(&authorization_url, port)?;
    let listener = loopback::bind(port)
        .await
        .map_err(|error| format!("Sign-in port {port} is unavailable: {error}"))?;
    app.opener()
        .open_url(url.as_str(), None::<&str>)
        .map_err(|error| error.to_string())?;
    loopback::receive(listener, port, SIGN_IN_LIMIT)
        .await
        .map_err(|error| error.to_string())
}
