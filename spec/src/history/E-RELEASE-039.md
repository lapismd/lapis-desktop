# Refresh a stale generated version receipt

```json
{
  "id": "E-RELEASE-039",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-REL-001"],
  "files": [
    "scripts/release/version-pr.mjs",
    "scripts/release/version-evidence.mjs",
    "scripts/release/version-intent-record.mjs",
    "scripts/release/version-branch-receipt.mjs",
    "tests/governance/release-version-pr.test.mjs",
    "tests/governance/fixtures/version-intent-receipt.json",
    "spec/src/current/distribution.md",
    "spec/src/current/governance.md",
    "spec/src/verification.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-RELEASE-039.md"
  ],
  "contractReview": "A previous generated version PR can carry an added E-RELEASE-038 while newer main uses that identity for unrelated immutable evidence. The refresh accepts only one added receipt whose entire generated record matches the fixed schema and current generated file set. The new tree is based on exact main and does not write the old receipt. Unknown paths, modified history, altered prose/outcomes and moved main remain rejected.",
  "acceptanceReview": "Original main Version Desktop preview run48901920801 failed with Version branch contains unrelated edits. The focused collision test fails before the repair, while two existing cases pass. Four focused tests pass after repair. Local tooling uses the existing isolated release-tool dependencies via an ignored node_modules link; this does not qualify the application graph. Full exact-head CI and a later main version workflow remain required.",
  "runs": [
    {
      "name": "Collision before",
      "command": "node --test tests/governance/release-version-pr.test.mjs",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Collision and guards after",
      "command": "node --test tests/governance/release-version-pr.test.mjs",
      "result": "pass",
      "failures": 0
    }
  ],
  "versions": {
    "node": "24.15.0"
  },
  "remaining": [
    "Exact-head hosted CI",
    "Main version workflow and reviewed refreshed version PR"
  ]
}
```
