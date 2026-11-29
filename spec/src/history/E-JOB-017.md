# Corrected actual macOS custody receipt

```json
{
  "id": "E-JOB-017",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": [
    "LD-JOB-006",
    "LD-JOB-007",
    "LD-JOB-008",
    "LD-GOV-004",
    "LD-CI-001"
  ],
  "files": [
    "spec/src/current/background.md",
    "spec/src/verification/background-jobs.md",
    "spec/src/backlog.md",
    "spec/src/navigation/history-01.md",
    "spec/src/current/governance.md"
  ],
  "versions": {
    "nativeSource": "8f6ba65ccb3070362f5ac109c4fa6f60e4e69f51",
    "buildRun": "46254028408",
    "attempt": "1",
    "bundleId": "com.lapismd.lapis-desktop.acceptance.notifications.r46254028408a1",
    "binarySha256": "6e7f47ff60e85f8137e9586e3909c28eeb1fa07ae963b45b849f4db09ae42fe2",
    "archiveSha256": "057fd2cfc00f215a772e5e305870e55770f0bfeb132eabd74eb02272ab4eecc6",
    "cargoLockSha256": "beea7f2876c3501273d1426c34e5ee2ccc9e88edbadc9cc14615fb17f808d836",
    "core": "f438962a20f81a85c610367049489eec103b5876",
    "api": "0.6.19",
    "workspace": "0.4.12",
    "macOS": "27.0",
    "arch": "arm64",
    "networkReceiptSha256": "7e247527029e09ddacce81547d63b4724eb92434e384fbf82674b9729df03ddc",
    "verifiedInputsSha256": "2fc32eed8d12db6b38f7389d6a6758fca9cc9ed9c4df84ad13262b6b5e7dd31a",
    "dependencyArtifactDigest": "sha256:3634814cfe39dded1421399030a73e9be76e6086c5997dafd28eab98bb21a2d0",
    "bundleArtifactDigest": "sha256:4c1710a352f4e5efacdc7419d4837cee2c720574764cc5ed4f87103d6ba39174",
    "supersededReceiptSha256": "756822494378bc094abf5134c7e777ec1100be2662c50dc9b44e2f4591d54b57"
  },
  "contractReview": "The one-read child validates its own active code and the kernel-identified parent against one exact active-architecture CodeDirectory hash before touching Keychain. Identifiers and request namespaces grant no authority. Reads remain bounded, noninteractive and fail closed. This record qualifies only actual macOS network/custody behavior; catalog and remaining hosted checks retain independent gates.",
  "acceptanceReview": "The dedicated CI-built app passes strict deep signature, bundle identity and executable/source hash checks. Same-run dependency provenance, all twelve source-input digests, both archive payloads and projected manifest/lock digests match. The only dependency projection remains the same pinned private AI archive; the explicit native Tasks fixture is unchanged from the preceding CI artifact. Public API0.6.19/Workspace0.4.12 stay registry dependencies. One actual native case passes all six retained steps: legitimate admission/read, foreign legacy and current helper refusal, completion after window closure, cold credential rotation, removal before HTTP, and restricted ACL refusal without UI. The prior d802 foreign-parent failure remains immutable in E-JOB-014 and its preserved artifact. Notification permission/delivery was not repeated. Synthetic provider success does not establish live Beancount provider or ledger-import readiness. This corrects only receipt serialization: E-JOB-015 retained an earlier metadata copy after its first valid block. Its committed bytes remain untouched. The same original network-receipt.json is used without another native run.",
  "runs": [
    {
      "name": "Verify exact fresh CI app and dependency provenance",
      "command": "CI46254028408 attempt1; verify-network-bundle-46254028408.mjs; twelve source input digests, unchanged private archive/native fixture payloads, projected bytes, strict bundle signature and source/executable hashes",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Actual parent-authenticated macOS custody and native network journey",
      "command": "LAPIS_DESKTOP_NATIVE_LANE=1 node24 scripts/macos-native-lanes.mjs job-network; network-receipt.json",
      "result": "pass",
      "passed": 1,
      "failures": 0,
      "skipped": 0
    },
    {
      "name": "First OS receipt document check exceeds the unchanged Governance byte cap",
      "command": "Omarchy source6a35868a7d5a750aefedf200a21af2af15d457b3; worker132f4830; specification refuses Governance at32782 bytes; replace the older heading navigation reference instead of appending another link",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Preserve the committed serialization failure and re-express the unchanged native receipt once",
      "command": "E-JOB-015 at547efa4a; duplicate metadata-tail authoring error detected while validating E-JOB-016; original source, app, receipt, hashes and failed document attempt remain preserved",
      "result": "fail",
      "failures": 1
    }
  ],
  "remaining": []
}
```

This is the same actual on-demand macOS acceptance run documented by E-JOB-015,
with exactly one metadata block. No native test or OS permission request is
repeated. The superseded private record remains unchanged in JJ commit
`547efa4a`; it is not included in this follow-up. The failed formatting attempt,
original artifact and native receipt remain unchanged. Catalog and final hosted
checks retain their independent gate in E-JOB-016.
