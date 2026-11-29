# Calendar Preview requirement compaction

```json
{
  "id": "E-RELEASE-032",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-001", "LD-REL-001", "LD-REL-005"],
  "files": [
    "spec/src/current/desktop.md",
    "spec/src/current/distribution.md",
    "spec/src/history/E-RELEASE-032.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md"
  ],
  "contractReview": "The calendar Preview, independently monotonic Apple bundle identity, authoritative-CI release gate, Preview-only tap and generated release catalog remain mandatory. The owning requirements and verification links are compacted without weakening those behaviors.",
  "acceptanceReview": "Hosted governance exposed five specification-size or requirement-shape violations after the calendar release change. The repaired current chapters are below 32768 bytes, LD-REL-001 and LD-REL-005 satisfy their governed sentence and word limits, and the original E-RELEASE-031 receipt remains immutable.",
  "runs": [
    {
      "name": "Hosted specification governance before compaction",
      "command": "gh run view 46274415616 --repo lapismd/lapis-desktop --job 141382630041 --log-failed",
      "result": "fail",
      "failures": 5
    },
    {
      "name": "Evidence validation before follow-up receipt",
      "command": "pnpm check:evidence",
      "result": "fail",
      "failures": 4,
      "reason": "The attempt correctly rejected an edit to committed E-RELEASE-031 and three current files without fresh evidence coverage."
    },
    {
      "name": "Specification validation before final word compaction",
      "command": "pnpm exec spec-validator validate",
      "result": "fail",
      "failures": 2,
      "reason": "LD-REL-001 retained 85 prose words and the follow-up receipt was prematurely marked pass while hosted qualification remained pending."
    },
    {
      "name": "Specification validation after compaction",
      "command": "pnpm exec spec-validator validate",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Evidence validation with follow-up receipt",
      "command": "pnpm check:evidence",
      "result": "pass",
      "failures": 0,
      "records": 551
    }
  ],
  "versions": {
    "desktopBytes": 32758,
    "verificationBytes": 32689,
    "specValidator": "0.2.1"
  },
  "remaining": ["Hosted pull-request qualification and merge"]
}
```
