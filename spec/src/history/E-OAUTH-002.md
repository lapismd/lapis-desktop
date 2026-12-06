# Governance ranges follow the OAuth api bump

Two governance tests pin the released Notes cohort ranges; they follow the
`@lapis-notes/api` 0.9 bump.

```json
{
  "id": "E-OAUTH-002",
  "tasks": [],
  "requirements": ["LD-PLUG-005"],
  "revision": "enclosing-change",
  "versions": {
    "node": "24.10.0",
    "pnpm": "10.34.5",
    "api": "0.9.0",
    "platform": "macOS ARM64"
  },
  "contractReview": "Only the expected dependency ranges and the lockfile peer-context pattern change; no assertion is weakened and the one-context rule is unchanged.",
  "acceptanceReview": "Both governance test files pass against the bumped manifest and lockfile; the hosted Governance and Unit lanes are the final proof.",
  "files": [
    "spec/src/history/E-OAUTH-002.md",
    "spec/src/navigation/history-01.md",
    "tests/governance/ci-prerequisites.test.mjs",
    "tests/governance/profile-registry.test.mjs"
  ],
  "result": "pass",
  "remaining": [],
  "runs": [
    {
      "name": "governance-ranges",
      "command": "node --import tsx --test tests/governance/ci-prerequisites.test.mjs tests/governance/profile-registry.test.mjs",
      "result": "pass",
      "failures": 0,
      "passed": 10
    }
  ]
}
```

The expected ranges are now api ^0.9.0, ui ^0.2.9, app-profile ^0.3.7,
file-explorer ^0.2.11, language-service ^0.1.9 and workspace ^0.4.16.
