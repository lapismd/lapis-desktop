//! Host-selected background scopes never share a foreground plugin namespace.
use super::*;
use sha2::{Digest, Sha256};
use uuid::Uuid;

fn service(
    profile: &Path,
    vault: Uuid,
    plugin: &str,
    job: &str,
) -> Result<String, CredentialError> {
    let profile = profile
        .canonicalize()
        .map_err(|_| CredentialError::Unavailable)?;
    let profile = Sha256::digest(profile.as_os_str().as_encoded_bytes());
    let namespace = lapis_app_core::services::job_credential_namespace(vault, plugin, job);
    Ok(format!(
        "org.lapismd.desktop.job-secrets.v1.{profile:x}.{}",
        namespace.as_str()
    ))
}

pub fn background_job_scope(
    profile: &Path,
    vault: Uuid,
    plugin: &str,
    job: &str,
) -> Result<Arc<dyn ScopedCredentialStore>, CredentialError> {
    if !DesktopCredentials::keychain_supported() {
        return Err(CredentialError::Unavailable);
    }
    Ok(Arc::new(DesktopCredentials::BackgroundKeychain(service(
        profile, vault, plugin, job,
    )?)))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn background_service_is_stable_and_isolated_for_each_owner() {
        let a = tempfile::tempdir().unwrap();
        let b = tempfile::tempdir().unwrap();
        let vault = Uuid::new_v4();
        let base = service(a.path(), vault, "bank", "sync").unwrap();
        assert_eq!(base, service(a.path(), vault, "bank", "sync").unwrap());
        for other in [
            service(b.path(), vault, "bank", "sync"),
            service(a.path(), Uuid::new_v4(), "bank", "sync"),
            service(a.path(), vault, "other", "sync"),
            service(a.path(), vault, "bank", "other"),
        ] {
            assert_ne!(base, other.unwrap());
        }
        assert!(base.starts_with("org.lapismd.desktop.job-secrets.v1."));
    }
}
