# Require the adopted API in released cohort guards

```json
{
  "id": "E-JOB-021",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-006"],
  "files": [
    "tests/governance/ci-prerequisites.test.mjs",
    "tests/governance/profile-registry.test.mjs",
    "spec/src/current/governance.md",
    "spec/src/verification.md",
    "spec/src/navigation/history-01.md"
  ],
  "versions": {
    "api": "0.6.20",
    "workspace": "0.4.12"
  },
  "contractReview": "Released-cohort source guards must require the same reviewed API0.6.20 range as the manifest. Keep exact range checks, the one-API peer-context checks, registry integrities and private AI-only projection assertions. No product or test-infrastructure change.",
  "acceptanceReview": "Hosted unit job141414163748 on73ce7395 found exactly two stale expected-version assertions. Correct only their expected API range; rerun both complete governance files before full source and consumer qualification.",
  "runs": [
    {
      "name": "Hosted released-cohort guards reject stale API expectations",
      "command": "CI46284153044 job141414163748 ci:unit; tests/governance/ci-prerequisites.test.mjs released Notes cohort and tests/governance/profile-registry.test.mjs released retirement cohort; expected^0.6.19 actual^0.6.20; .local/desktop76-unit-first-failure.log",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Repaired cohort guards and full intake qualification",
      "command": "Omarchy two complete governance files then spec:check check test build and actual native family",
      "result": "pending",
      "failures": 0
    }
  ],
  "remaining": [
    "Both exact governance files, full source, actual native Linux and hosted qualification"
  ]
}
```
