# Hosted Validator mapping

```json
{
  "id": "E-RELEASE-033",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-GOV-004"],
  "files": [
    "spec/src/current/governance.md",
    "spec/src/history/E-RELEASE-033.md",
    "spec/src/navigation/history-01.md"
  ],
  "contractReview": "The isolated hosted documentation toolchain uses the same Deno-free Spec Validator 0.2.1 release as the governed configuration. Toolchain and lockfile changes remain mapped to the canonical governance chapter, and spec:first continues to check the full pull-request range.",
  "acceptanceReview": "The hosted full validator and mdBook build pass after the release-requirement compaction. The subsequent spec:first gate exposed the missing canonical governance mapping for the CI-docs dependency update; the mapping is now explicit and locally verified while a fresh hosted run remains pending.",
  "runs": [
    {
      "name": "Hosted spec-first before canonical toolchain mapping",
      "command": "gh run view 46275433485 --repo lapismd/lapis-desktop --job 141387382441 --log-failed",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Exact spec-first pull-request range",
      "command": "pnpm exec spec-validator first --base 1dcf507d8ceeef5a1d86cf1139df8509713e5301 --head enclosing-change",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Specification validation before governance compaction",
      "command": "pnpm exec spec-validator validate",
      "result": "fail",
      "failures": 2,
      "reason": "The mapped governance chapter exceeded its 400-line and 32768-byte limits after the first wording update."
    },
    {
      "name": "Evidence validation with hosted Validator mapping",
      "command": "pnpm check:evidence",
      "result": "pass",
      "failures": 0,
      "records": 559
    }
  ],
  "versions": { "specValidator": "0.2.1" },
  "remaining": ["Hosted pull-request qualification and merge"]
}
```
