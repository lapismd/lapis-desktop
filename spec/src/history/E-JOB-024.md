# Record the protected-main CI comparison

```json
{
  "id": "E-JOB-024",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-004", "LD-GOV-006"],
  "files": ["spec/src/verification.md", "spec/src/navigation/history-01.md"],
  "versions": {
    "desktop": "202611.29.0-rc.1",
    "api": "0.6.20",
    "workspace": "0.4.12",
    "runtimeSource": "5282ee9800b4b32006c574fbeacfc5146f8d63d2",
    "mainComparison": "db595e037fdbd1b07acd56fd383952169c115f1f"
  },
  "contractReview": "Retargeted SDK intake must qualify against protected main. This supplement and navigation/verification whitespace are the only new changes; runtime code, packages, native pins, descriptor and immutable release receipts remain unchanged.",
  "acceptanceReview": "The push before retarget captured former feature base eec4e83a in CI46287553787; its governance log explicitly sets that base and reports missing historical Calendar changeset paths for E-RELEASE-031/034. Actual main-base evidence validation on the same runtime source passes. A fresh synchronization after retarget must retain the real main comparison; no checker, policy or evidence-immutability exemption is introduced.",
  "runs": [
    {
      "name": "Captured former feature base rejects historical main receipts",
      "command": "CI46287553787 governance job141424213555; LAPIS_DESKTOP_BASE=eec4e83a; .local/sdk20-main-governance-first-failure.log",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Actual protected-main evidence validation passes",
      "command": "Omarchy worker12e6548e source5282ee98; node scripts/evidence.mjs with LAPIS_DESKTOP_BASE=db595e037fdbd1b07acd56fd383952169c115f1f; .local/sdk20-main-evidence-exact-before.log",
      "result": "pass",
      "passed": 568,
      "failures": 0
    },
    {
      "name": "Fresh synchronization on protected main",
      "command": "Exact-head CI after this document-only supplement, with PR76 already targeting main; current native/source run remains on identical runtime inputs5282ee98",
      "result": "pending",
      "failures": 0
    }
  ],
  "remaining": [
    "Fresh main-based hosted CI and completion of the identical-runtime native/source run; merge after independently green PR75"
  ]
}
```
