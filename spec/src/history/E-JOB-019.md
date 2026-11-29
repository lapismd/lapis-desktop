# Adopt published metadata-domain filtering

```json
{
  "id": "E-JOB-019",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-006", "LD-JOB-001", "LD-JOB-005", "LD-JOB-006"],
  "files": [
    "package.json",
    "pnpm-lock.yaml",
    ".github/dependency-automation/artifact-projection.json",
    "spec/src/current/background.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/current/governance.md",
    "spec/src/verification.md",
    "spec/src/navigation/history-01.md",
    ".changeset/metadata-domain-intake.md"
  ],
  "versions": {
    "api": "0.6.20",
    "workspace": "0.4.12",
    "core": "f438962a20f81a85c610367049489eec103b5876",
    "privateAiArchiveSha256": "071f885c9c0b4efe0722bd3771a632583a7416d62a59f17d2c9f3d9ac9ea3630"
  },
  "contractReview": "Consume published API domain filtering through the registry. Renew the seeded portable-lock descriptor using its unchanged owning algorithm. Preserve all other ranges, private AI custody/prerequisite and native source pins.",
  "acceptanceReview": "API0.6.19 native Linux, macOS notifications and Keychain proof remains historical. This API0.6.20 intake requires full source checks, actual Linux native metadata/Search/Graph and background-job cases, and affected catalog/hosted checks. macOS OS qualification is not replayed.",
  "runs": [
    {
      "name": "Public registry lock refresh",
      "command": "pnpm install --lockfile-only --ignore-scripts --ignore-pnpmfile; private AI excluded only during existing public seed resolution and exact manifest restored; .local/sdk20-public-lock-refresh.log",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Direct full lock refresh cannot resolve private AI",
      "command": "pnpm install --lockfile-only --ignore-scripts --ignore-pnpmfile; registry AI404; .local/sdk20-registry-lock-refresh.log",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Source, native Linux and hosted acceptance",
      "command": "Omarchy spec:check check test build; test:plugin-jobs:native; complete affected catalog and CI",
      "result": "pending",
      "failures": 0
    }
  ],
  "remaining": [
    "Full source, native Linux, catalog and exact-head hosted qualification"
  ]
}
```
