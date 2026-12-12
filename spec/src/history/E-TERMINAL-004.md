# Desktop shared Terminal release intent

```json
{
  "id": "E-TERMINAL-004",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": ["LD-GOV-004"],
  "versions": {
    "node": "24.23.0"
  },
  "files": [
    ".changeset/desktop-shared-terminal.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-TERMINAL-004.md"
  ],
  "contractReview": "The shared Terminal integration changes the Desktop product and requires a package release note.",
  "acceptanceReview": "The release-intent gate accepts the new Changeset on the integration branch.",
  "runs": [
    {
      "name": "Hosted release intent before Changeset",
      "command": "node scripts/release/check-intent.mjs",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Local release intent after Changeset",
      "command": "node scripts/release/check-intent.mjs",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": []
}
```
