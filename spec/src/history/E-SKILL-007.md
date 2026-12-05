# Desktop signed operation intake

```json
{
  "id": "E-SKILL-007",
  "date": "2026-12-05",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-SKILL-001", "LD-TASK-001", "LD-TASK-002", "LD-GOV-004"],
  "files": [
    ".changeset/desktop-signed-plugin-operations.md",
    "scripts/ci-sources.json",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/current/tasks.md",
    "spec/src/navigation/history-02.md",
    "src-tauri/Cargo.toml",
    "src-tauri/Cargo.lock",
    "src-tauri/src/host/state.rs",
    "src-tauri/src/vault/services.rs",
    "src-tauri/tests/cli_content.rs",
    "src-tauri/tests/cli_plugin_operations.rs",
    "src-tauri/tests/fixtures/tasks-0.4.0/installed-plugins.json.txt",
    "src-tauri/tests/fixtures/tasks-0.4.0/manifest.json.txt",
    "src-tauri/tests/fixtures/tasks-0.4.0/release.signed.json.txt"
  ],
  "versions": {
    "coreCandidate": "4ed724d86fa2de364535e1b76bc378d11a7243a1",
    "tasksAdapterCandidate": "0524da5a4733",
    "tasksReleaseProof": "0.4.0"
  },
  "contractReview": "The loopback listener uses the shared signed archive catalog and the Tasks-owned provider through one Core registry. Live access remains scoped to approved vault installations.",
  "acceptanceReview": "The listener admits the Tasks read in the vault carrying official release proof and refuses the same invocation in an independently configured sibling. The original skills, revocation, MCP discovery and native Task writer tests pass.",
  "runs": [
    {
      "name": "linux-desktop-loopback-and-native-tasks",
      "command": "cargo test --locked --manifest-path src-tauri/Cargo.toml --test cli_content --test core_tasks_service --test cli_plugin_operations",
      "result": "pass",
      "failures": 0,
      "detail": "Ten tests with the Git-pinned Core and Tasks provider candidates."
    }
  ],
  "remaining": [
    "Refresh both source pins to the qualified merge revisions.",
    "Qualify packaged Desktop and registry installation with released artifacts."
  ]
}
```
