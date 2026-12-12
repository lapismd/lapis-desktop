# Terminal 0.10.1 registry adoption

```json
{
  "id": "E-TERMINAL-010",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": ["LD-TERM-003", "LD-GOV-004"],
  "versions": {
    "terminal": "0.10.1",
    "terminalReleaseCommit": "527c0ecc3ee2d6fe76fdce5fc4a9dbfd19e4f42b"
  },
  "files": [
    "package.json",
    "pnpm-lock.yaml",
    ".github/dependency-automation/artifact-projection.json",
    "spec/src/current/terminal.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-TERMINAL-010.md"
  ],
  "contractReview": "Desktop consumes the shared 0.10.1 shortcut editor and pane headers. The editor previews successive key combinations and the plugin command registry receives the saved binding.",
  "acceptanceReview": "The registry tarball matched the expected SHA-512. The runtime manifest reported 0.10.1 and the tarball contained the Ghostty WASM and Rex skill. The release job verified its provenance. Desktop\u2019s isolated frozen install resolved that package and verified both private AI archive routes.",
  "runs": [
    {
      "name": "Published source and package identity",
      "command": "npm pack @lapis-notes/lapis-plugin-terminal@0.10.1 and verify SHA-512 and manifest.json",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Frozen install and archive resolution",
      "command": "pnpm install --frozen-lockfile with the verified private AI archive projection",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Desktop Terminal and Rex adapters",
      "command": "node --import tsx --test tests/renderer/*terminal*.test.mjs tests/renderer/*rex*.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "13 tests passed."
    }
  ],
  "remaining": []
}
```
