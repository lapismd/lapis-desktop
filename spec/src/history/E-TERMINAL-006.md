# Shared Terminal chapter limits

```json
{
  "id": "E-TERMINAL-006",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": ["LD-GOV-004"],
  "versions": {
    "node": "24.23.0"
  },
  "files": [
    "spec/src/current/desktop.md",
    "spec/src/current/files.md",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-TERMINAL-006.md"
  ],
  "contractReview": "The overview links to the shared Terminal contract. The chapter edits preserve the existing requirements.",
  "acceptanceReview": "Each edited chapter fits within the canonical chapter limits.",
  "runs": [
    {
      "command": "wc -lc spec/src/current/{desktop,files,governance}.md",
      "name": "Chapter line and byte counts",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": []
}
```
