# Parent-selector qualification supplement

```json
{
  "id": "E-JOB-020",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "versions": { "api": "0.6.19", "workspace": "0.4.12" },
  "result": "pending",
  "requirements": ["LD-GOV-004", "LD-CAT-003"],
  "files": [
    "spec/src/history/E-JOB-018.md",
    "spec/src/verification.md",
    "spec/src/navigation/history-01.md"
  ],
  "contractReview": "Committed evidence remains immutable. Restore E-JOB-018 and append validation results here. The original parent-selector assertions, timeouts and production code remain unchanged.",
  "acceptanceReview": "Focused repair and complete affected-family tests pass. Full source and catalog gates remain pending.",
  "runs": [
    {
      "name": "Complete seven affected picker families",
      "command": "source5fa589f3612b08cb494daafc499ff724facec1a8; worker70c71ac6; seven story files in four cold display variants",
      "result": "pass",
      "passed": 116,
      "failures": 0
    },
    {
      "name": "Verification byte cap catches redundant prose",
      "command": "worker01c0a223; spec:check; verification.md32818 bytes exceeds unchanged32768 cap",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Immutable receipt guard catches amended evidence",
      "command": "source4e3b9d812827b1a456350a080902cda83c9fa40a; worker7355d02f; spec:check; restore E-JOB-018 and append this supplement",
      "result": "fail",
      "failures": 2
    }
  ],
  "remaining": ["Full source checks, complete local catalog and hosted CI"]
}
```
