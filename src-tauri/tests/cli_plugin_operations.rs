use lapis_app_protocol::native_tasks::*;
use lapis_desktop::vault::{VaultManager, services::VaultServices};
use serde_json::json;
use std::fs;

const NOTE: &str = "---\ntype: task\nid: read\ntask:\n  status: open\n  inbox: false\n  start: anytime\n---\n\n# Read\n";

fn configuration() -> NativeTaskConfiguration {
    serde_json::from_value(json!({
        "day_parts": {"afternoonStartsAt":"12:00", "eveningStartsAt":"17:00"},
        "daily": {"folder":"daily", "date_format":"yyyy-LL-dd"},
        "format": {"locale":"en-GB", "firstDay":1, "minimalDays":4},
        "provider": {"kind":"default"}
    }))
    .unwrap()
}

#[tokio::test(flavor = "multi_thread", worker_threads = 2)]
async fn loopback_tasks_require_a_signed_install_in_the_selected_vault() {
    use lapis_app_core::services::content::ContentVault;
    use lapis_desktop::cli::content::Listener;
    let temp = tempfile::tempdir().unwrap();
    let profile = temp.path().join("profile");
    let mut vaults = VaultManager::new(&profile).unwrap();
    let mut services = VaultServices::new(&profile)
        .unwrap()
        .with_tasks(&profile)
        .unwrap()
        .with_cli_operations(vec![])
        .unwrap();
    let grants = services.content.clone();
    grants.set_enabled(true).unwrap();
    let mut selected = Vec::new();
    let mut ids = Vec::new();
    for name in ["installed", "sibling"] {
        let root = temp.path().join(name);
        fs::create_dir_all(root.join(".lapis/plugins/tasks")).unwrap();
        fs::write(root.join("Task.md"), NOTE).unwrap();
        fs::write(root.join(".lapis/community-plugins.json"), r#"["tasks"]"#).unwrap();
        if name == "installed" {
            for (path, data) in [
                (
                    ".lapis/plugins/tasks/manifest.json",
                    include_str!("fixtures/tasks-0.4.0/manifest.json.txt"),
                ),
                (
                    ".lapis/plugins/tasks/release.signed.json",
                    include_str!("fixtures/tasks-0.4.0/release.signed.json.txt"),
                ),
                (
                    ".lapis/installed-plugins.json",
                    include_str!("fixtures/tasks-0.4.0/installed-plugins.json.txt"),
                ),
            ] {
                fs::write(root.join(path), data).unwrap();
            }
        }
        let vault = vaults.select(Some(root), None).unwrap().unwrap();
        ids.push(vault.profile_id);
        let client = services
            .service(&vaults, &vault.session_id)
            .unwrap()
            .attach()
            .unwrap();
        client
            .control_tasks(NativeTaskCommand::Configure {
                configuration: configuration(),
            })
            .await
            .unwrap();
        selected.push(ContentVault {
            name: vault.name,
            client,
        });
    }
    let grant = grants
        .issue_named_operations(
            "Tasks",
            selected,
            std::time::Duration::from_secs(60),
            &["tasks:read".into()],
        )
        .unwrap();
    let listener = Listener::start(grants).await.unwrap();
    let http = reqwest::Client::builder().no_proxy().build().unwrap();
    for (id, expected) in ids.iter().zip([200, 503]) {
        let catalog = http
            .get(format!(
                "{}/api/content/v1/operations?vault_id={id}",
                listener.origin
            ))
            .bearer_auth(grant.token.expose_secret())
            .header("x-lapis-content-api", "1")
            .header("x-lapis-request-id", uuid::Uuid::new_v4().to_string())
            .send()
            .await
            .unwrap()
            .error_for_status()
            .unwrap()
            .text()
            .await
            .unwrap();
        let catalog: serde_json::Value = serde_json::from_str(&catalog).unwrap();
        let has_tasks = catalog["operations"]
            .as_array()
            .unwrap()
            .iter()
            .any(|operation| operation["plugin_id"] == "tasks" && operation["id"] == "get");
        assert_eq!(has_tasks, expected == 200);
        let request = uuid::Uuid::new_v4();
        let response = http.post(format!("{}/api/content/v1/vaults/{id}/plugins/tasks/operations/get", listener.origin))
            .bearer_auth(grant.token.expose_secret())
            .header("x-lapis-content-api", "1")
            .header("x-lapis-request-id", request.to_string())
            .header("content-type", "application/json")
            .body(json!({"protocol_version":1,"version":1,"request_id":request,"input":{"path":"Task.md"}}).to_string())
            .send().await.unwrap();
        assert_eq!(
            response.status(),
            expected,
            "{}",
            response.text().await.unwrap()
        );
    }
    assert!(listener.origin.starts_with("http://127.0.0.1:"));
    listener.stop().await.unwrap();
}
