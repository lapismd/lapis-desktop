# Require the adopted API lock context

```json
{
  "id": "E-JOB-022",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-006"],
  "files": [
    "tests/governance/ci-prerequisites.test.mjs",
    "spec/src/current/governance.md",
    "spec/src/verification.md",
    "spec/src/navigation/history-01.md"
  ],
  "versions": {
    "api": "0.6.20",
    "workspace": "0.4.12"
  },
  "contractReview": "The exact API peer-context matcher must select adopted version0.6.20, alongside its manifest-range assertion. Retain the anchored lock-snapshot pattern, exactly-one assertion, native source pins and all other cohort checks.",
  "acceptanceReview": "The first range repair leaves a separately escaped0.6.19 lock matcher. Actual Omarchy focused governance on02a756c7 passes39 cases and fails that one exact assertion; native execution and full source lanes have not started. Fix only the stale matcher and rerun this same focused family before broader qualification.",
  "runs": [
    {
      "name": "Focused source guards isolate one remaining stale lock matcher",
      "command": "source02a756c799270aa42b3d7e3c3962d8686efa9cfb; workere5d2be03; node --test tests/governance/{ci-prerequisites,profile-registry,validation,native-lane-defaults}.test.mjs; .local/sdk20-first-local-output.log",
      "result": "fail",
      "passed": 39,
      "failures": 1
    },
    {
      "name": "Repaired exact cohort and native/source qualification",
      "command": "Same four Omarchy governance files then actual12-case Linux native family and spec:check check test build",
      "result": "pending",
      "failures": 0
    }
  ],
  "remaining": [
    "Focused cohort guard, actual Linux native family, full source and hosted qualification"
  ]
}
```
