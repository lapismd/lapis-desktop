# Desktop SDK projection for the loopback source pin

```json
{
  "id": "E-SKILL-008",
  "date": "2026-12-05",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-004", "LD-SKILL-001"],
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-02.md"
  ],
  "versions": {
    "validator": "0.2.1",
    "coreCandidate": "4ed724d86fa2de364535e1b76bc378d11a7243a1"
  },
  "contractReview": "The descriptor binds the reviewed Desktop source inventory to its exact SDK projection.",
  "acceptanceReview": "The prior descriptor failed on the changed Server source pin. The refreshed descriptor passes exact intake validation and still rejects drift.",
  "runs": [
    {
      "name": "projection-and-release-context",
      "command": "TMPDIR=/private/tmp node --test tests/governance/artifact-projection.test.mjs tests/governance/release-context.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "28 tests passed"
    }
  ],
  "remaining": ["Hosted CI, audit and the final Core merge pin remain pending."]
}
```
