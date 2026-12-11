# Registry Contacts native cold reopen

The installed-Contacts case is added; its first native run is pending.

```json
{
  "id": "E-INSTALL-002",
  "tasks": [],
  "requirements": ["LD-INSTALL-001", "LD-INSTALL-002"],
  "revision": "enclosing-change",
  "versions": {
    "node": "24.15.0",
    "pnpm": "10.34.5",
    "api": "0.10.1",
    "designCore": "0.14.0",
    "platform": "macOS ARM64"
  },
  "contractReview": "The case installs the registry-listed signed Contacts archive disabled, checks its size, SHA-256, signed payload and host import map, and enables it through the public App plugin API; it adds no native permission, runtime shim or source link.",
  "acceptanceReview": "Not yet accepted: the native WebView never became visible or focused on this machine, so no Contacts step has run.",
  "files": [
    "scripts/native-family-inventory.json",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/current/native-acceptance.md",
    "spec/src/history/E-INSTALL-002.md",
    "spec/src/navigation/history-01.md",
    "tests/desktop/contacts-installed-artifact.mjs",
    "tests/desktop/contacts-installed.test.mjs",
    "tests/governance/native-families.test.mjs"
  ],
  "result": "pending",
  "remaining": [
    "Run the contacts-installed workspace case natively on macOS with a visible, focused acceptance window and record its pass.",
    "Adjust Contacts UI selectors if the first real run cannot find them."
  ],
  "completedGates": {},
  "runs": [
    {
      "name": "native-family-governance",
      "command": "node --test tests/governance/native-families.test.mjs tests/governance/native-lane-defaults.test.mjs",
      "result": "pass",
      "failures": 0,
      "passed": 17
    },
    {
      "name": "contacts-installed-native",
      "command": "node --import tsx --test --test-concurrency=1 tests/desktop/contacts-installed.test.mjs (workspace acceptance environment)",
      "result": "fail",
      "failures": 1,
      "note": "Three attempts stopped at session start: the native WebView reached readiness but stayed hidden and unfocused behind a macOS UserNotificationCenter system alert. The unchanged installed-Tasks stale-admission case fails identically on this machine; no Contacts step executed."
    }
  ]
}
```

The case runs once the acceptance window can take focus.
