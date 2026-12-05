# Patch glob in Desktop native test discovery

```json
{
  "id": "E-DEPENDENCIES-022",
  "date": "2026-12-05",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-GOV-003", "LD-GOV-006"],
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "config/dependency-audit.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "spec/src/backlog/distribution.md",
    "spec/src/current/governance.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/history/E-DEPENDENCIES-022.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md",
    "tests/governance/ci-audit.test.mjs",
    "tests/governance/projected-audit-admission.test.mjs"
  ],
  "versions": {
    "webdriverio": "9.32.0",
    "mocha": "10.8.2",
    "glob": "14.0.6",
    "pnpm": "10.34.5"
  },
  "contractReview": "Update only the two development test discovery paths. Retire the resolved glob exception and minimatch 9 paths. Keep the two existing, dated approvals for the exact WebdriverIO archive-discovery finding and require a clean production audit.",
  "acceptanceReview": "The WebdriverIO config parser and path service preserve the five Desktop spec paths. Mocha discovers and executes a nested spec from its normal CLI. The registry projection excludes the private AI archive, whose installed graph is covered by the hosted audit. Hosted CI and native application acceptance are pending.",
  "runs": [
    {
      "name": "Hosted audit before",
      "command": "GitHub Actions run 47466315299, Dependency audits",
      "result": "fail",
      "failures": 1,
      "detail": "GHSA-c6wh-w8c3-cv3g blocked the development graph."
    },
    {
      "name": "Frozen registry projection and audits",
      "command": "pnpm install --frozen-lockfile --ignore-scripts, pnpm audit --json, and pnpm audit --prod --json",
      "result": "pass",
      "failures": 0,
      "detail": "Zero production findings. Both development findings match the existing minimatch 10.2.6 approvals. The initial WebdriverIO config update left the advisory on Mocha 10.8.2, which now resolves the same patched glob."
    },
    {
      "name": "Native test discovery",
      "command": "ConfigParser and FileSystemPathService comparison on the Desktop WDIO inventory; mocha spec/**/*.spec.cjs",
      "result": "pass",
      "failures": 0,
      "detail": "Both glob versions discover the same five Desktop suites. The patched Mocha CLI discovers and runs one nested test."
    },
    {
      "name": "Audit and projection governance",
      "command": "node --test tests/governance/ci-audit.test.mjs tests/governance/projected-audit-admission.test.mjs tests/governance/artifact-projection.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "47 audit tests and 27 independent SDK projection tests pass."
    }
  ],
  "remaining": [
    "Qualify the full installed private-archive audit on the final hosted head",
    "Complete final-head hosted CI and native application acceptance"
  ]
}
```
