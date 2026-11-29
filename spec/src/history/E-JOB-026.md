# Retain every parent during evidence validation

```json
{
  "id": "E-JOB-026",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-003", "LD-GOV-004"],
  "files": [
    "scripts/evidence.mjs",
    "tests/governance/evidence-history.test.mjs",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md"
  ],
  "versions": {
    "desktop": "202611.29.0-rc.1",
    "api": "0.6.20",
    "workspace": "0.4.12",
    "runtimeQualifiedSource": "5282ee9800b4b32006c574fbeacfc5146f8d63d2",
    "main": "db595e037fdbd1b07acd56fd383952169c115f1f"
  },
  "contractReview": "Every validation mode must retain actual merge-parent provenance and resolve immutable records against that combined known ancestry. Read-only validation uses its actual current tree parents rather than an externally selected audit head. Explicit base coverage and revision immutability remain unchanged. No invented, missing or later-only source path is admitted. Preserve all existing receipts and all verification links.",
  "acceptanceReview": "Source528 native Linux12 and specification pass, but full governance is979 pass/1 fail: read-only evidence validation drops source-parent context. Its exact test reproduces0 pass/1 fail on Omarchy with actual protected-main base. Add a real JJ merge/deletion fixture proving retained provenance and rejection of an invented file, then rerun the exact target, evidence family and full source/hosted lanes. Native runtime inputs remain unchanged; no native or OS acceptance replay is needed for this governance repair.",
  "runs": [
    {
      "name": "Integrated runtime acceptance passes before governance inconsistency",
      "command": "worker12e6548e source5282ee98; focused40 and actual12 Linux cases pass; spec:check and quality checks pass; full governance later fails1/980",
      "result": "pass",
      "passed": 52,
      "failures": 0
    },
    {
      "name": "Complete governance exposes the dropped source-parent context",
      "command": "worker12e6548e source528; tests/governance/contracts.test.mjs evidence recognizes requirement IDs from current and planned contracts; .local/sdk20-main-first-source-output.log",
      "result": "fail",
      "passed": 979,
      "failures": 1
    },
    {
      "name": "Exact read-only evidence test reproduces the original failure",
      "command": "worker9ac1ca25 source528; node --test --test-name-pattern \"^evidence recognizes requirement IDs from current and planned contracts$\" tests/governance/contracts.test.mjs; LAPIS_DESKTOP_BASE=db595e03 full SHA and HEAD=source; .local/evidence-context-before-exact-output.log",
      "result": "fail",
      "passed": 0,
      "failures": 1
    },
    {
      "name": "Repair qualification",
      "command": "Same exact target, complete evidence fixture family, spec:check check test build and hosted CI on repaired source",
      "result": "pending",
      "failures": 0
    }
  ],
  "remaining": [
    "Exact target and evidence fixture family; full source and required hosted checks; protected-main merge after independent PR75"
  ]
}
```
