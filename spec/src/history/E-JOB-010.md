# Actual macOS notification authorization and delivery

```json
{
  "id": "E-JOB-010",
  "date": "2026-11-28",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": ["LD-JOB-004", "LD-CI-001", "LD-GOV-004"],
  "files": [
    "scripts/notification-acceptance.mjs",
    "tests/governance/notification-acceptance.test.mjs",
    "spec/src/current/background.md",
    "spec/src/current/ci.md",
    "spec/src/current/governance.md",
    "spec/src/verification/background-jobs.md",
    "spec/src/navigation/history-01.md",
    "spec/src/backlog.md"
  ],
  "versions": {
    "nativeSource": "e9dcbdbe8dfabbbeabbd0014943574e3cc854a27",
    "bundleId": "com.lapismd.lapis-desktop.acceptance.notifications.r45903638901a1",
    "binarySha256": "9ae1e4ffba4910ac55579d5b8210d291588d5ecb713d3f27b56973218b46f486",
    "skillsSha256": "ecb6f7246c4acf777f3fb10b14a8ac843e028c74bc461706fe4d74bc2ca5b042",
    "macOS": "27.0",
    "freshReceiptSha256": "934183143fd32c65cd117d295efdec4008fee27d73c4353fddb4c6ed91c92beb",
    "authorizedReceiptSha256": "f26b3a18457bc2ea20f22349de63428c6701990498d25354cbc750c230e82dcd",
    "portableSource": "7aa880c4eabf41b67dc8a9f2e7d54930a487749d"
  },
  "contractReview": "The default fresh phase retains NotDetermined, unattended-denial and unchanged-permission assertions. Explicit authorized delivery requires existing OS approval and labels its receipt separately; it cannot claim fresh-permission proof or reset permissions. Both actual receipts identify the same verified dedicated bundle and executable.",
  "acceptanceReview": "On macOS 27 ARM64, unattended delivery left permission NotDetermined. The explicit request returned refusal and the user saw no prompt; the user then enabled only Lapis Notification Acceptance in System Settings. A separately labelled authorized phase proved real foreground, production background-sink and cold-process delivery through Notification Center IDs, then removed only this bundle's test alerts. The failed fresh attempt remains immutable. This qualifies the unchanged notification adapter at e9dcbdbe; the new integrated network/Keychain head retains its independent gates.",
  "runs": [
    {
      "name": "Actual fresh unattended denial preserved NotDetermined",
      "command": "test:desktop:notifications (lapis-notification-acceptance-MYUs2I)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Original explicit permission request returned refusal with no visible prompt",
      "command": "test:desktop:notifications (lapis-notification-acceptance-MYUs2I)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "User-approved OS permission: actual foreground, background sink and cold delivery; three cases passed",
      "command": "LAPIS_NOTIFICATION_ACCEPTANCE_PHASE=authorized test:desktop:notifications (lapis-notification-acceptance-t4LxYa)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Explicit phase/default and notification/CI policy regressions: 20 passed",
      "command": "node --test tests/governance/notification-acceptance.test.mjs tests/governance/native-lane-defaults.test.mjs tests/governance/ci-selection.test.mjs (Omarchy 93e51e18)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Complete driver source qualification: 978 governance/renderer, 749 TypeScript/policy and 297 Rust cases passed; two existing native-only ignored cases",
      "command": "spec:check; check; test; build (lapis-desktop-validation-34e85bcf-1d2f-4d8a-9df0-b92cdb0f3080)",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": []
}
```

The two receipts use fresh isolated profiles and the same signed executable. The
original archive remains preserved on Omarchy. Its locally derived bundle adds
the required packaged skills and ad-hoc seal described in E-JOB-009. Installed
Lapis apps, user profiles and global TCC state were not changed. Notification
Center delivery was queried through the native OS API; successful send
submission alone was not counted as delivery.

The first document check rejected unrelated integrated-head gaps on this passing
OS receipt; that work remains in E-JOB-008/009 and LD-JOB-006–008 instead.
Doctor passed with eleven checks and four environment warnings. The remote
worker has no QMD binary and printed its explicit rg fallback for LD-JOB-004.
