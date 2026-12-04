# Expose packaged skills on Desktop loopback

```json
{
  "id": "E-SKILL-005",
  "date": "2026-12-04",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-SKILL-001", "LD-GOV-002", "LD-GOV-004"],
  "files": [
    "spec/src/current/desktop.md",
    "spec/src/current/files.md",
    "spec/src/verification/skills.md",
    "spec/src/navigation/history-02.md",
    "spec/src/current/skills.md",
    "src-tauri/src/host/mod.rs",
    "src-tauri/src/host/state.rs",
    "src-tauri/src/host/vault/skills.rs",
    "src-tauri/src/vault/services.rs",
    "src-tauri/tests/cli_content.rs"
  ],
  "versions": {
    "desktopBase": "f2fe73dd6ec59344d2fdeb5784d4c811946f41da",
    "core": "6a11bc3f1903352e2f88ae90cfc662424ff7768f"
  },
  "contractReview": "The local content listener and the main window use the same packaged skill resources and Core ownership. Read and write operations keep independent credential scopes.",
  "acceptanceReview": "The real listener advertised and invoked the read operation. The read credential refused installation. The existing loopback, shutdown and MCP coverage passed.",
  "runs": [
    {
      "name": "native-skill-read-before-fix",
      "command": "cargo test --locked --manifest-path src-tauri/Cargo.toml --test cli_content",
      "result": "fail",
      "failures": 1,
      "detail": "The native list returned 503 when the CLI skill was registered twice."
    },
    {
      "name": "desktop-loopback-linux",
      "command": "cargo test --locked --manifest-path src-tauri/Cargo.toml --test cli_content",
      "result": "pass",
      "failures": 0,
      "detail": "Four tests passed in the Linux validation image. The published Markdown skill resource was extracted using the package range and Rust dependencies remained locked."
    },
    {
      "name": "desktop-full-runner",
      "command": "pnpm test:rust --test cli_content",
      "result": "fail",
      "failures": 1,
      "detail": "Registry-only frozen install found @lapismd/ai missing from the Desktop base lockfile."
    }
  ],
  "remaining": [
    "Hosted required checks, packaged macOS acceptance and the plugin-registry installed workflow remain to be verified."
  ]
}
```
