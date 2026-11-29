# Notification artifact signature and runtime resources

```json
{
  "id": "E-JOB-009",
  "date": "2026-11-28",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-JOB-004", "LD-CI-001", "LD-GOV-004"],
  "files": [
    "scripts/build-notification-acceptance.mjs",
    "tests/governance/notification-acceptance.test.mjs",
    "spec/src/current/ci.md",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md"
  ],
  "versions": {
    "artifactSource": "e9dcbdbe8dfabbbeabbd0014943574e3cc854a27",
    "artifactRun": "45903638901",
    "originalBinarySha256": "476df870495fac49c7624dffb80f42990316fbdcc780fef9cd3825cbc19a730e",
    "portableSource": "f89fcb54ac72627707719ce7bfbedaf7f07609f8"
  },
  "contractReview": "The isolated acceptance artifact must retain bundled skills required by production bootstrap and an ad-hoc sealed bundle signature before hashing and archiving. Ordinary distribution and installed apps are unchanged.",
  "acceptanceReview": "The original hosted build succeeded but actual codesign verification rejected its linker-only signature. A locally sealed derivation passed verification, then aborted before WebDriver readiness because bundled-skills.json was absent. No OS permission or delivery has been qualified. After resource repair and successful signing, actual cold startup passed and unattended denial left permission NotDetermined. The explicit foreground request returned refusal; macOS logged a permission-request notification, but the user saw no prompt. Per-bundle OS authorization and delivery remain pending.",
  "runs": [
    {
      "name": "Original downloaded artifact signature rejection",
      "command": "codesign --verify --deep --strict (artifact 45903638901)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Locally sealed derived artifact signature",
      "command": "codesign --force --deep --sign -; codesign --verify --deep --strict",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Cold native launch before bundled-skills resource repair",
      "command": "test:desktop:notifications (notification-os-signed-retry-45903638901.log)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Focused notification/native-lane/CI policy: 20 passed; cold production renderer passed",
      "command": "node --test tests/governance/notification-acceptance.test.mjs tests/governance/native-lane-defaults.test.mjs tests/governance/ci-selection.test.mjs; build --mode native-jobs-test --outDir .local/native-test/ui (Omarchy a9a39ca8)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Complete portable qualification: 978 governance/renderer, 749 policy/TypeScript and 297 Rust tests passed; two existing ignored native-only cases",
      "command": "test; build; check; spec:check (lapis-desktop-validation-18d0cd04-91c0-41b7-9072-f659e7a5514d)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Actual unattended notification attempt preserved NotDetermined permission without prompting",
      "command": "test:desktop:notifications (lapis-notification-acceptance-MYUs2I)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Explicit foreground authorization returned refusal; user observed no visible prompt",
      "command": "test:desktop:notifications (lapis-notification-acceptance-MYUs2I)",
      "result": "fail",
      "failures": 1
    }
  ],
  "remaining": [
    "Fresh hosted signed artifact including bundled skills",
    "Explicit OS authorization and actual Notification Center delivery"
  ]
}
```

Local signing retries exhausted writable disk while codesign allocated its 380
MB temporary executable; macOS logged errno 28. Failed attempts and the original
archive remain preserved. No native-build or permission gate was relaxed. A
completed signing retry succeeded after redundant task-owned source packs were
hash-verified on Omarchy and removed locally. Adding the missing resource
required another signature and hit the same local capacity limit. The corrected
builder performs both steps on its existing hosted build worker.

The first portable specification checks also rejected unsupported verification
status wording, table formatting, then missing fresh evidence for this helper.
Those failures remain logged; actual OS acceptance remains pending.
