# Released Repository status and settings in Desktop

```json
{
  "id": "E-REPO-063",
  "date": "2026-12-05",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-REPO-005", "LD-GOV-006"],
  "versions": {
    "baseline": "History 0.5.1 and Design Core 0.13.5",
    "candidate": "History 0.5.2 and Design Core 0.13.9 from npm",
    "appProfile": "0.3.3",
    "localPrivatePrerequisite": "AI 0.2.0, source 9a98293c26524c9320acdd9767e34e8ffdd7170c, archive SHA-256 88265a2a818f8411e6d61c91289f1901405cfa3ee7a08adf04a096ccf91a58a2"
  },
  "files": [
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "spec/src/current/governance.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/history/E-REPO-063.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification-notes.md"
  ],
  "contractReview": "App Profile registers the public Repository plugin. The Desktop adapter continues to supply Tauri repository commands, working-copy status and remotes.",
  "acceptanceReview": "The cold Desktop remotes story assembles the production plugin and renderer shell with a fixture transport. The desktop runtime and application distribution have separate gates.",
  "runs": [
    {
      "name": "Native Repository story before intake",
      "command": "node .local/repository-release-smoke.mjs baseline",
      "result": "fail",
      "failures": 3,
      "detail": "The status item was centered, and description-only search returned neither Remotes and credentials nor the nested Remote URL field."
    },
    {
      "name": "Desktop remotes with the released Design Core patch",
      "command": "node .local/repository-release-smoke.mjs core-only",
      "result": "pass",
      "failures": 0,
      "detail": "With History 0.5.1, opening the Remotes title search result verified the highlight extends 8 px above and below and 16 px on each side."
    },
    {
      "name": "Cold Desktop Repository composition with both published packages",
      "command": "node .local/repository-release-smoke.mjs candidate",
      "result": "pass",
      "failures": 0,
      "detail": "Confirmed left-side status, description-only search for Remotes and credentials, the exact Original repository Remote URL search hit, and an 8 px vertical and 16 px horizontal highlight extension."
    },
    {
      "name": "Native renderer remotes adapter",
      "command": "node --import tsx --test tests/renderer/repository-remotes-composition.test.mjs tests/renderer/repository-remotes-port.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "All 14 tests passed before and after the dependency intake."
    },
    {
      "name": "Desktop renderer types",
      "command": "pnpm exec svelte-check --tsconfig tsconfig.json --fail-on-warnings",
      "result": "pass",
      "failures": 0,
      "detail": "Zero errors and warnings."
    }
  ],
  "remaining": [
    "Run hosted validation on the intake revision and qualify any Desktop distribution separately."
  ]
}
```
