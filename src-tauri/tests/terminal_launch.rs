//! Desktop's app-core terminal launch policy (LD-TERM-001/002).
use lapis_app_core::{
    services::{Client, EnvInherit, Runtime},
    vault::VaultRoot,
};
use lapis_app_protocol::terminal::{TerminalCommand, TerminalValue};
use lapis_desktop::terminal::{
    policy::{launch, start_directory},
    shell::is_executable_file,
};
use std::{fs, path::Path, time::Duration};
use uuid::Uuid;

fn vault() -> tempfile::TempDir {
    let dir = tempfile::tempdir().unwrap();
    fs::create_dir_all(dir.path().join(".lapis")).unwrap();
    fs::create_dir_all(dir.path().join("notes")).unwrap();
    dir
}
fn settings(dir: &Path, text: &str) {
    fs::write(dir.join(".lapis/terminal.json"), text).unwrap();
}

#[test]
fn a_new_shell_uses_the_preferred_or_login_shell_behind_the_environment_fence() {
    let dir = vault();
    let default = launch(dir.path()).unwrap();
    assert!(default.program.is_absolute() && is_executable_file(&default.program));
    assert!(matches!(default.inherit, EnvInherit::Only(_)));
    settings(dir.path(), r#"{"terminal.shell":"/bin/sh"}"#);
    assert_eq!(launch(dir.path()).unwrap().program, Path::new("/bin/sh"));
    for text in [
        r#"{"shell":"/tmp"}"#,
        r#"{"shell":"sh"}"#,
        r#"{"shell":3}"#,
        "invalid",
    ] {
        settings(dir.path(), text);
        assert!(launch(dir.path()).is_err(), "{text}");
    }
}

#[test]
fn the_start_folder_is_vault_relative_and_confined() {
    let dir = vault();
    let root = VaultRoot::open(dir.path()).unwrap();
    assert_eq!(start_directory(&root).unwrap(), None);
    settings(dir.path(), r#"{"cwd":"notes"}"#);
    assert_eq!(start_directory(&root).unwrap().as_deref(), Some("notes"));
    settings(dir.path(), r#"{"cwd":"."}"#);
    assert_eq!(start_directory(&root).unwrap(), None);
    for text in [
        r#"{"cwd":"../"}"#,
        r#"{"cwd":"/etc"}"#,
        r#"{"cwd":"missing"}"#,
    ] {
        settings(dir.path(), text);
        assert!(start_directory(&root).is_err(), "{text}");
    }
}

fn create(client: &Client, cwd: Option<&str>) -> Uuid {
    let command = TerminalCommand::Create {
        cwd: cwd.map(Into::into),
        cols: 80,
        rows: 24,
    };
    match client.terminal(command).unwrap() {
        TerminalValue::Created { session_id } => session_id,
        other => panic!("unexpected {other:?}"),
    }
}
fn read_until(client: &Client, id: Uuid, marker: &str) -> String {
    let (mut cursor, mut text) = (0, String::new());
    for _ in 0..20 {
        let output = client
            .terminal_output(id, cursor, Duration::from_millis(500))
            .unwrap();
        cursor = output.cursor;
        text.push_str(&String::from_utf8_lossy(&output.bytes));
        if text.contains(marker) {
            return text;
        }
    }
    panic!("missing {marker:?} in {text:?}");
}

#[test]
fn each_window_client_owns_only_its_own_shells() {
    let dir = vault();
    settings(dir.path(), r#"{"shell":"/bin/sh","cwd":"notes"}"#);
    let runtime = Runtime::default().with_terminal_launch(|root, _| launch(root));
    let root = VaultRoot::open(dir.path()).unwrap();
    let service = runtime.admit_root(Uuid::new_v4(), root).unwrap();
    let (first, second) = (service.attach().unwrap(), service.attach().unwrap());
    let kept = create(&first, Some("notes"));
    let closed = create(&second, None);
    let write = |client: &Client, id, data: &str| {
        client
            .terminal(TerminalCommand::Write {
                session_id: id,
                data: data.into(),
            })
            .unwrap();
    };
    write(&first, kept, "echo \"S=$SHELL P=$(pwd)\"\n");
    let text = read_until(&first, kept, "S=/bin/sh P=");
    assert!(text.contains("/notes"), "{text}");
    // Retiring one window's client leaves the other window's shell running.
    second.detach().unwrap();
    assert!(second.terminal_output(closed, 0, Duration::ZERO).is_err());
    write(&first, kept, "echo still-$((1+1))\n");
    read_until(&first, kept, "still-2");
}
