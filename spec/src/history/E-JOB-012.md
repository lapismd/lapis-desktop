# E-JOB-012 — Final Core and native bank intake

```json
{
  "id": "E-JOB-012",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": [
    "LD-JOB-005",
    "LD-JOB-006",
    "LD-JOB-007",
    "LD-JOB-008",
    "LD-CI-001",
    "LD-GOV-004"
  ],
  "files": [
    "src-tauri/Cargo.toml",
    "src-tauri/Cargo.lock",
    "scripts/ci-sources.json",
    ".github/dependency-automation/artifact-projection.json",
    "spec/src/current/local-dependencies.md",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/current/ci.md",
    "spec/src/navigation/history-01.md",
    ".gitignore",
    "tests/governance/generated-reports.test.mjs",
    "spec/src/backlog.md",
    "spec/src/current/background.md",
    "spec/src/verification/background-jobs.md"
  ],
  "versions": {
    "api": "0.6.18",
    "workspace": "0.4.12",
    "coreSource": "f438962a20f81a85c610367049489eec103b5876",
    "nativeCacheKey": "8f5a4fedb53cdd663bf3",
    "projectionShape": "95d0d443e7ccf46e2b42601ebdd5d510b7ee8033621ab7317acda419101df749",
    "initialLinuxSource": "32ba36667690f917f12429d5cf554fc67b0923ba",
    "initialLinuxExecutable": "b86545e07cdeb4612d67c7f5eb2101a9008698339c0926eb7337d47876209036",
    "serverMerge": "291d2d7105bf824b8674b2488408beb345f14a35",
    "qualifiedLinuxSource": "dfd866f5eba40f68805da4fe9ebbf352b2db7d66",
    "qualifiedLinuxExecutable": "b86545e07cdeb4612d67c7f5eb2101a9008698339c0926eb7337d47876209036",
    "javascriptLockSha256": "ea3c30db9080c7dadbfec638ab91323664914ef7fb18b49ee3f9d9dd1fc2b808",
    "nativeLockSha256": "beea7f2876c3501273d1426c34e5ee2ccc9e88edbadc9cc14615fb17f808d836"
  },
  "contractReview": "Every compiled Core-family crate and native fixture prerequisite selects one immutable Server source. Preserve frozen released SDKs, private Notes pins, native credentials and the reviewed projection-shape helper. Final native acceptance requires this Core commit on normally merged Server main; source tests, actual native Linux execution and local macOS custody remain separate gates.",
  "acceptanceReview": "E-JOB-011 qualifies the released-SDK consumer and full catalog. Cargo workspace regeneration changes only the six expected Server-owned source URLs, with no package version changes. The unchanged owner projection helper regenerates the descriptor; a direct local invocation initially lacked yaml, so its byte-identical SHA256-verified module runs from the operator environment with the released yaml dependency. Native caches are copied by reflink into the newly computed lock-specific key, preserving original caches and enforcing normal Cargo validation. Fresh native Linux family, dedicated macOS custody acceptance remain pending. Core f438962a is now verified on normally merged Server main, with the checked tree unchanged. Initial fresh native execution passes all 12 cases and matching JavaScript/native lock hashes, but its following specification gate correctly refuses a changed Jujutsu head: the generated native receipt was not ignored. The exact new regression reproduces that source-identity change. The repair excludes only root .release/ci-results; a companion assertion requires authored release inputs elsewhere to remain tracked. Full consumer tests, a fresh native family and the original following specification check must pass again before acceptance. The complete repaired consumer and fresh native family now pass: 980 governance/renderer, 749 TypeScript, 297 Rust cases with the same two existing ignores, and 12 actual native cases with zero failures/skips. Evidence and the original following specification gate pass. Native executable and JavaScript/native lock hashes match the earlier native run exactly; the fix changes source report classification only. The previously qualified 2180 catalog cases retain identical production renderer inputs. Actual macOS Keychain bank acceptance remains required.",
  "runs": [
    {
      "name": "Direct local owner-helper setup lacked yaml; no product test executed",
      "command": "import scripts/dependency-automation/artifact-projection.mjs",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Native lock regeneration: exactly six Server package source replacements",
      "command": "cargo update --manifest-path src-tauri/Cargo.toml --workspace",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Unchanged owner projection helper and properly keyed reflink seed",
      "command": "helper SHA256 e677f46ff1b1d07ca39d588840d417b810188c755bf0cae5afd9969e15b24181; native cache 357469becccd34b3614c to 8f5a4fedb53cdd663bf3",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Fresh-pin complete actual native family: 12 passed, zero failed or skipped",
      "command": "test:plugin-jobs:native on source 32ba3666, worker 5c4563f3, 83.84 seconds",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Fresh-pin check, exact 40 registry cases, 13 portability cases and 554 evidence records passed",
      "command": "check plus explicit native-pins and job-registry regression targets on source 32ba3666",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Post-native specification correctly refused the source head changed by a generated unignored report",
      "command": "spec:check after native family on source 32ba3666",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Narrow report/source identity regression reproduced before ignore repair",
      "command": "node --test tests/governance/generated-reports.test.mjs on source c76f95da; one failed, zero passed",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Narrow report regression repaired: one passed; authored release inputs still change the source head",
      "command": "node --test tests/governance/generated-reports.test.mjs on e4fa88a4, Omarchy",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Core source verified on normally merged Server main with identical checked tree",
      "command": "PR159 merged 291d2d71; checked Core f438962a is its ancestor and root trees both 598be86109658683229a0735a400e08c596d8e26",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Complete repaired consumer/native qualification passed; original following spec check passed",
      "command": "check, test (980 governance/renderer, 749 TypeScript, 297 Rust with two existing ignores), build, test:plugin-jobs:native (12 passed/zero failed or skipped; 82.62s), check:evidence (554), spec:check; dfd866f5, Omarchy efb7b2d2",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": ["Fresh verified macOS Keychain bank journey"]
}
```

The checked Core commit is on normally merged Server main. Its Rust production
sources are unchanged by the SDK-intake and hosted-bank follow-ups. No live bank
provider or production ledger readiness is claimed.
