# Resolve parent-selector navigation against current main

```json
{
  "id": "E-JOB-025",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-004", "LD-CAT-003"],
  "files": ["spec/src/navigation/history-01.md", "spec/src/verification.md"],
  "versions": {
    "desktop": "202611.29.0-rc.1",
    "api": "0.6.19",
    "workspace": "0.4.12",
    "qualifiedHead": "eec4e83a3f043a7b2d805055496b3284b4dafa83",
    "main": "db595e037fdbd1b07acd56fd383952169c115f1f"
  },
  "contractReview": "Keep the exact parent-selector story repair while integrating already-merged current preview main. Resolve the navigation append conflict by retaining both histories, with all existing receipts immutable. API20 remains a separate follow-up in PR76. No new production or shared Storybook helper changes.",
  "acceptanceReview": "PR75 completed every selected hosted check and all local source/static/catalog gates, then GitHub reported DIRTY because main advanced during CI. A green conflicted branch cannot merge normally. Resolve only this integration and requalify the new head; do not hold it for SDK adoption or repair unrelated work.",
  "runs": [
    {
      "name": "Original checked repair head fully qualifies",
      "command": "CI46284080938 all required checks success; Omarchy source worker8638b03c spec:check check test build:980 governance,749 TS,301 Rust,2 existing ignored; four complete local catalog shards2180 cases and static build; exact parent4 and affected family116 passed",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "GitHub detects the main-navigation merge conflict",
      "command": "PR75 allcheckscompletedgreen, mergeStateStatus DIRTY; current main versionPR74 advanced todb595e03",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Resolved-head source and catalog qualification",
      "command": "Fresh Omarchy focused family and applicable source checks; exact-head hosted CI on current main",
      "result": "pending",
      "failures": 0
    }
  ],
  "remaining": [
    "Resolved-head qualification and normal protected-main merge; SDK adoption is independent"
  ]
}
```
