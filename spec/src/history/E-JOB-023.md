# Integrate current preview main into API adoption

```json
{
  "id": "E-JOB-023",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-006", "LD-GOV-004", "LD-JOB-005"],
  "files": [
    ".changeset/background-job-notification-acceptance.md",
    ".changeset/job-native-credential-custody.md",
    ".changeset/metadata-domain-intake.md",
    ".github/ci-docs/package.json",
    ".github/ci-docs/pnpm-lock.yaml",
    ".github/dependency-automation/artifact-projection.json",
    ".github/workflows/release-cli-tap.yml",
    ".github/workflows/release-desktop.yml",
    "CHANGELOG.md",
    "catalog/plugins/repository/Operations.stories.ts",
    "package.json",
    "pnpm-lock.yaml",
    "scripts/release/auto.mjs",
    "scripts/release/build.mjs",
    "scripts/release/contract.mjs",
    "scripts/release/gate.mjs",
    "scripts/release/verify-installed.mjs",
    "scripts/release/version-evidence.mjs",
    "scripts/release/version.mjs",
    "spec/src/backlog/distribution.md",
    "spec/src/current/background.md",
    "spec/src/current/desktop.md",
    "spec/src/current/distribution.md",
    "spec/src/current/governance.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/current/plugins.md",
    "spec/src/current/repository-review.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md",
    "src-tauri/Cargo.lock",
    "src-tauri/Cargo.toml",
    "src-tauri/tauri.conf.json",
    "src-tauri/tauri.preview.conf.json",
    "tests/governance/ci-prerequisites.test.mjs",
    "tests/governance/profile-registry.test.mjs",
    "tests/governance/release-auto.test.mjs",
    "tests/governance/release-gates.test.mjs",
    "tests/governance/release-linux.test.mjs",
    "tests/governance/release-publication.test.mjs",
    "tests/governance/release-version-evidence.test.mjs",
    "tests/governance/release-version-pr.test.mjs",
    "tests/governance/release-version.test.mjs"
  ],
  "versions": {
    "desktop": "202611.29.0-rc.1",
    "api": "0.6.20",
    "workspace": "0.4.12",
    "main": "db595e037fdbd1b07acd56fd383952169c115f1f",
    "priorSdk": "313fe2c9de9a1b8b65c71ba09b71cb412e6abfe0",
    "core": "f438962a20f81a85c610367049489eec103b5876"
  },
  "contractReview": "Integrate already-merged Calendar preview/release policy and current application version into the API intake. Keep released API20/Workspace4.12, private AI-only archive custody and exact Core pin. Resolve navigation by preserving both histories and regenerate projection identity using the byte-identical owned algorithm on actual merged inputs. Main release receipts remain immutable and authoritative for their own policy.",
  "acceptanceReview": "Do not delay independently ready PR75. Retarget the SDK follow-up to protected main and keep it dependent on PR75; do not enable auto-merge into the unprotected feature branch. New exact-head source, actual Linux native and hosted qualification remain required; no macOS OS acceptance replay.",
  "runs": [
    {
      "name": "Prior SDK source cohort and actual Linux acceptance",
      "command": "source313fe2c9; worker765bff7e; four focused governance files then actual native Linux12 cases; full source checks still running separately",
      "result": "pass",
      "passed": 52,
      "failures": 0
    },
    {
      "name": "Merged input projection generated with unchanged owning algorithm",
      "command": "byte-equal scripts/dependency-automation/artifact-projection.mjs copied to ignored Server.local for actual yaml tooling; computeArtifactProjectionShape on actual merged manifest,lock,CI docs and inventory; .local/sdk20-main-shape-generation.json",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Integrated-head full consumer qualification",
      "command": "Omarchy focused guards, actual12 native Linux cases, spec:check check test build; exact-head hosted CI",
      "result": "pending",
      "failures": 0
    }
  ],
  "remaining": [
    "New integrated-head source/native and hosted acceptance; normal protected-main merge after PR75"
  ]
}
```
