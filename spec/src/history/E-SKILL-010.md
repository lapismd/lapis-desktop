# Pin Desktop loopback to merged Server and Tasks sources

```json
{
  "id": "E-SKILL-010",
  "date": "2026-12-05",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-004", "LD-GOV-006", "LD-SKILL-001", "LD-TASK-002"],
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "scripts/ci-sources.json",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/current/tasks.md",
    "spec/src/navigation/history-02.md",
    "spec/src/verification/skills.md",
    "src-tauri/Cargo.lock",
    "src-tauri/Cargo.toml"
  ],
  "versions": {
    "core": "7db238e675688a26797ff870334e6bf38f8ea87f",
    "tasks": "102d9e300855bf8d024a09f4077c784f64e38168",
    "validator": "0.2.1"
  },
  "contractReview": "Desktop and the Tasks adapter share one merged Core and Protocol source. The Desktop SDK projection is derived from the refreshed source inventory.",
  "acceptanceReview": "Server merge tree matches the previous candidate. The Tasks operation adapter source and service trees match the earlier candidate, with the new adapter manifest using merged Core. The earlier ten locked loopback cases cover the implementation. Exact pinned host CI and native application acceptance remain pending.",
  "runs": [
    {
      "name": "Source identity and Tasks provider",
      "command": "GitHub commit and tree API; pnpm test:operations in Lapismd Tasks",
      "result": "pass",
      "failures": 0,
      "detail": "Server tree and both Tasks subtrees match. Both Tasks provider cases pass against merged Server Core."
    },
    {
      "name": "Exact SDK projection",
      "command": "Compute and check the Desktop SDK projection from the updated source inventory",
      "result": "pass",
      "failures": 0,
      "detail": "The regenerated descriptor admits the reviewed source shape and all 27 projection tests pass."
    },
    {
      "name": "Resolved Cargo source identities",
      "command": "cargo +1.99.0 metadata --locked --filter-platform aarch64-apple-darwin --format-version 1 --manifest-path src-tauri/Cargo.toml",
      "result": "pass",
      "failures": 0,
      "detail": "Cargo resolved a single lapis-app-core, lapis-app-protocol, and lapis-task-operations instance with the merged revisions."
    }
  ],
  "remaining": ["Run final-head Desktop CI and native acceptance."]
}
```
