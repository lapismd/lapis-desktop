//! Bounded, drained private-pipe execution for native credential reads.
use lapis_app_core::credentials::CredentialError;
use std::io::{Read, Write};
use std::process::Child;
use std::time::{Duration, Instant};
use zeroize::Zeroizing;

pub(super) enum Output {
    Stdout,
    #[cfg(target_os = "macos")]
    Stderr,
}

pub(super) fn capture(
    mut child: Child,
    request: Option<&[u8]>,
    pipe: Output,
    maximum: usize,
    deadline: Duration,
) -> Result<Zeroizing<Vec<u8>>, CredentialError> {
    let output: Option<Box<dyn Read + Send>> = match pipe {
        Output::Stdout => child.stdout.take().map(|p| Box::new(p) as _),
        #[cfg(target_os = "macos")]
        Output::Stderr => child.stderr.take().map(|p| Box::new(p) as _),
    };
    let Some(output) = output else {
        let _ = child.kill();
        let _ = child.wait();
        return Err(CredentialError::Unavailable);
    };
    // Start draining before input is sent, including outputs larger than a pipe.
    let reader = std::thread::spawn(move || {
        let mut bytes = Zeroizing::new(Vec::new());
        output.take((maximum + 1) as u64).read_to_end(&mut bytes)?;
        Ok::<_, std::io::Error>(bytes)
    });
    let start = Instant::now();
    let sent = match request {
        Some(bytes) if bytes.len() <= 2048 => child
            .stdin
            .take()
            .ok_or(CredentialError::Unavailable)
            .and_then(|mut input| {
                input
                    .write_all(bytes)
                    .map_err(|_| CredentialError::Unavailable)
            }),
        Some(_) => Err(CredentialError::InvalidInput),
        None => Ok(()),
    };
    if let Err(error) = sent {
        let _ = child.kill();
        let _ = child.wait();
        let _ = reader.join();
        return Err(error);
    }
    let status = loop {
        match child.try_wait() {
            Ok(Some(status)) => break Some(status),
            Ok(None) if start.elapsed() < deadline => {
                std::thread::sleep(Duration::from_millis(10));
            }
            _ => {
                let _ = child.kill();
                let _ = child.wait();
                break None;
            }
        }
    };
    let bytes = reader
        .join()
        .map_err(|_| CredentialError::Unavailable)?
        .map_err(|_| CredentialError::Unavailable)?;
    if !status.is_some_and(|status| status.success()) {
        return Err(CredentialError::Locked);
    }
    if bytes.len() > maximum {
        return Err(CredentialError::Unavailable);
    }
    Ok(bytes)
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::process::{Command, Stdio};

    #[test]
    fn drains_output_larger_than_the_os_pipe_and_rejects_excess_bytes() {
        for maximum in [32769, 32768] {
            let child = Command::new("/usr/bin/head")
                .args(["-c", "32769", "/dev/zero"])
                .stdout(Stdio::piped())
                .spawn()
                .unwrap();
            let result = capture(child, None, Output::Stdout, maximum, Duration::from_secs(2));
            if maximum == 32769 {
                assert_eq!(result.unwrap().len(), maximum);
            } else {
                assert!(matches!(result, Err(CredentialError::Unavailable)));
            }
        }
    }

    #[test]
    fn timeout_kills_reaps_and_drains_the_owned_process() {
        let child = Command::new("/bin/sleep")
            .arg("30")
            .stdout(Stdio::piped())
            .spawn()
            .unwrap();
        let start = Instant::now();
        let result = capture(child, None, Output::Stdout, 10, Duration::from_millis(20));
        assert!(matches!(result, Err(CredentialError::Locked)));
        assert!(start.elapsed() < Duration::from_secs(2));
    }
}
