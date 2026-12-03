# Native bank permission and specification repair

```json
{
  "id": "E-BANK-003",
  "date": "2026-12-03",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-JOB-009", "LD-GOV-004", "LD-GOV-006"],
  "files": [
    "scripts/source-audit.mjs",
    "tests/governance/source-audit.test.mjs",
    "spec/src/current/files.md",
    "spec/src/verification/background-jobs.md",
    "spec/src/navigation/history-01.md",
    "spec/src/current/governance.md"
  ],
  "contractReview": "The exact local main-window permission inventory includes the two documented native service commands. Missing commands, broad grants, remote URLs and other windows remain rejected. No runtime admission check or validation threshold changes. File lifecycle prose retains the same drain, generation and transition guarantees.",
  "acceptanceReview": "The repaired full source attempt stopped with four specification diagnostics: page length, fresh evidence coverage, unsupported status and stale permission inventory. This receipt retains that failure and covers the minimal corrections. Native case previously passed; required full source/native/catalog qualification remains pending.",
  "runs": [
    {
      "name": "Full check on 3bab2c32",
      "command": "Omarchy check",
      "result": "fail",
      "failures": 4
    },
    {
      "name": "Exact source permission audit",
      "command": "node --test tests/governance/source-audit.test.mjs (Omarchy)",
      "result": "pass",
      "passed": 13,
      "failures": 0
    },
    {
      "name": "Evidence schema gate refuses missing versions in uncommitted receipt",
      "command": "Omarchy spec:check",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Specification chapter coverage refuses omitted governance update",
      "command": "Omarchy spec:check",
      "result": "fail",
      "failures": 1
    }
  ],
  "remaining": [
    "Run exact permission regression and specification validation, then full required lanes and final-head CI."
  ],
  "versions": {
    "core": "6a11bc3f1903352e2f88ae90cfc662424ff7768f",
    "node": "26.13.1",
    "pnpm": "10.34.5"
  }
}
```
