# Desktop terminal over app-core

Desktop adds a native terminal path over `lapis-app-core`: one client per main
window admission, per-create launch policy and two bounded commands. The
renderer still uses the lapis-terminal plugin; the shared plugin switch and its
cold native acceptance follow in a later slice.

```json
{
  "id": "E-TERMINAL-002",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-TERM-001", "LD-TERM-002"],
  "versions": {
    "server": "lapis-server 2329b0bf6e50372817e58b6953fbcc2b42e31b1c (per-create terminal launch policy, merged PR #240)",
    "terminalHost": "terminal-host 37c95a1383e8ac3103824a615241b5006679e2cb (per-session command, PR #14; inherited-environment allowlist, PR #15)",
    "tasksOperations": "lapis-plugin-tasks 9e89ec612d8fe5129f59e30f44c674623a8862ec (same Server pin, merged PR #56)",
    "rustc": "1.99.0",
    "platform": "macOS ARM64"
  },
  "files": [
    ".changeset/desktop-terminal-app-core.md",
    ".github/dependency-automation/artifact-projection.json",
    "scripts/ci-sources.json",
    "scripts/main-capabilities.json",
    "scripts/source-audit.mjs",
    "scripts/spec-contracts.mjs",
    "spec-validator.config.mjs",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/current/plugins.md",
    "spec/src/current/terminal.md",
    "spec/src/history/E-TERMINAL-002.md",
    "spec/src/navigation/current.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md",
    "spec/src/verification/terminal.md",
    "src-tauri/Cargo.lock",
    "src-tauri/Cargo.toml",
    "src-tauri/build.rs",
    "src-tauri/capabilities/main.json",
    "src-tauri/src/host/lifecycle.rs",
    "src-tauri/src/host/mod.rs",
    "src-tauri/src/host/terminal.rs",
    "src-tauri/src/host/terminal/commands.rs",
    "src-tauri/src/host/terminal/mod.rs",
    "src-tauri/src/terminal/mod.rs",
    "src-tauri/src/terminal/policy.rs",
    "src-tauri/src/terminal/shell.rs",
    "src-tauri/src/vault/services.rs",
    "src-tauri/tests/terminal_launch.rs"
  ],
  "contractReview": "The renderer still sends no launch specification. desktop_terminal_command refuses a create that names a folder and supplies the start folder from the admitted .lapis/terminal.json; app-core runs Desktop's launch factory for every create, which validates the preferred shell or falls back to $SHELL, the passwd shell or /bin/sh, launches it with -l and passes only nine fenced host variables. Each main-window admission owns one app-core client; reload keeps the suspended admission's client for the same vault identity, and explicit release, vault closure, revocation, window destruction and exit detach it, which stops only that window's shells. Two main-window grants are added. The capability inventory moves to scripts/main-capabilities.json to keep the audit under its size limit.",
  "acceptanceReview": "Integration tests drive the real app-core runtime and terminal-host PTYs: launch policy, the confined start folder and per-window teardown. The old lapis-terminal plugin stays registered, so current Terminal behaviour is unchanged. Renderer use, reload replay and cold native acceptance are qualified with the shared plugin switch.",
  "runs": [
    {
      "name": "Desktop terminal launch integration",
      "command": "cargo test --manifest-path src-tauri/Cargo.toml --test terminal_launch",
      "result": "pass",
      "failures": 0,
      "detail": "3 passed: preferred or login shell behind the environment fence with invalid shells refused; vault-relative confined start folder; one window's detach stops its shell while another window's shell keeps running in notes/ with SHELL=/bin/sh."
    },
    {
      "name": "Shell resolution unit tests and existing policy tests",
      "command": "cargo test --manifest-path src-tauri/Cargo.toml --lib terminal && cargo test --manifest-path src-tauri/Cargo.toml --test terminal_policy",
      "result": "pass",
      "failures": 0,
      "detail": "2 + 2 passed: a directory or relative $SHELL falls through; the fenced variable list; the unchanged lapis-terminal launch-spec policy."
    },
    {
      "name": "Strict Clippy before the Tasks pin",
      "command": "cargo clippy --all-targets -- -D warnings",
      "result": "fail",
      "failures": 1,
      "detail": "Two lapis-app-core copies: lapis-task-operations still pinned Server 8b11f9d. Fixed upstream on the lapis-plugin-tasks branch pinned above, not in Desktop."
    },
    {
      "name": "Strict Clippy on macOS, normal and e2e",
      "command": "cargo clippy --locked --all-targets [--features e2e] -- -D warnings",
      "result": "fail",
      "failures": 2,
      "detail": "Only needless_return in macOS-only src/credentials/keychain.rs, unchanged from main and outside Linux CI's Clippy target; with that lint allowed both configurations report no finding."
    },
    {
      "name": "Source architecture and capability audit",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:architecture",
      "result": "pass",
      "failures": 0,
      "detail": "After moving the capability inventory to scripts/main-capabilities.json; the first run reported source-audit.mjs over 300 counted lines."
    },
    {
      "name": "App ownership audit",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:app-ownership",
      "result": "pass",
      "failures": 0,
      "detail": "Source boundaries pass."
    },
    {
      "name": "Desktop Rust suite",
      "command": "cargo test --locked --manifest-path src-tauri/Cargo.toml",
      "result": "pass",
      "failures": 0,
      "detail": "317 passed, 0 failed after cloning the ignored AI, CLI and bundled-skills resources."
    },
    {
      "name": "Specification check",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm spec:check",
      "result": "pass",
      "failures": 0,
      "detail": "All 5 lanes after moving the LD-TERM rows to verification/terminal.md (verification.md exceeded 32,768 bytes), registering current/terminal.md as a contract chapter and amending desktop.md and governance.md within their byte limits, and refreshing the reviewed SDK projection digest for the private-inventory Server revision. The Docker runtime could not start: its 8-CPU request exceeds this Docker Desktop's 5 CPUs."
    },
    {
      "name": "Evidence check",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:evidence",
      "result": "pass",
      "failures": 0,
      "detail": "612 records."
    },
    {
      "name": "Native check lane on macOS",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check",
      "result": "fail",
      "failures": 2,
      "detail": "Storybook parity (118 families, 0 findings) and earlier stages pass; check:rust stops on the two pre-existing macOS-only keychain.rs needless_return findings."
    },
    {
      "name": "Native test lane on macOS",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm test",
      "result": "fail",
      "failures": 6,
      "detail": "1006 passed, 6 failed. Two were this change: native-fixture-portability and validation-native need scripts/ci-sources.json on the new Server revision; after updating it both pass (4/4, 9/9). The other four (dependency-note-consumption, projected-audit-context, release-context, refresh-local-dependencies) fail identically on unchanged main in this workspace and belong to the local native environment."
    }
  ],
  "remaining": [
    "Switch the renderer to the shared Terminal plugin and retire the lapis-terminal registration.",
    "Cold native-window acceptance with a disposable profile.",
    "Hosted validation on the pushed revision."
  ]
}
```
