# Quarantined Terminal lifecycle cases restored

```json
{
  "id": "E-TERMINAL-012",
  "date": "2026-12-13",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": ["LD-TERM-001", "LD-TERM-002", "LD-GOV-006"],
  "versions": {
    "terminal": "0.10.3",
    "lapisAppCore": "5f03cec02751fdee51f9221f7dc96735e35abf35"
  },
  "files": [
    "package.json",
    "pnpm-lock.yaml",
    ".github/dependency-automation/artifact-projection.json",
    ".changeset/desktop-terminal-quarantine-fixes.md",
    "src-tauri/src/terminal/shell.rs",
    "tests/desktop/terminal-lifecycle.test.mjs",
    "tests/desktop/native-quarantines.json",
    "spec/src/current/terminal.md",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-TERMINAL-012.md"
  ],
  "contractReview": "Three owner fixes clear the four Terminal lifecycle quarantines. A shell started without LC_ALL, LC_CTYPE or LANG (Finder or launchd) gets LC_CTYPE=UTF-8, or C.UTF-8 off macOS, so its line editor accepts multibyte input; an inherited locale is kept. The lifecycle test reads the saved session ID from pretty-printed workspace JSON. Terminal 0.10.3 (lapis-plugin-terminal #53, LPT-049) stops the last tab's shell before its leaf leaves the workspace, because Lapis leaf removal does not unload the View. Terminal 0.10.2 was tagged but never published: the release workflow skipped the hidden .release archive (fixed in #55). The test assertions are unchanged; only the quarantine wrappers were removed.",
  "acceptanceReview": "On a fresh macOS ARM64 acceptance build with a disposable profile, all four formerly quarantined cases passed alone. In the full services family all five Terminal lifecycle cases passed. The ten remaining feature-stage failures and the resource-stage failure are the non-Terminal AI fixture, transcript history and development-WebView cases already recorded in E-TERMINAL-009, E-TERMINAL-011 and E-RETIRE-015. The first services run after the quarantine entries were removed failed: the test file still looked up the removed IDs. Hosted Native ARM64 confirmation follows on the next hosted headed run.",
  "runs": [
    {
      "name": "Native Rust tests",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm test:rust",
      "result": "pass",
      "failures": 0,
      "detail": "318 passed, 4 ignored across 72 suites, including the new locale test and the fenced-variable test."
    },
    {
      "name": "Strict native Clippy",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:rust",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Quarantine governance",
      "command": "node --test tests/governance/native-quarantine.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "6 tests passed."
    },
    {
      "name": "Formerly quarantined Terminal cases, isolated",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native LAPIS_DESKTOP_NATIVE_LANE=1 pnpm test:native:macos -- quarantine --cases=terminal-cold-reload,terminal-cancel-close,terminal-vault-switch,terminal-revoked-vault",
      "result": "pass",
      "failures": 0,
      "detail": "4 executed, 4 passed (before: 1 passed, 3 failed in E-TERMINAL-011)."
    },
    {
      "name": "Cold native services family, first attempt",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native LAPIS_DESKTOP_NATIVE_LANE=1 pnpm test:native:macos -- headed --family services",
      "result": "fail",
      "failures": 12,
      "detail": "The Terminal lifecycle file aborted with 'Unknown quarantine case ID: terminal-cold-reload' because it still referenced the removed entries; the wrappers were removed. The other failures were the known non-Terminal cases."
    },
    {
      "name": "Cold native services family",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native LAPIS_DESKTOP_NATIVE_LANE=1 pnpm test:native:macos -- headed --family services",
      "result": "fail",
      "failures": 11,
      "detail": "Feature stage: 15 passed, 10 failed, 7 quarantined. Resource stage: 1 passed, 1 failed. All five Terminal lifecycle cases passed. Every failure is a previously recorded non-Terminal case."
    }
  ],
  "remaining": []
}
```
