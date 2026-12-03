use crate::host::state::{NativeError, NativeHost, access};
use lapis_app_core::{
    credentials::PluginGrants,
    services::{beancount::register_bank_service, plugin_services::PluginServiceRegistry},
};
use lapis_app_protocol::plugin_services::{PluginServiceCommand, PluginServiceReply};
use std::{io, sync::Arc};
use tauri::{Manager, WebviewWindow};

pub struct PluginServices {
    registry: Arc<PluginServiceRegistry>,
}
impl PluginServices {
    pub fn from_environment() -> io::Result<Self> {
        let grants = PluginGrants::parse(
            &std::env::var("LAPIS_DESKTOP_SERVICE_PLUGINS").unwrap_or_default(),
        )
        .map_err(io::Error::other)?;
        let mut registry = PluginServiceRegistry::default();
        register_bank_service(&mut registry, grants).map_err(io::Error::other)?;
        Ok(Self {
            registry: Arc::new(registry),
        })
    }
}
fn require_local(window: &WebviewWindow) -> io::Result<()> {
    window
        .state::<lapis_desktop::database::MetadataOwner>()
        .authorize(window.label())?;
    super::credentials::require_local(window)
}
#[tauri::command]
pub async fn vault_service_grants(
    window: WebviewWindow,
    host: tauri::State<'_, NativeHost>,
    session_id: String,
) -> Result<Vec<String>, NativeError> {
    require_local(&window)?;
    access(host.inner().clone(), move |services| {
        services
            .core_vaults
            .client(&services.vaults, &session_id)
            .map(|_| ())
    })
    .await?;
    Ok(window.state::<PluginServices>().registry.approved_plugins())
}
#[tauri::command]
pub async fn vault_plugin_services(
    window: WebviewWindow,
    host: tauri::State<'_, NativeHost>,
    session_id: String,
    command: PluginServiceCommand,
) -> Result<PluginServiceReply, NativeError> {
    require_local(&window)?;
    let session = session_id.clone();
    let client = access(host.inner().clone(), move |services| {
        services.core_vaults.client(&services.vaults, &session)
    })
    .await?;
    let caller = client.clone();
    let registry = window.state::<PluginServices>().registry.clone();
    let reply = tauri::async_runtime::spawn_blocking(move || {
        caller
            .plugin_services(command, &registry)
            .map_err(io::Error::other)
    })
    .await
    .map_err(|_| io::Error::other("Native plugin service operation did not complete"))??;
    access(host.inner().clone(), move |services| {
        services
            .core_vaults
            .verify_client(&services.vaults, &session_id, &client)
    })
    .await?;
    Ok(reply)
}
