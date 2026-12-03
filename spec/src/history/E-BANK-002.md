# Native bank source-intake repair

```json
{
  "id": "E-BANK-002",
  "date": "2026-12-03",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-JOB-009", "LD-GOV-002"],
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "spec/src/current/background.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification/background-jobs.md"
  ],
  "versions": {
    "core": "6a11bc3f1903352e2f88ae90cfc662424ff7768f",
    "mergedServer": "a317b020bce1ffa7f45202e4204a12ade8d8c6d8",
    "oldImmutableShapeSha256": "3d7ea32f5eb61184ea970fb820e931f0286e502db111eca11a974c6ae3ada3e6",
    "immutableShapeSha256": "11392e11c6b3a96b8bc4d398240c6651b7f948fd11112c9d870a8cd8b5fa5295"
  },
  "contractReview": "The reviewed native source inventory changes only the Server pin, from f438962a to 6a11bc3f. The existing projection recipe also seals this inventory, so its descriptor is regenerated from actual tracked inputs using the owning computeArtifactProjectionShape function. The SDK, validator logic, source recipe and guard tests remain unchanged; no exception or threshold is added.",
  "acceptanceReview": "The first full remote check stopped at the stale descriptor before product checks. Hosted governance also caught Markdown formatting in the requirement table and file-lifetime paragraph. The table now defines LD-JOB-009 in the existing table, and Markdown uses repository prose wrapping. The refreshed descriptor passes its original projection/release-context tests and validation harness. Full source/native and final-head qualification remain pending.",
  "runs": [
    {
      "name": "Original full-source check refuses stale sealed native inventory",
      "command": "Omarchy check on 2cb93970 tree",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Hosted documentation formatting gate refuses two changed Markdown files",
      "command": "Desktop PR83 Governance 143915729577",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Regenerate descriptor from owned inputs and prove original guards",
      "command": "Omarchy projection refresh; artifact-projection.test.mjs; release-context.test.mjs; validation:check",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": [
    "Rerun the exact canonical intake, documentation/specification and full required source/native/catalog gates on the repaired head.",
    "Renderer/Studio, scheduling, reviewed imports and live-provider acceptance remain separate."
  ]
}
```

E-BANK-001 remains immutable. These changes repair source metadata and document
form; the successful native bank journey and its security assertions are
unchanged.
