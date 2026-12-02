# Native bank service transport qualification

```json
{
  "id": "E-BANK-001",
  "date": "2026-12-03",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-JOB-009", "LD-GOV-002"],
  "files": [
    ".changeset/native-plugin-service-transport.md",
    "scripts/ci-sources.json",
    "scripts/native-family-inventory.json",
    "scripts/plugin-jobs-native-tests.mjs",
    "spec/src/backlog.md",
    "spec/src/current/background.md",
    "spec/src/current/desktop.md",
    "spec/src/current/files.md",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification/background-jobs.md",
    "src-tauri/Cargo.lock",
    "src-tauri/Cargo.toml",
    "src-tauri/build.rs",
    "src-tauri/capabilities/main.json",
    "src-tauri/src/host/mod.rs",
    "src-tauri/src/host/state.rs",
    "src-tauri/src/host/vault/credentials.rs",
    "src-tauri/src/host/vault/mod.rs",
    "src-tauri/src/host/vault/services.rs",
    "tests/desktop/plugin-services.test.mjs",
    "tests/governance/native-families.test.mjs"
  ],
  "versions": {
    "core": "6a11bc3f1903352e2f88ae90cfc662424ff7768f",
    "checkedSource": "9ed284c91691bd480e58cbde7cea6dd7560fa9f7",
    "executableSha256": "8173f3dd95aad0cabffa99b14c6286d82bc06417db7c43602efdf031db07792a",
    "cargoLockSha256": "14b0167e24b128f60c1d10ee9c400eb202077485043ad7187615b186caf3804d",
    "platform": "Linux x86_64"
  },
  "contractReview": "The native main-window adapter uses the existing admitted Core client, shared registry, trust and physical module/project checks. Service grants default empty and are installation-only. Native custody remains the existing profile/vault/plugin/scope backend; unsupported platforms refuse. No renderer scheduler, executor or credential store is introduced.",
  "acceptanceReview": "One real Linux WebView case passes explicit grants, unapproved identity refusal, configuration, deduplicated sync, path/trust/module fencing, unsupported custody refusal and cold-process record retention with retired leases. The synthetic installed module performs no provider IO; this does not qualify live banking or new macOS custody. Broader source/native and final-head CI remain pending.",
  "runs": [
    {
      "name": "First exact native case exposes the fixture WebDriver error field collision",
      "command": "Omarchy 6979e73c; test:plugin-jobs:native --test-name-pattern=native bank service port",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Exact cold-process native bank service journey after correcting fixture result envelope",
      "command": "Omarchy; test:plugin-jobs:native --test-name-pattern=native bank service port",
      "result": "pass",
      "passed": 1,
      "failures": 0
    }
  ],
  "remaining": [
    "Complete the full affected native job suite and source quality/specification/package/catalog lanes.",
    "Qualify the final pushed head and merged upstream Core dependency.",
    "Integrate the renderer SDK and Studio, scheduling and reviewed imports; live-provider qualification is separate."
  ]
}
```

The initial failure was in the test result envelope: returning a top-level
`error` property is reserved by WebDriver and prevented inspection of the
expected native refusal. Returning a `failure` observation preserves the exact
error-code assertions. No product check or native admission rule was loosened.
