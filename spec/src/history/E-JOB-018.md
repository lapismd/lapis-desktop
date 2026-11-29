# Join operation parent-selector entry before recovery

```json
{
  "id": "E-JOB-018",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-CAT-001", "LD-CAT-003"],
  "files": [
    "catalog/plugins/repository/Operations.stories.ts",
    "spec/src/current/plugins.md",
    "spec/src/current/repository-review.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md"
  ],
  "versions": {
    "before": "be3eec85c069a9c2b394ddae713829a2c6088e29",
    "api": "0.6.19",
    "workspace": "0.4.12"
  },
  "contractReview": "The production operation parent selector publishes its dialog before portal entry completes. The private story joins Svelte publication, the browser render frame and the existing actual animation completion before unchanged failure, row visibility, retry, selection and dismissal assertions. No production component, timeout, tolerance or quarantine changes.",
  "acceptanceReview": "The prior complete seven-file Omarchy family exposed one unchanged parent-selector visibility failure. The unmodified isolated target passes all four display variants; that is nonreproduction only. Preserve both observations and require focused, affected-family and complete catalog qualification.",
  "runs": [
    {
      "name": "Original complete family exposes parent selector entry before visibility",
      "command": "source7ef0ef39 with same tree as b554972a; worker95f703a2; seven complete scroll/picker files; desktop/light29 pass, narrow/light28 pass/1 fail Operations Parent Metadata Failure And Recovery; dark variants not executed",
      "result": "fail",
      "passed": 57,
      "failures": 1
    },
    {
      "name": "Unmodified isolated target passes; ordering diagnostic only",
      "command": "source291c0c719c21622470ae5a7ee659d50bfb249437; workerec5c31dc; Operations.stories.ts -t Parent Metadata Failure And Recovery; four cold variants",
      "result": "pass",
      "passed": 4,
      "failures": 0
    },
    {
      "name": "Repaired exact parent recovery target passes all four cold variants",
      "command": "sourcec4df0afe532299f0483485f74c94809b54643979; workerd3854284; Operations.stories.ts -t Parent Metadata Failure And Recovery; assertions and deadlines unchanged",
      "result": "pass",
      "passed": 4,
      "failures": 0
    }
  ],
  "remaining": [
    "Focused repaired target and complete Operations family",
    "Full source checks, complete local catalog and hosted CI"
  ]
}
```
