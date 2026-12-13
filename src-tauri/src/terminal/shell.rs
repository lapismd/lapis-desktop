//! Login-shell resolution and the environment fence for app-core terminals.
use lapis_app_core::services::{EnvInherit, ShellCommand};
use std::{
    ffi::OsString,
    path::{Path, PathBuf},
};

/// POSIX guarantees `/bin/sh`; it is the last candidate.
pub const FALLBACK_SHELL: &str = "/bin/sh";

/// Host variables a shell inherits. Everything else, including credentials in
/// the app's own environment, stays out of the child process.
pub const INHERITED: [&str; 9] = [
    "HOME", "USER", "LOGNAME", "LANG", "LC_ALL", "LC_CTYPE", "TZ", "TMPDIR", "PATH",
];

/// A regular file (following symlinks) the effective user may execute. A
/// directory carries an execute bit too, so `access(X_OK)` alone is not enough.
pub fn is_executable_file(path: &Path) -> bool {
    std::fs::metadata(path).is_ok_and(|meta| meta.is_file())
        && rustix::fs::access(path, rustix::fs::Access::EXEC_OK).is_ok()
}

/// `$SHELL`, then the passwd entry, then [`FALLBACK_SHELL`]; every candidate
/// must be an absolute executable regular file.
pub fn login_shell(shell_env: Option<OsString>) -> PathBuf {
    [shell_env.map(PathBuf::from), passwd_shell()]
        .into_iter()
        .flatten()
        .find(|candidate| candidate.is_absolute() && is_executable_file(candidate))
        .unwrap_or_else(|| FALLBACK_SHELL.into())
}

/// A Finder- or launchd-started app can have no `$SHELL` at all.
fn passwd_shell() -> Option<PathBuf> {
    nix::unistd::User::from_uid(nix::unistd::Uid::current())
        .ok()
        .flatten()
        .map(|user| user.shell)
}

/// The character encoding a shell gets when the app has no locale of its own.
#[cfg(target_os = "macos")]
pub const UTF8_CTYPE: &str = "UTF-8";
#[cfg(not(target_os = "macos"))]
pub const UTF8_CTYPE: &str = "C.UTF-8";

/// A Finder- or launchd-started app has no locale variables, and a C-locale
/// line editor drops non-ASCII input. Like Terminal.app, supply a UTF-8
/// `LC_CTYPE` unless the app already carries a locale choice.
pub fn utf8_ctype(lookup: impl Fn(&str) -> Option<OsString>) -> Option<(OsString, OsString)> {
    let chosen = ["LC_ALL", "LC_CTYPE", "LANG"]
        .iter()
        .any(|name| lookup(name).is_some_and(|value| !value.is_empty()));
    (!chosen).then(|| ("LC_CTYPE".into(), UTF8_CTYPE.into()))
}

/// A login shell with only the fenced host environment.
pub fn command(program: &Path) -> ShellCommand {
    let mut shell = ShellCommand::login_interactive(program);
    shell.args = vec!["-l".into()];
    shell.env = vec![("SHELL".into(), program.as_os_str().to_owned())];
    shell.env.extend(utf8_ctype(|name| std::env::var_os(name)));
    shell.inherit = EnvInherit::Only(INHERITED.iter().map(OsString::from).collect());
    shell
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_shell_without_a_locale_gets_utf8_input_and_a_chosen_locale_is_kept() {
        assert_eq!(
            utf8_ctype(|_| None),
            Some(("LC_CTYPE".into(), UTF8_CTYPE.into()))
        );
        assert_eq!(
            utf8_ctype(|name| (name == "LANG").then(|| "".into())).map(|(k, _)| k),
            Some("LC_CTYPE".into())
        );
        for chosen in ["LC_ALL", "LC_CTYPE", "LANG"] {
            assert_eq!(
                utf8_ctype(|name| (name == chosen).then(|| "C".into())),
                None,
                "{chosen}"
            );
        }
    }

    #[test]
    fn a_directory_or_relative_shell_falls_through_to_a_valid_one() {
        assert!(!is_executable_file(Path::new("/tmp")));
        let fallback = login_shell(Some("/tmp".into()));
        assert!(fallback.is_absolute() && is_executable_file(&fallback));
        let relative = login_shell(Some("sh".into()));
        assert_ne!(relative, PathBuf::from("sh"));
        assert_eq!(
            login_shell(Some("/bin/sh".into())),
            PathBuf::from("/bin/sh")
        );
    }

    #[test]
    fn the_shell_inherits_only_the_fenced_variables() {
        let shell = command(Path::new("/bin/sh"));
        assert_eq!(shell.args, vec![OsString::from("-l")]);
        assert_eq!(shell.env[0], ("SHELL".into(), "/bin/sh".into()));
        assert_eq!(
            shell.env[1..].to_vec(),
            utf8_ctype(|name| std::env::var_os(name))
                .into_iter()
                .collect::<Vec<_>>()
        );
        let EnvInherit::Only(names) = shell.inherit else {
            panic!("the host environment must be fenced");
        };
        assert!(names.contains(&"PATH".into()) && names.contains(&"HOME".into()));
        assert!(
            !names
                .iter()
                .any(|name| name.to_string_lossy().contains("TOKEN"))
        );
    }
}
