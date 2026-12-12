# Desktop Rex sessions

Desktop opens Rex sessions through the shared standalone `rex` plugin and the
app-core Rex service. Native-window acceptance remains pending.

```json
{
  "id": "E-REX-001",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-REX-001", "LD-REX-002", "LD-REX-003"],
  "versions": {
    "terminalPlugin": "@lapis-notes/lapis-plugin-terminal 0.8.0 from npm",
    "server": "lapis-server 8b11f9d80000c021ee4eea5c27b610385aff428e (app-core Rex service, PR #238)",
    "tasksOperations": "lapis-plugin-tasks 3cfc943dc4a083546a0a462e30c30f23d9cf7f5b (same Server pin, PR #55)",
    "localPrivatePrerequisite": "AI 0.2.0 from lapis-ai 9a98293c26524c9320acdd9767e34e8ffdd7170c, packed by scripts/ci-install.mjs",
    "rustc": "1.99.0",
    "platform": "macOS ARM64"
  },
  "files": [
    ".changeset/desktop-rex-sessions.md",
    ".github/dependency-automation/artifact-projection.json",
    "package.json",
    "pnpm-lock.yaml",
    "scripts/ci-sources.json",
    "scripts/source-audit.mjs",
    "scripts/spec-contracts.mjs",
    "spec-validator.config.mjs",
    "spec/src/current/desktop.md",
    "spec/src/current/files.md",
    "spec/src/current/governance.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/current/rex.md",
    "spec/src/history/E-REX-001.md",
    "spec/src/navigation/current.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification/rex.md",
    "src-tauri/Cargo.lock",
    "src-tauri/Cargo.toml",
    "src-tauri/build.rs",
    "src-tauri/capabilities/main.json",
    "src-tauri/src/host/lifecycle.rs",
    "src-tauri/src/host/mod.rs",
    "src-tauri/src/host/rex.rs",
    "src-tauri/src/host/vault/mod.rs",
    "src-tauri/src/lib.rs",
    "src-tauri/src/rex/mod.rs",
    "src-tauri/tests/rex_live.rs",
    "src/components/terminal/rex-plugin.ts",
    "src/components/views/NotesWorkspace.svelte",
    "src/components/views/Shell.svelte",
    "src/components/views/notes-bundled-plugins.ts",
    "src/lib/native/native-rex.ts",
    "src/lib/terminal/rex-binding.ts",
    "src/lib/terminal/rex-transport.ts",
    "tests/renderer/rex-transport.test.mjs"
  ],
  "contractReview": "Desktop bundles the shared standalone rex plugin under its own identity, so the desktop-owned terminal plugin keeps its shells. Every Rex operation runs through lapis-app-core's shared Rex service with the window label as client; Desktop adds only main-window admission with per-call vault re-verification, the local socket location, a vault-root start directory and reload/close/exit lifecycle. Five main-window grants are added; plugins gain no socket, executable or directory input.",
  "acceptanceReview": "Unit, renderer and type checks cover gating, admission, discovery and lifecycle. A live service run against the real local Rex Server lists, attaches, views, reads events and releases while the session survives. Cold native-window acceptance of the Rex views in a built Desktop app with a disposable profile remains required before LD-REX rows advance from Partial.",
  "runs": [
    {
      "name": "Rex service policy unit tests",
      "command": "cargo test --manifest-path src-tauri/Cargo.toml --lib rex",
      "result": "pass",
      "failures": 0,
      "detail": "3 passed: socket discovery and REX_SERVER override, disabled mirror without a server, vault-root-only start directory."
    },
    {
      "name": "Desktop Rust suite",
      "command": "cargo test --manifest-path src-tauri/Cargo.toml",
      "result": "pass",
      "failures": 0,
      "detail": "312 passed, 0 failed, 3 ignored across 70 test binaries after preparing the CLI, AI and bundled-skills resources."
    },
    {
      "name": "Live Rex service against the local Rex Server",
      "command": "REX_LIVE=1 cargo test --manifest-path src-tauri/Cargo.toml --test rex_live -- --ignored",
      "result": "pass",
      "failures": 0,
      "detail": "Listed sessions, attached and viewed one, read events and released the window; the session remained listed in Rex afterwards."
    },
    {
      "name": "Rex renderer transport and admission",
      "command": "node --import tsx --test tests/renderer/rex-transport.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "4 passed: no call while untrusted or in Safe Mode, single admission before commands, retried failed admission, reload/close release and aborted reads."
    },
    {
      "name": "Renderer types",
      "command": "pnpm exec svelte-check --tsconfig tsconfig.json --fail-on-warnings",
      "result": "pass",
      "failures": 0,
      "detail": "0 errors and 0 warnings across 3,942 files."
    },
    {
      "name": "Strict Clippy before the Tasks pin",
      "command": "cargo clippy --all-targets -- -D warnings",
      "result": "fail",
      "failures": 1,
      "detail": "Two lapis-app-core copies: lapis-task-operations still pinned Server 7db238e6, so TaskOperations implemented the old OperationProvider. Fixed upstream in lapis-plugin-tasks PR #55, not in Desktop."
    },
    {
      "name": "Strict Clippy on macOS after the Tasks pin",
      "command": "cargo clippy --all-targets -- -D warnings",
      "result": "fail",
      "failures": 2,
      "detail": "Only needless_return in macOS-only src/credentials/keychain.rs, unchanged from main and outside Linux CI's Clippy target; no finding in the Rex change."
    },
    {
      "name": "Source architecture and capability audit",
      "command": "pnpm check:architecture",
      "result": "pass",
      "failures": 0,
      "detail": "After keeping NotesWorkspace at 300 counted lines and adding the five Rex grants to the exact main-window capability inventory; the first run reported both."
    },
    {
      "name": "Specification check",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm spec:check",
      "result": "pass",
      "failures": 0,
      "detail": "All 5 lanes after keeping desktop.md and governance.md under 32,768 bytes, refreshing the reviewed SDK projection digest for the new runtime dependency and mapping files.md for vault closure."
    },
    {
      "name": "Native check lane on macOS",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check",
      "result": "fail",
      "failures": 2,
      "detail": "Storybook parity (118 families, 0 findings), spec validation and types pass; check:rust stops on the two pre-existing macOS-only keychain.rs needless_return findings. The canonical lane is the Linux Docker/hosted runtime."
    }
  ],
  "remaining": [
    "Cold native-window acceptance of attach, split, typing, reload and vault closure with a disposable profile and a real Rex Server.",
    "Terminal's API and Design Core peer ranges still exclude Desktop's cohort; the unmet-peer warnings stay visible until Terminal's reviewed intake policy admits them.",
    "Hosted validation on the pushed revision."
  ]
}
```

The live service run used the developer's own running Rex Server read-only apart
from one attach and its release; no Rex session, window or pane was created or
destroyed.
