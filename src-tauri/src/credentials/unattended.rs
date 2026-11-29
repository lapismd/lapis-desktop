//! One read per child process: legacy Keychain UI policy is process-wide.
//! Never alter the foreground process's policy or place secrets in arguments.
use lapis_app_core::credentials::{CredentialError, MAX_SECRET_BYTES, SecretName};
use std::io::{Read, Write};
#[cfg(target_os = "macos")]
use std::process::{Command, Stdio};
#[cfg(target_os = "macos")]
use std::time::Duration;
use zeroize::Zeroizing;

pub const ARGUMENT: &str = "--background-credential-read";
const MAX_REQUEST: u64 = 2048;
#[cfg(target_os = "macos")]
const DEADLINE: Duration = Duration::from_secs(3);

#[cfg(target_os = "macos")]
pub(super) fn read(service: &str, name: &str) -> Result<Option<Vec<u8>>, CredentialError> {
    let executable = std::env::current_exe().map_err(|_| CredentialError::Unavailable)?;
    let identity = super::unattended_parent::identity()?;
    let request = serde_json::to_vec(&(service, name, identity))
        .map_err(|_| CredentialError::InvalidInput)?;
    let child = Command::new(executable)
        .arg(ARGUMENT)
        .env_clear()
        .env("PATH", "/usr/bin:/bin")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn()
        .map_err(|_| CredentialError::Unavailable)?;
    let bytes = super::unattended_process::capture(
        child,
        Some(&request),
        super::unattended_process::Output::Stdout,
        MAX_SECRET_BYTES + 1,
        DEADLINE,
    )?;
    decode(&bytes)
}

#[cfg(any(target_os = "macos", test))]
fn decode(bytes: &[u8]) -> Result<Option<Vec<u8>>, CredentialError> {
    match bytes {
        [0] => Ok(None),
        [1, secret @ ..] if secret.len() <= MAX_SECRET_BYTES => Ok(Some(secret.to_vec())),
        [2] => Err(CredentialError::Locked),
        _ => Err(CredentialError::Unavailable),
    }
}

/// Called only by the dedicated early process mode, before any host/UI startup.
pub fn run() -> std::io::Result<()> {
    let mut request = Vec::new();
    std::io::stdin()
        .take(MAX_REQUEST + 1)
        .read_to_end(&mut request)?;
    let value = if request.len() as u64 <= MAX_REQUEST {
        serde_json::from_slice::<(String, String, String)>(&request).ok()
    } else {
        None
    };
    let Some((service, name, code_hash)) = value.filter(|(service, name, code_hash)| {
        service.starts_with("org.lapismd.desktop.job-secrets.v1.")
            && service.len() <= 512
            && SecretName::new(name).is_ok()
            && valid_code_hash(code_hash)
    }) else {
        return std::io::stdout().write_all(&[3]);
    };
    #[cfg(target_os = "macos")]
    if super::unattended_parent::verify(&code_hash).is_err() {
        return std::io::stdout().write_all(&[3]);
    }
    #[cfg(target_os = "macos")]
    let result = {
        // This guard lives only in the one-read child, never in the host.
        let policy =
            security_framework::os::macos::keychain::SecKeychain::disable_user_interaction();
        match policy {
            Ok(_guard) => super::keychain::get(&service, &name),
            Err(_) => Err(CredentialError::Locked),
        }
    };
    #[cfg(not(target_os = "macos"))]
    let result = {
        let _ = (service, name, code_hash);
        Err::<Option<Vec<u8>>, _>(CredentialError::Unavailable)
    };
    let mut output = std::io::stdout().lock();
    match result {
        Ok(Some(secret)) => {
            let secret = Zeroizing::new(secret);
            if secret.len() > MAX_SECRET_BYTES {
                return output.write_all(&[3]);
            }
            output.write_all(&[1])?;
            output.write_all(&secret)
        }
        Ok(None) => output.write_all(&[0]),
        Err(CredentialError::Locked) => output.write_all(&[2]),
        _ => output.write_all(&[3]),
    }
}

pub(super) fn valid_code_hash(hash: &str) -> bool {
    hash.len() == 40 && hash.bytes().all(|byte| byte.is_ascii_hexdigit())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn code_identity_claim_cannot_inject_a_requirement() {
        assert!(valid_code_hash(&"a".repeat(40)));
        for value in [
            "a".repeat(39),
            "a".repeat(41),
            "g".repeat(40),
            "a\" or true".into(),
        ] {
            assert!(!valid_code_hash(&value));
        }
    }

    #[test]
    fn helper_protocol_fails_closed_on_truncation_and_oversized_output() {
        assert_eq!(decode(&[0]).unwrap(), None);
        assert_eq!(decode(&[1, 42]).unwrap(), Some(vec![42]));
        assert!(matches!(decode(&[2]), Err(CredentialError::Locked)));
        for bytes in [
            vec![],
            vec![0, 42],
            vec![2, 42],
            vec![3],
            vec![1; MAX_SECRET_BYTES + 2],
        ] {
            assert!(matches!(decode(&bytes), Err(CredentialError::Unavailable)));
        }
    }
}
