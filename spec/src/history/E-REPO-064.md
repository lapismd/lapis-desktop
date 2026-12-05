# Desktop dependency fingerprint refresh

```json
{
  "id": "E-REPO-064",
  "date": "2026-12-05",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-GOV-006"],
  "versions": {
    "history": "0.5.2",
    "designCore": "0.13.9",
    "validator": "0.2.1"
  },
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "tests/governance/ci-prerequisites.test.mjs",
    "spec/src/current/governance.md",
    "spec/src/history/E-REPO-064.md",
    "spec/src/navigation/history-01.md"
  ],
  "contractReview": "Recompute the approved runtime lock shape with the repository's existing release-context writer. The validator, shape validation rules and private prerequisite inputs retain their existing pins.",
  "acceptanceReview": "The runtime renderer and transport evidence is in E-REPO-063. This record covers the separate immutable source and registry-precondition checks.",
  "runs": [
    {
      "name": "Initial hosted Quality and Unit jobs",
      "command": "node scripts/run-turbo.mjs ci:quality --summarize && node scripts/run-turbo.mjs ci:unit --summarize",
      "result": "fail",
      "failures": 4,
      "detail": "Quality rejected the old source shape digest. Three unit cases failed on the old digest and Design Core pin."
    },
    {
      "name": "Canonical intake after regenerating the fingerprint",
      "command": "node scripts/dependency-automation/check-canonical-intake.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "The independent immutable-shape guard passes with the registry lock and the existing SDK policy."
    },
    {
      "name": "Desktop runtime cohort and projection regression tests",
      "command": "node --import tsx --test tests/governance/artifact-projection.test.mjs tests/governance/ci-prerequisites.test.mjs tests/governance/release-context.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "All 36 cases passed, including mutation rejection. The local macOS temporary path was resolved before the run so the symlink guard sees the canonical fixture root."
    }
  ],
  "remaining": ["Hosted validation of the final intake revision."]
}
```
