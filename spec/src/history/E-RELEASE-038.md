# Separate tap release readers and writers

```json
{
  "id": "E-RELEASE-038",
  "date": "2026-12-11",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-REL-005"],
  "files": [
    ".github/workflows/release-cli-tap.yml",
    ".github/workflows/release-desktop.yml",
    "tests/governance/release-tap-reader-auth.test.mjs",
    "spec/src/current/distribution.md",
    "spec/src/current/governance.md",
    "spec/src/verification.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-RELEASE-038.md"
  ],
  "contractReview": "All three tap PR callers separate upstream read-only workflow credentials from the Homebrew-only App writer and pin the same verified tap source. Public release identity, archive hashes, source qualification and native tap gates remain mandatory.",
  "acceptanceReview": "Run 48869598933 failed upstream reverification with HTTP403 after initial authenticated verification. Tap PR27 repairs the command boundary with29 passing tests. The exact caller regression fails before and passes after. Full hosted CI and a main workflow rerun remain required; tool-only local dependencies do not qualify the private application graph.",
  "runs": [
    {
      "name": "Caller reader boundary before repair",
      "command": "node --test tests/governance/release-tap-reader-auth.test.mjs",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Caller reader boundary after repair",
      "command": "node --test tests/governance/release-tap-reader-auth.test.mjs",
      "result": "pass",
      "failures": 0
    }
  ],
  "versions": {
    "node": "24.15.0",
    "tapSource": "3a9aa3f6345d4031a76f6c02fa11fbc120a6cad6"
  },
  "remaining": [
    "Final-source hosted checks and protected merge",
    "Main CLI tap workflow rerun after verified source adoption"
  ]
}
```
