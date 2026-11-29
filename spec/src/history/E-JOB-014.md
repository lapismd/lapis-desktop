# E-JOB-014 — Authenticate the unattended credential parent

```json
{
  "id": "E-JOB-014",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-JOB-008", "LD-GOV-002", "LD-GOV-004", "LD-CI-001"],
  "files": [
    "src-tauri/src/credentials/mod.rs",
    "src-tauri/src/credentials/unattended.rs",
    "src-tauri/src/credentials/unattended_process.rs",
    "src-tauri/src/credentials/unattended_parent.rs",
    "tests/desktop/background-network.test.mjs",
    "spec/src/current/background.md",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md",
    "tests/desktop/credential-helper.mjs",
    "package.json",
    "pnpm-lock.yaml",
    ".github/dependency-automation/artifact-projection.json",
    "spec/src/current/local-dependencies.md",
    "tests/governance/ci-prerequisites.test.mjs",
    "tests/governance/profile-registry.test.mjs"
  ],
  "versions": {
    "priorSource": "d802805904c31d2d9c4d55686022a03d7e3e99f0",
    "priorBuildRun": "46235277604",
    "api": "0.6.19",
    "workspace": "0.4.12",
    "priorExecutable": "a6063441e9ed5c51794922add01279c9531f6b3912c31272e288c8ea1da910c2",
    "negativeReceiptSha256": "9b9b5039849594105dd5d937181b499cb4ccd314cc36ffe14f93ebf7cbde7e72",
    "priorApi": "0.6.18",
    "notesReleaseSource": "b57210c75ae5949e0cd75e480c6ad8940d38016d",
    "notesPublishRun": "46246373242",
    "notesPublishAttempt": "2",
    "apiIntegrity": "sha512-6a7dFrjKZukyYYYCn3L8C5zrGQZV0+b2Nz6IoUD5cUmOzHt/eB7aoZyhnxqfLkZ+cwVRfLr9JtNUSYnXLe5V5w=="
  },
  "contractReview": "The one-read process must not become an externally callable credential reader. Before querying Keychain, it validates its own active code and kernel-identified parent against one exact CodeDirectory hash and confirms parent continuity. Identifiers, filesystem paths and namespace strings alone grant no authority. Read-only signature inspection and private-pipe reads are bounded, drained and reaped; helper environments are cleared. No new dependency, unsafe code or persistent secret store is added.",
  "acceptanceReview": "Review of the d802 helper found that its CLI accepted a background namespace from any parent. The native regression now supplies both legacy and current requests from Node against an existing disposable credential, expecting a one-byte refusal and never printing returned secret bytes. Positive admitted-host, detached HTTP, cold rotation, removal and restricted ACL assertions remain unchanged. Bounded-process tests cover large pipe output, oversize refusal and timed-out child cleanup. The repaired actual macOS result remains pending. Actual macOS execution against the verified d802 CI artifact reproduces the new negative assertion: a foreign Node parent receives success tag 1 instead of refusal tag 3 for a real disposable credential. The test reports no credential bytes; owned cleanup removes the item. This is one failed case, zero passes, with no retries or skips. The original bundle/receipt and failed network receipt remain preserved. The wider Linux native family found Close refusing unresolved editing admission; the exact Search target reproduced it. Four subsequent diagnostic-only cold journeys passed and captured no refusal, so they do not qualify the regression. Temporary diagnostics are removed. A separate deterministic Notes API owner regression proves a pending admission can begin during recovery status and be rejected prematurely; causal attribution of the native failure remains unconfirmed until consumer acceptance. The published API 0.6.19 patch now supplies that owner fix and is selected through its ordinary registry range. Its fresh npm metadata and tarball integrity match the reviewed release artifact; clean protected publication verification passes on attempt2 after initial npm processing exhausted the unchanged readiness budget. Consumer qualification remains required. Only the pre-existing approved private AI archive is projected; no SDK archive qualifies this intake.",
  "runs": [
    {
      "name": "Source-size preflight required splitting the new native credential assertions from the existing 500-line bank fixture",
      "command": "Omarchy source aef32487, worker 457bfba1; focused credential/process tests passed before specification size refusal",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Actual prior macOS bundle exposes credential success to a foreign parent: negative regression reproduced",
      "command": "LAPIS_DESKTOP_NATIVE_LANE=1 node scripts/macos-native-lanes.mjs job-network; d802 CI46235277604 attempt1; foreign-parent-before-receipt.json",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Parent-bound helper source full native family exposed a leave-preflight refusal",
      "command": "Omarchy source 65f315d323b4299a515735edd98a2c46da0fe6e3; worker af74adb9-1969-44a6-aae0-c572b841d50f; test:plugin-jobs:native",
      "result": "fail",
      "passed": 11,
      "failures": 1
    },
    {
      "name": "Exact disabled-Search journey reproduces leave refusal",
      "command": "Omarchy source 8d472945ca85c275531ce08d46280fb724cd6b6b; worker f54af29e-8173-4f62-a00e-a10921e87555; metadata Search actions remain recoverable while Search is disabled",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Final parent-binding source portable validation passes with diagnostics removed",
      "command": "Omarchy source 0fbed11d; worker dc21f7b0-3569-4229-aabe-04008df78903; focused credential/process tests, check, test, build and strict normal/e2e Clippy",
      "result": "pass",
      "counts": {
        "governance": 980,
        "typescript": 749,
        "rust": 301,
        "existingRustIgnored": 2
      },
      "failures": 0
    },
    {
      "name": "Published API projection generation reaches the canonical 400-line guard",
      "command": "Omarchy source 4f1eae97d4a6c9c1c89a682635de2d2e19bb93ae; worker f2dd4731-a093-4988-a7a3-4b85f6c30d6a; spec:validate refused local-dependencies.md at402 lines; prose compacted without changing the cap or contract",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Released API 0.6.19 repairs the original disabled-Search Close boundary",
      "command": "Omarchy source 1cf47fd2aa33999fed1e94c18eeaf6d0371413ff; worker b9a004be-daec-4283-884a-26830e4a25b4; ten cold owner-lane selected journeys",
      "result": "pass",
      "passed": 10,
      "failures": 0
    },
    {
      "name": "Full source continuation stops at the still-oversized dependency chapter",
      "command": "Same b9a004be worker: spec:check rejects local-dependencies.md at401 lines after the ten native passes; background-specific paragraphs moved to background.md, with all contracts retained",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Split dependency chapters require formatting before full qualification",
      "command": "Omarchy source45917add, worker4743fa59: spec/check passed before format refusal for background.md and local-dependencies.md; both formatted with unchanged repository options",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Released API intake exposes two stale exact-version governance assertions",
      "command": "Omarchy source601edb65, worker6e1b3627: specification and check pass; root test978 passed/2 failed, both require ^0.6.18 instead of selected released ^0.6.19; exact version assertions updated without relaxing range or custody checks",
      "result": "fail",
      "passed": 978,
      "failures": 2
    },
    {
      "name": "Focused released cohort checks expose the remaining stale escaped lock-key expectation",
      "command": "Omarchy source5a985b28, worker469a498c; focused governance39 passed/1 failed: exact API0.6.18 lock-key regex updated to API0.6.19 while retaining single peer-context assertion",
      "result": "fail",
      "passed": 39,
      "failures": 1
    },
    {
      "name": "Focused cohort passes before evidence-format refusal",
      "command": "Omarchy sourcec44a3351, workerc9e37ee5; all40 focused governance checks and spec pass, check stops on JSON formatting in this mutable receipt; receipt formatted before next run",
      "result": "fail",
      "passed": 40,
      "failures": 1
    },
    {
      "name": "Released cohort passes portable source and all actual Linux native cases",
      "command": "Omarchy source52089d99668ff38fb6806bde88ff7c18766c6776; workerdeb9eef0-a63d-44b7-9109-3d62cd53b57b; focused40, spec/check/test/build and test:plugin-jobs:native pass; full catalog continuation remains running",
      "result": "pass",
      "counts": {
        "focusedGovernance": 40,
        "governance": 980,
        "typescript": 749,
        "rust": 301,
        "existingRustIgnored": 2,
        "actualLinuxNative": 12
      },
      "failures": 0
    }
  ],
  "remaining": [
    "Finish the running complete catalog interaction/accessibility and static build lanes",
    "Fresh repaired CI bundle: legitimate host succeeds and both foreign protocols refuse",
    "Final hosted checks and normal merge"
  ]
}
```
