//! Admitted on-disk preferences for app-core shells (LD-TERM-001/002).
use lapis_app_core::vault::VaultRoot;
use lapis_desktop::terminal::policy::{launch, start_directory};
use std::{fs, path::Path};

#[test]
fn legacy_preference_keys_select_only_valid_executable_and_admitted_cwd() {
    let dir = tempfile::tempdir().unwrap();
    fs::create_dir_all(dir.path().join(".lapis")).unwrap();
    fs::create_dir_all(dir.path().join("notes")).unwrap();
    let root = VaultRoot::open(dir.path()).unwrap();
    assert_eq!(start_directory(&root).unwrap(), None);
    fs::write(
        dir.path().join(".lapis/terminal.json"),
        r#"{"terminal.shell":"/bin/sh","terminal.cwd":"notes"}"#,
    )
    .unwrap();
    assert_eq!(launch(dir.path()).unwrap().program, Path::new("/bin/sh"));
    assert_eq!(start_directory(&root).unwrap().as_deref(), Some("notes"));
    for text in [
        r#"{"shell":"/tmp"}"#,
        r#"{"shell":"relative"}"#,
        r#"{"shell":3}"#,
        "invalid",
    ] {
        fs::write(dir.path().join(".lapis/terminal.json"), text).unwrap();
        assert!(launch(dir.path()).is_err(), "{text}");
    }
}

#[test]
fn replaced_physical_root_cannot_launch_using_an_old_admission() {
    let parent = tempfile::tempdir().unwrap();
    let path = parent.path().join("vault");
    fs::create_dir(&path).unwrap();
    let root = VaultRoot::open(&path).unwrap();
    fs::rename(&path, parent.path().join("old")).unwrap();
    fs::create_dir(&path).unwrap();
    assert!(start_directory(&root).is_err());
}
