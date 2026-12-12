# Desktop native Rex transfer provider

```json
{
  "id": "E-TERMINAL-008",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-REX-002", "LD-REX-003", "LD-TERM-001"],
  "versions": {
    "terminal": "0.10.0",
    "server": "5f03cec02751fdee51f9221f7dc96735e35abf35",
    "tasksOperations": "53d242e9c9348c3a50847c772c5cd44b11fbeeda",
    "rustc": "1.99.0"
  },
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "scripts/ci-sources.json",
    "spec/src/current/rex.md",
    "spec/src/history/E-TERMINAL-008.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification/rex.md",
    "src-tauri/Cargo.lock",
    "src-tauri/Cargo.toml",
    "src-tauri/tests/rex_live.rs"
  ],
  "contractReview": "Desktop and its native Tasks adapter use the same Server Core and Protocol crates. The Rex service negotiates support for moving tabs and requires the requesting window to hold both sessions.",
  "acceptanceReview": "The first native build failed with E0277 when Desktop registered TaskOperations. The aligned Cargo graph builds all test targets. Against an isolated Rex server, the Desktop service attached, reported the move capability, read events and released its window. The session remained available afterwards.",
  "runs": [
    {
      "name": "Candidate build with divergent Core revisions",
      "command": "cargo check --manifest-path src-tauri/Cargo.toml",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Native build with one operation-provider trait identity",
      "command": "cargo +1.99.0 check --manifest-path src-tauri/Cargo.toml --tests",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Locked reverse dependencies of Core and Protocol",
      "command": "cargo tree --locked --manifest-path src-tauri/Cargo.toml -i lapis-app-core --depth 1 and the same command for lapis-app-protocol",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Live attachment and release against a disposable Rex server",
      "command": "REX_LIVE=1 cargo +1.99.0 test --locked --manifest-path src-tauri/Cargo.toml --test rex_live -- --ignored",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": [
    "Cold native-window lifecycle acceptance is tracked separately from live service verification."
  ]
}
```
