# Repair the December release dependency audit

```json
{
  "id": "E-DEPENDENCIES-021",
  "date": "2026-12-02",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-GOV-003", "LD-GOV-006"],
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "config/dependency-audit.json",
    "pnpm-lock.yaml",
    "spec/src/backlog/distribution.md",
    "spec/src/current/governance.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md",
    "spec/src/history/E-DEPENDENCIES-021.md",
    "tests/governance/ci-audit.test.mjs",
    "tests/governance/projected-audit-admission.test.mjs"
  ],
  "versions": {
    "source": "6906de8770f1a82a6cc73940695bf55a42e03740",
    "failedReleaseRun": "46961990673",
    "artifactProjectionShapeSha256": "3d7ea32f5eb61184ea970fb820e931f0286e502db111eca11a974c6ae3ada3e6",
    "artifactProjectionDescriptorSha256": "3daf127e8998123eb2a882502eb7bb1b7f3abc232046d44f44556dd98191e4ab",
    "artifactProjectionReviewedSource": "c4b54f932cd4239d9a8f0b3e1fb327f28b63dfb2",
    "crossSpawnBefore": "7.0.6",
    "crossSpawnAfter": "7.1.2",
    "wsBefore": "8.22.0",
    "wsAfter": "8.23.1",
    "webdriverio": "9.32.0",
    "developmentExceptionExpiry": "2026-12-31"
  },
  "contractReview": "Keep full and production audits fail-closed. Resolve every patched production edge within its declared semver range. The user renewed GHSA-3g3m-2fjr-6pw4 and GHSA-g3hv-75wg-m249 and approved GHSA-c859-jr93-m5j4 through 2026-12-31 only for the exact moderate WebdriverIO development findings. Production occurrence, changed path/version/severity, incomplete reports, stale exceptions and expiry still block.",
  "acceptanceReview": "Both Linux release builds failed at the same private-archive audit boundary. The repaired lock clears the two production advisories with registry patches admitted by existing ranges. The narrowly approved development exceptions match only the current WebdriverIO findings and do not waive final-head source CI, a wholly new release run, platform installation or publication gates.",
  "runs": [
    {
      "name": "Original release archive audit",
      "command": "GitHub release run 46961990673, Linux x64 job 143752872610 and Linux ARM64 job 143752872614",
      "result": "fail",
      "failures": 2,
      "detail": "Both targets fail Install and record verified private archives. Production reports GHSA-ghv9-86vm-4v8m and GHSA-37g9-w4hg-h9qr; the full report also rejects expired glob/minimatch exceptions and GHSA-c859-jr93-m5j4."
    },
    {
      "name": "Exact production audit before",
      "command": "pnpm audit --prod",
      "result": "fail",
      "failures": 2,
      "detail": "cross-spawn7.0.6 is below patched7.1.0 and ws8.22.0 is below patched8.23.0."
    },
    {
      "name": "Exact production audit after",
      "command": "pnpm audit --prod",
      "result": "pass",
      "failures": 0,
      "detail": "The production graph has zero advisories after resolving cross-spawn7.1.2 and ws8.23.1."
    },
    {
      "name": "Exact full policy audit after production repair",
      "command": "node --input-type=module -e 'import {runAudit} from \"./scripts/ci-audit.mjs\"; process.exitCode=runAudit();'",
      "result": "fail",
      "failures": 3,
      "detail": "Only development paths remain: the expired glob/minimatch findings GHSA-3g3m-2fjr-6pw4 and GHSA-g3hv-75wg-m249, plus new minimatch GHSA-c859-jr93-m5j4 on the same WebdriverIO paths."
    },
    {
      "name": "Specification check before projection refresh",
      "command": "pnpm spec:check",
      "result": "fail",
      "failures": 1,
      "detail": "The private projection installed successfully, then rejected the changed lockfile with Desktop SDK projection: immutable source shape or descriptor mismatch."
    },
    {
      "name": "Direct projection refresh without installed dependencies",
      "command": "node scripts/release/refresh-context.mjs",
      "result": "fail",
      "failures": 1,
      "detail": "The source-only workspace correctly had no installed yaml package; no descriptor changed."
    },
    {
      "name": "Reviewed artifact projection refresh",
      "command": "refreshReleaseContext in an isolated yaml2.9.1 tool environment",
      "result": "pass",
      "failures": 0,
      "detail": "The repository refresh implementation produced shape 3d7ea32f5eb61184ea970fb820e931f0286e502db111eca11a974c6ae3ada3e6 and descriptor 3daf127e8998123eb2a882502eb7bb1b7f3abc232046d44f44556dd98191e4ab."
    },
    {
      "name": "Specification check without an explicit local base",
      "command": "pnpm spec:check from the committed JJ change",
      "result": "fail",
      "failures": 1,
      "detail": "The isolated worker set an exact head without a base and canonical dependency intake rejected the incomplete ancestry context before specification validation."
    },
    {
      "name": "Specification check before governance mapping repair",
      "command": "LAPIS_DESKTOP_BASE=6906de8770f1a82a6cc73940695bf55a42e03740 pnpm spec:check",
      "result": "fail",
      "failures": 1,
      "detail": "Validation and canonical dependency intake passed, then spec-first reported that the protected lock and descriptor change was missing its mapped governance chapter."
    },
    {
      "name": "Exact-base specification check after mapping repair",
      "command": "LAPIS_DESKTOP_BASE=6906de8770f1a82a6cc73940695bf55a42e03740 pnpm spec:check",
      "result": "pass",
      "failures": 0,
      "detail": "All five isolated lanes pass: validation, canonical dependency intake, Rust formatting, mdBook and spec-first."
    },
    {
      "name": "Immutable evidence validation",
      "command": "node scripts/evidence.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "All 577 evidence records pass."
    },
    {
      "name": "Exact renewed exception regression",
      "command": "node --test tests/governance/ci-audit.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "All six cases pass, including exact expiry, production prohibition and changed-path rejection for GHSA-c859-jr93-m5j4."
    },
    {
      "name": "Current registry audit gate after approval",
      "command": "node --input-type=module -e 'import {runAudit} from \"./scripts/ci-audit.mjs\"; process.exitCode=runAudit();'",
      "result": "pass",
      "failures": 0,
      "detail": "Production reports zero advisories; the full report contains only the three exact approved moderate WebdriverIO development findings."
    },
    {
      "name": "Broad check without an explicit local base",
      "command": "pnpm check from the committed JJ change",
      "result": "fail",
      "failures": 1,
      "detail": "The isolated worker set an exact head without a base and canonical dependency intake rejected the incomplete ancestry context before product checks."
    },
    {
      "name": "Exact-base broad check before formatting repair",
      "command": "LAPIS_DESKTOP_BASE=6906de8770f1a82a6cc73940695bf55a42e03740 pnpm check",
      "result": "fail",
      "failures": 2,
      "detail": "Canonical intake, Storybook parity, specification validation, Svelte diagnostics and both Rust compile lanes passed; Prettier then reported the two changed canonical chapters."
    },
    {
      "name": "Exact-base broad check after formatting repair",
      "command": "LAPIS_DESKTOP_BASE=6906de8770f1a82a6cc73940695bf55a42e03740 pnpm check",
      "result": "pass",
      "failures": 0,
      "detail": "Canonical intake, 118 Storybook families, seven specification validators over 640 chapters and 142 requirements, zero Svelte diagnostics, normal and e2e Rust checks, and repository formatting all pass."
    },
    {
      "name": "Final-head hosted projected audit regression before current-policy fixture repair",
      "command": "GitHub CI run 46973217343, Unit tests job 143796778686",
      "result": "fail",
      "failures": 1,
      "detail": "The projected-audit admission test still exercised the November report against the current policy, so the newly approved GHSA-c859-jr93-m5j4 exception appeared stale. All other completed hosted jobs were green."
    },
    {
      "name": "Exact projected audit regression before current-policy fixture repair",
      "command": "node --test tests/governance/projected-audit-admission.test.mjs",
      "result": "fail",
      "failures": 1,
      "detail": "Forty of 41 cases passed. The historical Picomatch assertion also received Remove or review stale audit exception: GHSA-c859-jr93-m5j4."
    },
    {
      "name": "Exact projected audit regression with the historical report changed",
      "command": "node --test tests/governance/projected-audit-admission.test.mjs",
      "result": "fail",
      "failures": 1,
      "detail": "Forty of 41 cases passed. Adding the December advisory to the immutable November report correctly caused its exact high-advisory admission control to reject the changed moderate count; the historical fixture was restored unchanged."
    },
    {
      "name": "Exact projected audit regression after separate current-policy fixture repair",
      "command": "node --test tests/governance/projected-audit-admission.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "All 41 cases pass. A separate current-policy report includes GHSA-c859-jr93-m5j4 only on the exact minimatch 9.0.9 and 10.2.6 WebdriverIO paths, while the frozen November high-advisory projection retains its original counts and fail-closed controls."
    },
    {
      "name": "Concurrent exact-base specification check",
      "command": "LAPIS_DESKTOP_BASE=6906de8770f1a82a6cc73940695bf55a42e03740 pnpm spec:check alongside pnpm check",
      "result": "fail",
      "failures": 1,
      "detail": "The second isolated validation correctly refused the live shared validation lease. No specification lane ran; the check was rerun sequentially after the broad validation released the lease."
    },
    {
      "name": "Exact-base broad check after projected audit repair",
      "command": "LAPIS_DESKTOP_BASE=6906de8770f1a82a6cc73940695bf55a42e03740 pnpm check",
      "result": "pass",
      "failures": 0,
      "detail": "Canonical intake, 118 Storybook families, seven specification validators over 640 chapters and 142 requirements, zero Svelte diagnostics, normal and e2e Rust checks, and repository formatting all pass on commit e6e6c4c7d5e08985df58c70426b28ea8073afd17."
    },
    {
      "name": "Sequential exact-base specification check after projected audit repair",
      "command": "LAPIS_DESKTOP_BASE=6906de8770f1a82a6cc73940695bf55a42e03740 pnpm spec:check",
      "result": "pass",
      "failures": 0,
      "detail": "All five isolated lanes pass on commit e6e6c4c7d5e08985df58c70426b28ea8073afd17: validation, canonical dependency intake, Rust formatting, mdBook and spec-first."
    }
  ],
  "remaining": [
    "Run complete source, specification and hosted CI on the final disposition",
    "Dispatch a wholly new release run; do not rerun failed jobs"
  ]
}
```
