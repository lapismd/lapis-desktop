# Calendar Preview version and tap retirement handoff

```json
{
  "id": "E-RELEASE-031",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-REL-001", "LD-REL-004", "LD-REL-005"],
  "files": [
    ".changeset/calendar-preview-versions.md",
    ".github/ci-docs/package.json",
    ".github/ci-docs/pnpm-lock.yaml",
    ".github/dependency-automation/artifact-projection.json",
    ".github/workflows/release-cli-tap.yml",
    ".github/workflows/release-desktop.yml",
    "scripts/release/auto.mjs",
    "scripts/release/build.mjs",
    "scripts/release/contract.mjs",
    "scripts/release/gate.mjs",
    "scripts/release/verify-installed.mjs",
    "scripts/release/version-evidence.mjs",
    "scripts/release/version.mjs",
    "spec/src/backlog/distribution.md",
    "spec/src/current/desktop.md",
    "spec/src/current/distribution.md",
    "spec/src/history/E-RELEASE-031.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md",
    "tests/governance/release-auto.test.mjs",
    "tests/governance/release-gates.test.mjs",
    "tests/governance/release-linux.test.mjs",
    "tests/governance/release-publication.test.mjs",
    "tests/governance/release-version-evidence.test.mjs",
    "tests/governance/release-version-pr.test.mjs",
    "tests/governance/release-version.test.mjs"
  ],
  "contractReview": "Preview public versions use the version PR UTC date as YYYYMM.D.0-rc.N, starting rc.1 on a new date and incrementing N on the same date. The Apple bundle version remains a separate monotonic numeric identity. Version evidence preserves the qualified Published preview statement and owns exactly one separate pending Preview intent statement. The active Homebrew tap contains only Preview Desktop and CLI, with a generated release table.",
  "acceptanceReview": "The source-owned version, evidence, release contract, publication and Linux package regressions pass after reproducing the hosted missing-intent failure. Evidence validation passes all 550 records. The full local check first exposed and repaired a stale generated projection, then could not start after the shared remote Docker host ran out of space while receiving a prerequisite archive; no other workspace's containers or caches were removed. Tap PR 19 passed all four required checks and merged at 4939879e; Desktop release workflows pin that reviewed source. Hosted pull-request checks, the first reviewed calendar version PR, exact-source CI, candidate publication and public tap update remain separate gates.",
  "runs": [
    {
      "name": "Original hosted version evidence failure",
      "command": "gh run view 45907044724 --repo lapismd/lapis-desktop --log-failed",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Pre-change version evidence coverage",
      "command": "node --test tests/governance/release-version-evidence.test.mjs",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Focused release version, evidence, gate, publication and package regressions",
      "command": "node --test tests/governance/release-version.test.mjs tests/governance/release-version-evidence.test.mjs tests/governance/release-version-pr.test.mjs tests/governance/release-gates.test.mjs tests/governance/release-auto.test.mjs tests/governance/release-publication.test.mjs tests/governance/release-linux.test.mjs",
      "result": "pass",
      "failures": 0,
      "tests": 31
    },
    {
      "name": "Evidence schema and cross-reference validation",
      "command": "pnpm check:evidence",
      "result": "pass",
      "failures": 0,
      "records": 550
    },
    {
      "name": "Foundation check before generated projection refresh",
      "command": "pnpm check",
      "result": "fail",
      "failures": 1,
      "reason": "The dependency artifact projection retained the previous immutable shape hash; after rebasing onto current main it was refreshed to ae1c1990ba62caa0c3b57b7a43119011b393a9d4a778da99f19e3d39ef125c9c."
    },
    {
      "name": "Foundation check after generated projection refresh",
      "command": "pnpm check",
      "result": "fail",
      "failures": 1,
      "reason": "The shared remote Docker host had about 2.4 GiB free and ran out of space while receiving lapis-plugins.tar, before repository checks started. Only this task's four stopped containers were removed."
    },
    {
      "name": "Specification validator wiring and QMD semantic discovery",
      "command": ".github/ci-docs/node_modules/.bin/spec-validator doctor --json && .github/ci-docs/node_modules/.bin/spec-validator search --semantic \"calendar preview release version\"",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Changed release workflow lint",
      "command": "actionlint .github/workflows/release-cli-tap.yml .github/workflows/release-desktop.yml",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Retired Deno tap and generated release catalog",
      "command": "gh pr checks 19 --repo lapismd/homebrew-tap",
      "result": "pass",
      "failures": 0
    }
  ],
  "versions": {
    "currentDesktop": "2026.31.6-rc.5",
    "nextCalendar": "202611.29.0-rc.1",
    "nextMacOSBundle": "2026.31.7",
    "tap": "4939879eef82a33e6feda6a0255c162898cdf3a8",
    "specValidator": "0.2.1"
  },
  "remaining": [
    "Hosted pull-request qualification and merge",
    "Reviewed calendar version PR and exact-source CI",
    "Candidate publication and generated public tap update"
  ]
}
```
