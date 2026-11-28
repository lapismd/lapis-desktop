use lapis_app_protocol::beancount::{
    BeancountBody, BeancountMethod, BeancountServiceReply, BeancountServiceRequest,
};
use lapis_desktop::vault::{VaultManager, beancount::BeancountHost, services::VaultServices};
use serde_json::json;
use std::{
    fs,
    sync::{
        Arc,
        atomic::{AtomicUsize, Ordering},
    },
};

#[test]
fn beancount_uses_the_admitted_client_and_replays_durable_receipts() {
    let temp = tempfile::tempdir().unwrap();
    let base = temp.path().canonicalize().unwrap();
    let root = base.join("notes");
    let profile = base.join("profile");
    fs::create_dir(&root).unwrap();
    fs::write(root.join("main.beancount"), "option \"title\" \"Ledger\"\n").unwrap();
    let mut vaults = VaultManager::new(&profile).unwrap();
    let selected = vaults.select(Some(root.clone()), None).unwrap().unwrap();
    let mut services = VaultServices::new(&profile).unwrap();
    let client = services.client(&vaults, &selected.session_id).unwrap();
    let calls = Arc::new(AtomicUsize::new(0));
    let observed = calls.clone();
    let host = BeancountHost::new(Arc::new(move |request: &BeancountServiceRequest| {
        observed.fetch_add(1, Ordering::SeqCst);
        Ok(BeancountServiceReply {
            request_id: request.request_id,
            status: 200,
            body: BeancountBody::Json {
                value: json!({"accepted": true}),
            },
        })
    }));
    let request = BeancountServiceRequest {
        api_version: 1,
        request_id: uuid::Uuid::new_v4(),
        ledger_path: "main.beancount".into(),
        method: BeancountMethod::Post,
        route: "/ingestion/sync".into(),
        query: vec![],
        body: Some(json!({"sourceId": "lunchflow"})),
    };
    assert_eq!(host.execute(&client, request.clone()).unwrap().status, 200);
    assert_eq!(host.execute(&client, request).unwrap().status, 200);
    assert_eq!(calls.load(Ordering::SeqCst), 1);
    assert_eq!(
        fs::read_dir(root.join(".lapis/beancount")).unwrap().count(),
        1
    );
}

#[test]
fn beancount_payload_cannot_select_host_authority() {
    let valid = json!({
        "api_version": 1,
        "request_id": uuid::Uuid::new_v4(),
        "ledger_path": "main.beancount",
        "method": "GET",
        "route": "/ingestion/config",
        "query": []
    });
    for key in ["vault_id", "plugin_id", "credential", "root", "native_path"] {
        let mut invalid = valid.clone();
        invalid[key] = json!("foreign");
        assert!(serde_json::from_value::<BeancountServiceRequest>(invalid).is_err());
    }
    assert!(serde_json::from_value::<BeancountServiceRequest>(valid).is_ok());
}
