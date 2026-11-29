# Generated Preview version mapping repair

```json
{
  "id": "E-RELEASE-035",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": ["LD-GOV-002", "LD-REL-001", "LD-REL-004"],
  "files": [
    ".changeset/version-spec-mappings.md",
    "scripts/release/check-intent.mjs",
    "scripts/release/version-evidence.mjs",
    "tests/governance/release-version-evidence.test.mjs",
    "tests/governance/release-version.test.mjs",
    "spec/src/current/governance.md",
    "spec/src/current/distribution.md",
    "spec/src/verification.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-RELEASE-035.md"
  ],
  "contractReview": "Generated Changesets version PRs update the canonical governance and distribution mappings alongside synchronized Preview identities. Trusted-bot review may skip specification execution, but the generated source retains both chapters so ordinary main qualification still enforces LD-GOV-002.",
  "acceptanceReview": "The exact merged rc.1 range reproduced two missing canonical chapters. The focused regression proves the real Preview anchor and distribution intent are rewritten, while missing or ambiguous anchors fail closed. Publication remains blocked until a later calendar candidate passes full exact-source CI, candidate packaging, native Linux Homebrew qualification and immutable publication.",
  "runs": [
    {
      "name": "Hosted rc.1 main governance",
      "command": "GitHub Actions run 46287377867 job 141426215430",
      "result": "fail",
      "failures": 2,
      "details": "SPEC-FIRST-MISSING rejected distribution.md and governance.md for d265d68f..db595e03."
    },
    {
      "name": "Exact local rc.1 spec-first reproduction",
      "command": "spec-validator first --base d265d68f8a44ae00659fe37c6bf0913f6d29cb73 --head db595e037fdbd1b07acd56fd383952169c115f1f --json",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Release mapping regression before repair",
      "command": "node --test tests/governance/release-version-evidence.test.mjs",
      "result": "fail",
      "failures": 1,
      "details": "The real Preview governance anchor remained unchanged; one companion case passed."
    },
    {
      "name": "Initial specification validation",
      "command": "spec-validator validate --json",
      "result": "fail",
      "failures": 2,
      "details": "The in-progress receipt was marked pass with remaining work and verification.md exceeded its byte cap by 81 bytes."
    },
    {
      "name": "Docs-package formatter invocation",
      "command": "pnpm --dir .github/ci-docs exec prettier --check '../../spec/**/*.md' '../../docs/**/*.md' '../../*.md'",
      "result": "fail",
      "failures": 5,
      "details": "Running from the nested package bypassed the root ignore context and reported unrelated generated and pre-existing files; the exact root formatter passed."
    },
    {
      "name": "Local aggregate docs topology attempts",
      "command": "node scripts/ci/docs.mjs",
      "result": "fail",
      "failures": 2,
      "details": "Two local attempts each exposed the temporary root node_modules symlink as a protected working-copy path; hosted setup creates it before Jujutsu initialization. Formatting passed before both local setup-only failures."
    },
    {
      "name": "Docker specification aggregate",
      "command": "pnpm spec:check",
      "result": "fail",
      "failures": 1,
      "details": "Validation passed before the isolated snapshot rejected unavailable or stale source-intake ancestry; report .local/validation/runs/lapis-desktop-validation-0f2ca0dd-d0c7-4ed5-97e4-3f01a993b823."
    },
    {
      "name": "Direct canonical intake",
      "command": "node scripts/dependency-automation/check-canonical-intake.mjs",
      "result": "pass",
      "failures": 0,
      "details": "Desktop Validator canonical intake matched actual source facts."
    },
    {
      "name": "Initial release governance family",
      "command": "rg --files tests/governance | rg '/release.*\\.test\\.mjs$' | xargs node --test",
      "result": "fail",
      "failures": 1,
      "details": "42 of 43 tests passed; the projection fixture used macOS /var temporary paths whose real paths resolve under /private/var. The live projection and descriptor SHA both remained e1a79992383e453049541b8b15d903a5cd17167e02c09359a1d031277d2a25f2."
    },
    {
      "name": "Isolated release context with default macOS temporary path",
      "command": "node --test tests/governance/release-context.test.mjs",
      "result": "fail",
      "failures": 1,
      "details": "The fixture reproduced the /var to /private/var realpath rejection; no projection input or descriptor mismatch was present."
    },
    {
      "name": "Isolated release context with canonical temporary path",
      "command": "TMPDIR=/private/tmp node --test tests/governance/release-context.test.mjs",
      "result": "pass",
      "failures": 0,
      "details": "1 test passed with the fixture rooted at its canonical real path."
    },
    {
      "name": "Sequential release governance family",
      "command": "rg --files tests/governance | rg '/release.*\\.test\\.mjs$' | xargs env TMPDIR=/private/tmp node --test --test-concurrency=1",
      "result": "pass",
      "failures": 0,
      "details": "43 tests passed."
    },
    {
      "name": "Focused release mapping and intent tests",
      "command": "node --test tests/governance/release-version-evidence.test.mjs tests/governance/release-version.test.mjs tests/governance/release-intent.test.mjs tests/governance/release-intent-cli.test.mjs",
      "result": "pass",
      "failures": 0,
      "details": "7 tests passed."
    },
    {
      "name": "Repaired exact spec-first range",
      "command": "spec-validator first --base db595e037fdbd1b07acd56fd383952169c115f1f --head @ --json",
      "result": "pass",
      "failures": 0,
      "details": "4 protected files mapped to 2 canonical chapters."
    },
    {
      "name": "Specification validation",
      "command": "spec-validator validate --json",
      "result": "pass",
      "failures": 0,
      "details": "7 validators, 626 chapters and 142 requirements passed."
    },
    {
      "name": "Evidence validation",
      "command": "node scripts/evidence.mjs",
      "result": "pass",
      "failures": 0,
      "details": "563 evidence records passed."
    },
    {
      "name": "Specification book build",
      "command": "spec-validator build --no-color",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Current-main release governance family",
      "command": "rg --files tests/governance | rg '/release.*\\.test\\.mjs$' | xargs env TMPDIR=/private/tmp node --test --test-concurrency=1",
      "result": "pass",
      "failures": 0,
      "details": "43 tests passed after rebasing onto ee45b038 and retaining E-JOB-023 through E-JOB-026."
    },
    {
      "name": "Current-main canonical intake",
      "command": "node scripts/dependency-automation/check-canonical-intake.mjs",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Current-main evidence and specification validation",
      "command": "node scripts/evidence.mjs && spec-validator validate --json",
      "result": "pass",
      "failures": 0,
      "details": "572 evidence records, 7 validators, 635 chapters and 142 requirements passed."
    },
    {
      "name": "Current-main exact spec-first range",
      "command": "spec-validator first --base ee45b0387f2a06fd16c1993c3b750bc29eacf9ed --head @- --json",
      "result": "pass",
      "failures": 0,
      "details": "4 protected files mapped to 2 canonical chapters."
    },
    {
      "name": "Current-main formatting and specification book",
      "command": "prettier --check spec docs roots && spec-validator build --no-color",
      "result": "pass",
      "failures": 0,
      "details": "The combined verification page remains within its byte cap at 32763 bytes."
    }
  ],
  "versions": {
    "nodeLocal": "26.13.1",
    "nodeHosted": "24.15.0",
    "specValidator": "0.2.1",
    "changesets": "3.0.3",
    "blockedCandidate": "202611.29.0-rc.1",
    "nextCandidate": "202611.29.0-rc.2"
  },
  "remaining": []
}
```
