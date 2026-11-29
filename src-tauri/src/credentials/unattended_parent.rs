//! Bind the helper to the same active signed code, not a caller-chosen namespace.
use super::unattended_process::{Output, capture};
use lapis_app_core::credentials::CredentialError;
use security_framework::os::macos::code_signing::{
    Flags, GuestAttributes, SecCode, SecRequirement,
};
use std::process::{Command, Stdio};
use std::sync::OnceLock;
use std::time::Duration;

pub(super) fn identity() -> Result<String, CredentialError> {
    static HASH: OnceLock<String> = OnceLock::new();
    if let Some(hash) = HASH.get() {
        return Ok(hash.clone());
    }
    let inspect = || {
        let architecture = match std::env::consts::ARCH {
            "aarch64" => "arm64",
            "x86_64" => "x86_64",
            _ => return Err(CredentialError::Unavailable),
        };
        let executable = std::env::current_exe().map_err(|_| CredentialError::Unavailable)?;
        let child = Command::new("/usr/bin/codesign")
            .args(["--display", "--verbose=4", "--arch", architecture])
            .arg(executable)
            .env_clear()
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::piped())
            .spawn()
            .map_err(|_| CredentialError::Unavailable)?;
        let bytes = capture(child, None, Output::Stderr, 16384, Duration::from_secs(1))?;
        std::str::from_utf8(&bytes)
            .ok()
            .and_then(|text| text.lines().find_map(|line| line.strip_prefix("CDHash=")))
            .filter(|hash| super::unattended::valid_code_hash(hash))
            .map(str::to_owned)
            .ok_or(CredentialError::Unavailable)
    };
    let hash = inspect()?;
    let _ = HASH.set(hash.clone());
    Ok(hash)
}

pub(super) fn verify(code_hash: &str) -> Result<(), CredentialError> {
    let unavailable = |_| CredentialError::Unavailable;
    let requirement: SecRequirement = format!("cdhash H\"{code_hash}\"")
        .parse()
        .map_err(unavailable)?;
    let flags = Flags::STRICT_VALIDATE | Flags::NO_NETWORK_ACCESS;
    // Validate both active code objects: a caller cannot nominate its own hash,
    // spoof an executable path, or substitute another ad-hoc signing identifier.
    SecCode::for_self(Flags::NONE)
        .and_then(|code| code.check_validity(flags, &requirement))
        .map_err(unavailable)?;
    let pid = rustix::process::getppid().ok_or(CredentialError::Unavailable)?;
    let mut attributes = GuestAttributes::new();
    attributes.set_pid(pid.as_raw_pid());
    SecCode::copy_guest_with_attribues(None, &attributes, Flags::NONE)
        .and_then(|code| code.check_validity(flags, &requirement))
        .map_err(unavailable)?;
    if rustix::process::getppid() != Some(pid) {
        return Err(CredentialError::Unavailable);
    }
    Ok(())
}
