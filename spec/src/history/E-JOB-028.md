# Close delivered background-service runtime qualification

```json
{
  "id": "E-JOB-028",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": [
    "LD-GOV-003",
    "LD-GOV-006",
    "LD-CAT-003",
    "LD-JOB-001",
    "LD-JOB-002",
    "LD-JOB-003",
    "LD-JOB-004",
    "LD-JOB-005",
    "LD-JOB-006",
    "LD-JOB-007",
    "LD-JOB-008"
  ],
  "files": [
    "spec/src/current/background.md",
    "spec/src/backlog.md",
    "spec/src/verification/background-jobs.md",
    "spec/src/verification.md",
    "spec/src/navigation/history-01.md"
  ],
  "versions": {
    "desktop": "202611.29.0-rc.1",
    "api": "0.6.20",
    "workspace": "0.4.12",
    "checkedHead": "ba7f0422ab7c973d0c8e2b1dd73ba248a519f045",
    "merge": "ee45b0387f2a06fd16c1993c3b750bc29eacf9ed",
    "gitTree": "c297e3c55f1ca2868a6cdd744296cfd7896d9dc5",
    "runtimeNativeSource": "5282ee9800b4b32006c574fbeacfc5146f8d63d2",
    "core": "f438962a20f81a85c610367049489eec103b5876"
  },
  "contractReview": "The released API20/Workspace4.12 runtime, Core authority, private AI-only prerequisite and platform custody boundaries are unchanged. Current runtime source, dependencies, native fixture and catalog inputs match the actual Linux-qualified528 source; later changes repair evidence provenance only. The checked and normally merged Git trees match. Earlier failed and then-pending receipts remain immutable.",
  "acceptanceReview": "All requested runtime gates are complete in delivered PR76, including its already qualified parent story repair1a74. Source75 later advances only with E-JOB027 and navigation to obtain separately required named native contexts; that independent qualification-only follow-up remains outside this runtime receipt. Existing actual macOS E-JOB010/017 qualification is retained without claiming new OS or distribution parity. Beancount production provider/ledger integration and execution after explicit Quit remain separate scope.",
  "runs": [
    {
      "name": "Actual current-runtime Linux acceptance",
      "command": "Omarchy worker12e6548e source5282ee98; node scripts/plugin-jobs-native-tests.mjs; real GTK/WebKit/X11 metadata/Search/Graph, Tasks, close/Quit, detach/cold recovery and scoped network cases",
      "result": "pass",
      "passed": 12,
      "failures": 0
    },
    {
      "name": "Final checked source lanes",
      "command": "Omarchy worker7a830498 sourceba7f0422; spec:check check test build;981 governance,749 TypeScript,301 Rust and2 previously ignored",
      "result": "pass",
      "passed": 2031,
      "failures": 0
    },
    {
      "name": "Exact evidence regression and full affected fixture family",
      "command": "Original source528 exactcontracts target fails1; repairedba7 workerfa3e6e81 exacttarget1pass and full23case evidence/contracts family; knownparent deletion accepted, invented/later-only paths and immutable rewrites still refused",
      "result": "pass",
      "passed": 24,
      "failures": 0
    },
    {
      "name": "Final hosted exact-head gates and full catalog",
      "command": "CI46289872187 onba7; allrequiredgatesgreen including nativeLinuxx64/ARM64 builds,quality/unit/static/audits and4complete catalogshards; joblogs141432274126/127/159/142 retained .local/sdk20-hosted-catalog-shardN.log",
      "result": "pass",
      "passed": 2180,
      "failures": 0
    },
    {
      "name": "Registry adoption and checked-tree normal merge",
      "command": "PR76mergedee45b038; proposedandactualGitHubmerge tree equalscheckedba7 treec297e3c5; deliveredmanifest^0.6.20; no SDKoverlay or source/private-pin change",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Retained independent macOS OS evidence",
      "command": "Immutable E-JOB010 actual unattended permission refusal and foreground/cold Notification Center delivery; E-JOB017 actual parent-authenticated Keychain rotation/removal and noninteractive ACL refusal. No OS replay for this metadata/provenance change.",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": []
}
```
