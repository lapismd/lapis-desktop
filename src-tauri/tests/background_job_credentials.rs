#![cfg(not(target_os = "macos"))]

use lapis_app_core::credentials::CredentialError;
use lapis_desktop::credentials::background_job_scope;

#[test]
fn unsupported_background_custody_fails_closed() {
    let profile = tempfile::tempdir().unwrap();
    assert!(matches!(
        background_job_scope(profile.path(), uuid::Uuid::new_v4(), "example", "sync"),
        Err(CredentialError::Unavailable)
    ));
}
