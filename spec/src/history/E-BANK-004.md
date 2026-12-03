# Released native services SDK intake

```json
{
  "id": "E-BANK-004",
  "date": "2026-12-03",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-006", "LD-JOB-009"],
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "package.json",
    "pnpm-lock.yaml",
    "tests/governance/ci-prerequisites.test.mjs",
    "tests/governance/profile-registry.test.mjs",
    "spec/src/current/governance.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/navigation/history-01.md",
    ".changeset/released-native-services-sdk.md"
  ],
  "versions": {
    "api": "0.6.22",
    "profile": "0.3.3",
    "pnpm": "10.34.5",
    "core": "6a11bc3f1903352e2f88ae90cfc662424ff7768f",
    "immutableShapeSha256": "b4bf0351e8d9d8a7b4df5ef8f7ac5cd27a0007d49f8107a4c0cb79b8c5334eff",
    "privateAiArchiveSha256": "071f885c9c0b4efe0722bd3771a632583a7416d62a59f17d2c9f3d9ac9ea3630"
  },
  "contractReview": "Adopt the published API services/optional-capability contract and public Profile forwarding. Portable ranges and one API peer context remain required. The existing unpublished AI prerequisite and all native pins remain unchanged. The portable public lock was refreshed by pnpm in an ignored metadata-only projection that omits the same unpublished AI edge already absent from the portable lock; full validation still installs the separately verified AI archive. The owned shape function regenerated the descriptor from actual tracked inputs without changing the algorithm or guard tests.",
  "acceptanceReview": "The exact existing registry/prerequisite target reports 38 pass and two failures at the previous API range literal, before updating the two expected cohort coordinates. Expectations now name the released API/Profile versions while retaining every one-context, immutable-private-archive and native-pin assertion. Source/native/catalog qualification for this cohort remains pending. The native port was separately qualified and merged by PR83; this dependency slice does not wire a renderer service host. The exact target now passes all40 cases; canonical specification, evidence and harness checks pass on the actual merged-base snapshot. Full source/native/catalog checks remain pending.",
  "runs": [
    {
      "name": "Previous exact cohort assertions refuse the newly selected released versions",
      "command": "Omarchy node --test ci-prerequisites.test.mjs profile-registry.test.mjs validation.test.mjs native-lane-defaults.test.mjs",
      "result": "fail",
      "passed": 38,
      "failures": 2
    },
    {
      "name": "Exact range pins pass but the previous identity-count key remains stale",
      "command": "Omarchy exact registry/prerequisite target",
      "result": "fail",
      "passed": 39,
      "failures": 1
    },
    {
      "name": "Exact registry/prerequisite target after all cohort literals and the escaped identity expression are updated",
      "command": "Omarchy exact registry/prerequisite target",
      "result": "pass",
      "passed": 40,
      "failures": 0
    },
    {
      "name": "Validate the actual merged-base SDK snapshot",
      "command": "Omarchy spec:check; check:evidence; validation:check",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": [
    "Rerun exact registry/prerequisite tests, canonical checks, complete affected source/native/catalog gates and final-head hosted CI.",
    "The renderer service-host adapter remains separate."
  ]
}
```
