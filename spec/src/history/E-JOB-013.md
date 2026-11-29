# E-JOB-013 — Isolate unattended legacy Keychain reads

```json
{
  "id": "E-JOB-013",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-JOB-008", "LD-CI-001", "LD-GOV-004", "LD-GOV-002"],
  "files": [
    "src-tauri/src/main.rs",
    "src-tauri/src/credentials/mod.rs",
    "src-tauri/src/credentials/keychain.rs",
    "src-tauri/src/credentials/unattended.rs",
    "spec/src/current/background.md",
    "spec/src/navigation/history-01.md",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md"
  ],
  "versions": {
    "failedSource": "f5100c8d777b5a617b5243abaae629f1c6cfd73c",
    "failedRun": "46229376124",
    "failedExecutable": "d71ed22b97551663344695ac6b7e533d96f44059ce18d33d0e6d9eeeec95e21e",
    "macOS": "27.0",
    "qualifiedLinuxSource": "be7f133dd302d7a8de9624f28b715c2efaa334b1",
    "qualifiedLinuxExecutable": "2184d7e333551806eebc01f2c4011765f40f35b29dd319e64c0ccf6d75b4f7c6",
    "javascriptLockSha256": "ea3c30db9080c7dadbfec638ab91323664914ef7fb18b49ee3f9d9dd1fc2b808",
    "nativeLockSha256": "beea7f2876c3501273d1426c34e5ee2ccc9e88edbadc9cc14615fb17f808d836"
  },
  "contractReview": "Background Keychain reads must refuse authentication without changing the foreground process policy. Legacy file-based ACLs ignore query-only suppression. Each read therefore uses a bounded child of the same executable before host/UI startup, with private pipes and a validated background namespace. No unsafe Rust or alternate credential persistence is introduced.",
  "acceptanceReview": "Actual macOS source f510 passed admission, detached HTTP completion, cold credential rotation and removal-before-dispatch, then failed the restricted ACL status call with Script execution timed out. Securityd confirms it requested authentication. Isolated OS probes reproduce query-only Fail and LAContext failures; process-local suppression in a one-read probe refuses in 0.0297 seconds. All diagnostic items are removed. The product helper preserves the unchanged native acceptance assertions and needs full source and fresh macOS qualification. The final specification-first gate correctly required the Desktop chapter for the new early process mode. That mapped contract is now explicit; a superseded follow-up worker was deliberately stopped before claiming acceptance. Final repaired source be7f133d passes initial and final specification gates, full check/test/build, strict normal/e2e Clippy, 980 governance/renderer, 749 TypeScript, 298 Rust cases (two existing ignored), evidence and all 12 actual GTK/WebKit cases. The production renderer/catalog inputs remain unchanged from E-JOB-011. Fresh macOS custody acceptance still requires the CI-built repaired executable.",
  "runs": [
    {
      "name": "Original macOS bank test: restricted ACL status timed out; preceding four stages passed",
      "command": "LAPIS_DESKTOP_NATIVE_LANE=1 node scripts/macos-native-lanes.mjs job-network; CI artifact 46229376124 attempt1",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Isolated legacy Keychain process suppression probe returned refusal in 0.0297 seconds",
      "command": "Swift Security diagnostic, disposable exact-scope item; no secret output",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Two source 3da42a73 check attempts stopped on evidence prose formatting; Rust focus and both Clippy configurations passed",
      "command": "Omarchy full check; formatter uses Desktop proseWrap=always after repair",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Two formatted-source workers refused below the unchanged 4 GiB root capacity bound before product tests",
      "command": "Omarchy workers d7753a6c and 7eb3d3a3; task-owned completed containers archived/hashed before removal, preserving volumes/images",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Initial complete source/native run reached the final specification-first gate, which required the Desktop process-mode contract",
      "command": "check, test, build, test:plugin-jobs:native, check:evidence, spec:check; source 1b085530, Omarchy 78ff3afe",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Final complete source and actual Linux native family: all selected lanes pass",
      "command": "spec:check; check; test; build; test:plugin-jobs:native; check:evidence; spec:check; source be7f133d, Omarchy ea4cb166",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": [
    "Fresh macOS bank/Keychain acceptance using the repaired CI executable"
  ]
}
```

The original failure and diagnostics remain preserved separately. No
notification permission, user keychain lock state, global search list or
foreground policy was changed. Apple TN3137 documents the separate file-based
and data-protection implementations; this unsigned preview retains its existing
native custody.
