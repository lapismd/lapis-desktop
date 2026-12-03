# Native services SDK source and cold-process qualification

```json
{
  "id": "E-BANK-005",
  "date": "2026-12-03",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-006", "LD-JOB-009"],
  "files": [
    "spec/src/backlog.md",
    "spec/src/current/background.md",
    "spec/src/verification/background-jobs.md",
    "spec/src/navigation/history-01.md"
  ],
  "versions": {
    "source": "8b5ecbc170ba0c629c9a787144c208dc2000ea51",
    "base": "574338b50232709fb3a6d0670cd2880d113db96a",
    "api": "0.6.22",
    "profile": "0.3.3",
    "core": "6a11bc3f1903352e2f88ae90cfc662424ff7768f",
    "node": "24.15.0",
    "pnpm": "10.34.5",
    "rustc": "1.99.0",
    "image": "sha256:537ac75cfadee716f72731dc6b372b6387597ba0b851243cb9b603946fb9f776",
    "sourcePackSha256": "67fc185aef75d246c49b9c4639131b925eb52b67d6e2f92583ab640b7f76c829",
    "privateAiArchiveSha256": "071f885c9c0b4efe0722bd3771a632583a7416d62a59f17d2c9f3d9ac9ea3630"
  },
  "contractReview": "The released SDK cohort retains the installation-approved native service port and the existing Core, credential and metadata authority. This receipt appends the completed source/native qualification to E-BANK-001 through E-BANK-004 without rewriting failed attempts or changing runtime inputs. It does not claim renderer service-host integration or live banking.",
  "acceptanceReview": "The exact PR85 head passed all six requested lanes in the unprivileged Omarchy Docker worker lapis-desktop-validation-eda20fb6-d771-424a-b5d9-01742456b9da. The bounded memory workspace retained reports before exit. The complete native lane passed all13 real Linux WebView cases, including the cold bank-service persistence/admission case. Native Linux is separate from macOS custody acceptance and installed-plugin/Studio workflows. Hosted checks and merge remain a separate delivery gate; broader integration keeps the overall requirement Partial.",
  "runs": [
    {
      "name": "Initial closure receipt rejects pass status with retained integration gaps",
      "command": "Omarchy Docker: spec:check on c9916aa4",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Complete affected source and native qualification on the pushed SDK head",
      "command": "Omarchy Docker: check; test; build; spec:check; test:plugin-jobs:native; build-storybook",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Governance and renderer unit cases",
      "command": "test: node --import tsx --test tests/governance/*.test.mjs tests/renderer/*.test.mjs",
      "result": "pass",
      "passed": 986,
      "failures": 0
    },
    {
      "name": "AI unit cases",
      "command": "test: vitest run --config vitest.ai.config.mjs",
      "result": "pass",
      "passed": 749,
      "failures": 0
    },
    {
      "name": "Complete cold native job and bank-service family",
      "command": "Omarchy Docker: test:plugin-jobs:native",
      "result": "pass",
      "passed": 13,
      "failures": 0
    }
  ],
  "remaining": [
    "Renderer service-host wiring and installed Beancount activation.",
    "Studio workflows, scheduled refresh and revision-checked reviewed imports.",
    "Live-provider acceptance and distribution remain separate gates."
  ]
}
```

The result and complete worker log were collected from the stopped container to
`.local/native-sdk-qualification/`. The source run completed successfully; no
acceptance was inferred from container exit alone.
