# Released Terminal workspace

```json
{
  "id": "E-TERMINAL-007",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-TERM-001", "LD-TERM-003", "LD-GOV-004"],
  "versions": {
    "terminal": "0.10.0",
    "node": "24"
  },
  "files": [
    ".changeset/desktop-shared-terminal.md",
    ".github/dependency-automation/artifact-projection.json",
    "package.json",
    "pnpm-lock.yaml",
    "src/lib/terminal/NOTICE.md",
    "spec/src/current/terminal.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-TERMINAL-007.md"
  ],
  "contractReview": "Desktop loads the registry Terminal workspace on its existing API and Design Core versions. Its palette records a shortcut in place and waits for confirmation.",
  "acceptanceReview": "The downloaded tarball contains the matching runtime manifest, Ghostty WASM and Rex skill. The isolated frozen install verified both routes to the private AI archive and installed Terminal from npm.",
  "runs": [
    {
      "command": "pnpm exec prettier --check .changeset/desktop-shared-terminal.md src/lib/terminal/NOTICE.md",
      "name": "Quality formatting before correction",
      "result": "fail",
      "failures": 2
    },
    {
      "command": "pnpm exec prettier --check .changeset/desktop-shared-terminal.md src/lib/terminal/NOTICE.md",
      "name": "Quality formatting after correction",
      "result": "pass",
      "failures": 0
    },
    {
      "command": "node --import tsx --test tests/renderer/*terminal*.test.mjs tests/renderer/*rex*.test.mjs",
      "name": "All 13 Terminal and Rex adapter tests",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": [
    "The native Rex transport and Tasks operation adapter must share one app-core revision before native lifecycle acceptance."
  ]
}
```
