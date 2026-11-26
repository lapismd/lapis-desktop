# Native background-job credential custody

```json
{
  "id": "E-JOB-008",
  "date": "2026-11-26",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": [
    "LD-JOB-006",
    "LD-JOB-007",
    "LD-JOB-008",
    "LD-GOV-004",
    "LD-CI-001"
  ],
  "files": [
    "src-tauri/src/credentials/background.rs",
    "src-tauri/src/credentials/keychain.rs",
    "src-tauri/src/credentials/mod.rs",
    "src-tauri/src/host/vault/credentials.rs",
    "src-tauri/src/host/state.rs",
    "src-tauri/src/vault/services/background.rs",
    "src-tauri/tests/background_job_credentials.rs",
    "src-tauri/tests/background_jobs.rs",
    "src-tauri/Cargo.toml",
    "src-tauri/Cargo.lock",
    "spec/src/current/background.md",
    "spec/src/current/desktop.md",
    "spec/src/current/files.md",
    "spec/src/current/governance.md",
    "spec/src/verification/background-jobs.md",
    "spec/src/backlog.md",
    "spec/src/navigation/history-01.md",
    ".changeset/job-native-credential-custody.md",
    "scripts/ci-sources.json",
    ".github/dependency-automation/artifact-projection.json",
    "spec/src/current/local-dependencies.md"
  ],
  "versions": {
    "sharedCore": "6a674baa2d98da6cfc4b4b21a7eb160e120bb321",
    "beforeSource": "027085eae2ea28e2899104e88d21bc2e734d37ff",
    "portableSource": "f89fcb54ac72627707719ce7bfbedaf7f07609f8"
  },
  "contractReview": "Shared Core owns approved network policy and cancellation. Desktop supplies profile/vault/plugin/job Keychain custody independently of foreground plugin grants. Unattended reads suppress authentication UI per query; no global interaction policy or renderer fallback. Beancount provider/project/ledger admission remains a separate native service boundary. The unchanged owning projection computation renews the descriptor for the reviewed Server inventory change; SDK mutation and immutable-byte assertions remain enabled.",
  "acceptanceReview": "The unsupported-platform regression initially also had a misplaced inner attribute; correcting that fixture left only the expected missing background_job_scope import. Actual macOS locked custody, replacement/removal and cold-process journeys remain required. Full governance identified the stale hosted Server fixture pin; the fixtures now select the same immutable revision as Cargo, without changing either assertion.",
  "runs": [
    {
      "name": "Corrected unsupported-platform regression before implementation: zero passed, one compile failure",
      "command": "test:rust --test background_job_credentials (lapis-desktop-validation-41eba2fb-a680-4492-a2ac-42a3192a50aa)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Owner namespace isolation and unsupported-platform refusal: two passed",
      "command": "test:rust --lib credentials::background; test:rust --test background_job_credentials (Omarchy a766f0f7197bb68766d4d4a74eda9becde6aed2f)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Shared native adapter and e2e strict Clippy passed; specification stopped at table formatting",
      "command": "spec:check (lapis-desktop-validation-bfd96437-22f3-406f-a04a-4ce091083e36)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Full governance/renderer source lane before hosted Server fixture alignment: 976 passed, two failed",
      "command": "test (lapis-desktop-validation-1fb84925-100b-4a28-9f67-1695ec257d09); original log desktop-job-custody-final-source-complete.log",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Exact native fixture and portable source regression files: 13 passed",
      "command": "node --test tests/governance/native-fixture-portability.test.mjs tests/governance/validation-native.test.mjs (Omarchy bc23dd1f)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Aligned fixture inventory exposed stale immutable SDK projection: 976 passed, two failed",
      "command": "test (lapis-desktop-validation-89cdb840-9cdc-452f-94f4-474f1a96e886)",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Exact projection and release-context regressions after regenerated descriptor: 28 passed",
      "command": "node --test tests/governance/artifact-projection.test.mjs tests/governance/release-context.test.mjs (Omarchy generated projection receipt)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Complete portable qualification: 978 governance/renderer, 749 policy/TypeScript and 297 Rust tests passed; two existing ignored native-only cases",
      "command": "test; build; check; spec:check (lapis-desktop-validation-18d0cd04-91c0-41b7-9072-f659e7a5514d)",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": [
    "Released Notes controls adoption",
    "Actual host network and macOS custody journeys",
    "Hosted macOS compile and full consumer catalog qualification"
  ]
}
```

The direct Server Git dependency temporarily selects the source-qualified PR159
head for integration validation. It must advance to the landed release revision
before final host qualification. Cargo resolution ran on Omarchy; existing
registry package versions remain locked. No user profile or live bank is used.
