# Terminal host ownership on re-enable

```json
{
  "id": "E-TERMINAL-005",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-TERM-001", "LD-TERM-002", "LD-TERM-003"],
  "versions": {
    "node": "24.23.0"
  },
  "files": [
    "spec/src/current/terminal.md",
    "spec/src/current/desktop.md",
    "spec/src/current/files.md",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md",
    "src/components/terminal/terminal-plugin.ts",
    "spec/src/history/E-TERMINAL-005.md"
  ],
  "contractReview": "A plugin instance can be re-enabled. Its session client must resolve the current load’s native host and settle admitted file operations before creating a shell.",
  "acceptanceReview": "Release intent and lifecycle have separate verification boundaries. Re-enabling must create a working native transport and a restored terminal must wait for Start.",
  "runs": [],
  "remaining": ["Cold lifecycle and host dependency acceptance."]
}
```
