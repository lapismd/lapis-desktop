pub(crate) mod ai;
pub(crate) mod cli;
pub(crate) mod database;
pub(crate) mod indexing;
pub(crate) mod integration;
pub(crate) mod lifecycle;
pub(crate) mod oauth;
pub(crate) mod repository;
pub(crate) mod rex;
pub(crate) mod shell;
pub(crate) mod state;
pub(crate) mod sync;
pub(crate) mod terminal;
pub(crate) mod vault;
pub(crate) mod windows;

use tauri::Manager;
use tauri_plugin_lapis_ai::AiExt;

pub fn run() -> tauri::Result<()> {
    let state = tauri_plugin_window_state::Builder::default();
    #[cfg(feature = "e2e")]
    let state = {
        let path = std::env::var("LAPIS_DESKTOP_ACCEPTANCE_STATE")
            .expect("the e2e feature requires an isolated acceptance state file");
        assert!(std::path::Path::new(&path).is_absolute());
        state.with_filename(path)
    };
    let terminal = crate::host::terminal::DesktopTerminalPolicy::default();
    let ai = crate::host::ai::policy::DesktopAiPolicy::default();
    let turn_owner = crate::host::ai::turns::TurnOwner::parse(
        std::env::var("LAPIS_DESKTOP_AI_OWNER").ok().as_deref(),
    )
    .map_err(tauri::Error::Io)?;
    ai.select_turn_owner(turn_owner).map_err(tauri::Error::Io)?;
    let metadata_owner = lapis_desktop::database::MetadataOwner::parse(
        std::env::var("LAPIS_DESKTOP_METADATA_OWNER")
            .ok()
            .as_deref(),
    )
    .map_err(tauri::Error::Io)?;
    let editing_selection =
        std::env::var("LAPIS_DESKTOP_EDITING_OWNER").unwrap_or_else(|_| "core".into());
    let editing_owner =
        lapis_desktop::vault::editing::EditingOwner::parse(Some(&editing_selection))
            .map_err(tauri::Error::Io)?;
    let tasks_owner = lapis_desktop::vault::tasks::TasksOwner::select(
        std::env::var("LAPIS_DESKTOP_TASKS_OWNER").ok().as_deref(),
        metadata_owner.is_core(),
        matches!(
            editing_owner,
            lapis_desktop::vault::editing::EditingOwner::Core
        ),
    )
    .map_err(tauri::Error::Io)?;
    let builder = tauri::Builder::default()
        .manage(turn_owner)
        .manage(metadata_owner)
        .manage(editing_owner)
        .manage(tasks_owner)
        .manage(ai.clone())
        .manage(terminal.clone())
        .manage(crate::host::rex::DesktopRexState::new(
            lapis_desktop::rex::DesktopRex::from_process(),
        ))
        .plugin(tauri_plugin_lapis_terminal::Builder::new(terminal).build())
        .plugin(tauri_plugin_single_instance::init(|app, args, _| {
            crate::host::integration::arguments(app, args);
            crate::host::integration::raise(app);
        }))
        .manage(crate::host::integration::IntegrationState::default())
        .manage(crate::host::cli::ContentListener::default())
        .manage(commands_state())
        .manage(crate::host::lifecycle::NativeLifecycle::default())
        .manage(crate::host::windows::popups::NativeWorkspaceWindows::default())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(
            tauri_plugin_opener::Builder::new()
                .open_js_links_on_click(false)
                .build(),
        )
        .register_uri_scheme_protocol("lapis-vault", |context, request| {
            let host = context
                .app_handle()
                .state::<crate::host::state::NativeHost>();
            match host.0.lock() {
                Ok(services) => {
                    if !crate::host::windows::related::resource_allowed(
                        context.app_handle(),
                        context.webview_label(),
                        request.uri().path(),
                        &services.vaults,
                    ) {
                        return tauri::http::Response::builder()
                            .status(403)
                            .body(Vec::new())
                            .unwrap();
                    }
                    lapis_desktop::vault::resources::response(&services.vaults, &request)
                }
                Err(_) => tauri::http::Response::builder()
                    .status(503)
                    .body(Vec::new())
                    .unwrap(),
            }
        })
        .plugin(state.build());
    #[cfg(not(feature = "e2e"))]
    let builder = builder.plugin(tauri_plugin_lapis_ai::Builder::new(ai.clone()).build());
    #[cfg(feature = "e2e")]
    let builder = {
        let builder = if crate::acceptance::background::native_ai_policy() {
            builder.plugin(tauri_plugin_lapis_ai::Builder::new(ai.clone()).build())
        } else {
            let policy = crate::acceptance::acp::Policy::default();
            builder
                .manage(policy.clone())
                .plugin(tauri_plugin_lapis_ai::Builder::new(policy).build())
        };
        let builder = builder.plugin(tauri_plugin_wdio::init());
        // The embedded driver's WKUIDelegate replaces Wry's popup callback.
        // This dedicated proof uses console receipts and retains the real delegate.
        if crate::acceptance::popouts::mode().is_some() {
            builder
        } else {
            builder.plugin(tauri_plugin_wdio_webdriver::init())
        }
    };
    builder
        .invoke_handler(tauri::generate_handler![
            vault::services::vault_service_grants,
            vault::services::vault_plugin_services,
            vault::credentials::vault_credential_grants,
            vault::credentials::vault_plugin_credentials,
            oauth::desktop_oauth_authorize,
            sync::desktop_sync_open,
            sync::desktop_sync_snapshot,
            sync::desktop_sync_detach,
            sync::commands::desktop_sync_call,
            sync::observations::desktop_sync_observe,
            cli::installation::desktop_cli_installation,
            cli::access::desktop_cli_access,
            #[cfg(feature = "e2e")]
            crate::acceptance::acp::acp_acceptance_control,
            #[cfg(feature = "e2e")]
            crate::acceptance::notifications::notification_acceptance,
            crate::host::terminal::desktop_terminal_admit,
            crate::host::terminal::desktop_terminal_release,
            crate::host::terminal::commands::desktop_terminal_command,
            crate::host::terminal::commands::desktop_terminal_output,
            crate::host::rex::desktop_rex_admit,
            crate::host::rex::desktop_rex_release,
            crate::host::rex::desktop_rex_command,
            crate::host::rex::desktop_rex_outputs,
            crate::host::rex::desktop_rex_events,
            crate::host::ai::user_commands::desktop_ai_user_commands,
            crate::host::ai::admission::desktop_ai_admit,
            crate::host::ai::turns::desktop_ai_turn,
            crate::host::ai::turns::queue::desktop_ai_queue,
            crate::host::ai::clients::desktop_ai_clients,
            crate::host::ai::providers::desktop_ai_providers,
            crate::host::ai::compute::desktop_ai_compute,
            crate::host::ai::compute::desktop_ai_compute_pick_file,
            crate::host::ai::imports::commands::desktop_ai_imports,
            crate::host::ai::admission::desktop_ai_release,
            crate::host::repository::backup::desktop_backup_start,
            crate::host::repository::backup::desktop_backup_capture,
            crate::host::repository::ai_history::desktop_ai_history,
            crate::host::repository::backup::desktop_backup_stop,
            crate::host::repository::backup_restore::desktop_backup_restore,
            repository::search::desktop_backup_search,
            repository::indexed_search::desktop_backup_history_search,
            repository::storage::desktop_backup_storage,
            repository::adoption::desktop_backup_adoption,
            repository::sources::desktop_repository_sources,
            repository::reader::desktop_repository_read,
            crate::host::ai::tools::desktop_ai_tools,
            crate::host::repository::commands::desktop_repository_admit,
            crate::host::repository::commands::desktop_repository_release,
            crate::host::repository::working_copy::desktop_repository_working_copy,
            repository::remotes::desktop_repository_remotes,
            repository::remotes::desktop_repository_backup,
            repository::remotes::desktop_repository_synchronization,
            crate::host::shell::shell_info,
            crate::host::shell::shell_ready,
            crate::host::windows::popups::desktop_workspace_windows,
            crate::host::integration::services::desktop_clipboard_read,
            crate::host::integration::services::desktop_clipboard_write,
            crate::host::integration::services::desktop_external_open,
            crate::host::integration::services::desktop_notify,
            crate::host::integration::desktop_url_next,
            crate::host::integration::desktop_url_ack,
            crate::host::integration::desktop_url_enqueue,
            crate::host::lifecycle::lifecycle_reload,
            crate::host::lifecycle::lifecycle_quit,
            crate::host::lifecycle::lifecycle_result,
            crate::host::vault::vault_recents,
            crate::host::vault::vault_restore,
            crate::host::vault::vault_remember_notes,
            crate::host::vault::vault_select,
            crate::host::vault::vault_open_recent,
            crate::host::vault::vault_close,
            crate::host::vault::vault_prepare_leave,
            crate::host::vault::files::vault_fs,
            crate::host::vault::editing::vault_editing_intents,
            crate::host::vault::editing::vault_editing_snapshot,
            crate::host::vault::tasks::vault_tasks,
            crate::host::vault::jobs::vault_background_jobs,
            crate::host::vault::skills::vault_skills,
            crate::host::vault::watch::vault_watch_start,
            crate::host::vault::watch::vault_watch_stop,
            crate::host::database::vault_db_open,
            crate::host::database::vault_db_call,
            crate::host::indexing::vault_indexing,
            crate::host::database::vault_db_close
        ])
        .setup(move |app| {
            #[cfg(all(feature = "e2e", target_os = "macos"))]
            if crate::acceptance::background::enabled() {
                app.set_activation_policy(tauri::ActivationPolicy::Prohibited);
            }
            crate::host::state::initialize(app.handle())?;
            crate::host::repository::initialize(app.handle())?;
            crate::host::ai::owner::initialize(app.handle())?;
            #[cfg(not(feature = "e2e"))]
            let ai_config = app.path().app_data_dir()?.join("ai-runtime.json");
            #[cfg(feature = "e2e")]
            let ai_config =
                std::path::PathBuf::from(std::env::var("LAPIS_DESKTOP_ACCEPTANCE_ROOT")?)
                    .join("profile/ai-runtime.json");
            #[cfg(not(feature = "e2e"))]
            {
                let packaged = app.path().resource_dir()?.join("lapis-ai");
                let bundle = if packaged.is_dir() {
                    packaged
                } else if cfg!(debug_assertions) && !cfg!(feature = "custom-protocol") {
                    std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("resources/lapis-ai")
                } else {
                    packaged
                };
                ai.configure_bundle(bundle)?;
            }
            app.manage(lapis_desktop::ai::tooling::Tooling::open(
                ai_config.parent().unwrap().to_owned(),
            )?);
            ai.configure_file_profile(ai_config, app.path().home_dir()?)?;
            ai.initialize(
                app.state::<crate::host::state::NativeHost>()
                    .inner()
                    .clone(),
                &app.ai(),
                app.state::<std::sync::Arc<crate::host::ai::owner::NativeAiOwner>>()
                    .inner()
                    .clone(),
            )?;
            app.set_menu(crate::host::integration::menu::build(app.handle())?)?;
            crate::host::windows::build(app.handle())?;
            crate::host::integration::arguments(app.handle(), std::env::args().skip(1));
            Ok(())
        })
        .on_menu_event(|app, event| {
            crate::host::integration::menu::dispatch(app, event.id().as_ref())
        })
        .build(tauri::generate_context!())?
        .run(crate::host::lifecycle::on_event);
    Ok(())
}

fn commands_state() -> crate::host::shell::ShellState {
    crate::host::shell::ShellState::default()
}
