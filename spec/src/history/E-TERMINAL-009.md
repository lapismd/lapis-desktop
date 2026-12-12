# Native Terminal tab closure

```json
{
  "id": "E-TERMINAL-009",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-TERM-001", "LD-TERM-002", "LD-TERM-003"],
  "versions": {
    "terminal": "0.10.0",
    "platform": "macOS ARM64",
    "server": "5f03cec02751fdee51f9221f7dc96735e35abf35"
  },
  "files": [
    "tests/desktop/terminal-lifecycle.test.mjs",
    "spec/src/current/terminal.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification/terminal.md",
    "spec/src/history/E-TERMINAL-009.md"
  ],
  "contractReview": "The shared tab strip closes only the selected shell after the second click. Disabling Terminal and returning to the vault launcher release all remaining shells owned by that admission.",
  "acceptanceReview": "The active lifecycle case passed alone and in the services family against the native app. It checked shell PIDs and admission errors through the existing production controls. Four other Terminal lifecycle cases retain their existing quarantines.",
  "runs": [
    {
      "name": "Initial cold services run",
      "command": "LAPIS_DESKTOP_NATIVE_LANE=1 pnpm test:native:macos -- headed --family services",
      "result": "fail",
      "failures": 9,
      "detail": "Both shells started. Terminal timed out waiting for the former Close context menu. Six historical AI fixture cases needed the original archive. The transcript history wait and raw WebView startup failed as previously recorded in E-RETIRE-015."
    },
    {
      "name": "Initial tab control lookup",
      "command": "node --import tsx --test --test-name-pattern=\"explicit terminal disable\" tests/desktop/terminal-lifecycle.test.mjs (fresh createAcceptanceEnvironment and built acceptance app)",
      "result": "fail",
      "failures": 1,
      "detail": "The native driver could select the inner tab but could not find its button through parentElement."
    },
    {
      "name": "Close and admission check",
      "command": "node --import tsx --test --test-name-pattern=\"explicit terminal disable\" tests/desktop/terminal-lifecycle.test.mjs (fresh createAcceptanceEnvironment and built acceptance app)",
      "result": "fail",
      "failures": 1,
      "detail": "The selected tab and confirming click stopped the correct process. WebDriver treated the expected native start-folder rejection returned in a top-level error field as a transport failure."
    },
    {
      "name": "Native Terminal after correction",
      "command": "node --import tsx --test --test-name-pattern=\"explicit terminal disable\" tests/desktop/terminal-lifecycle.test.mjs (fresh createAcceptanceEnvironment and built acceptance app)",
      "result": "pass",
      "failures": 0,
      "detail": "The expected host rejection travels in a separate rejection field. The two shell PIDs, individual closure, plugin disable, vault return and restricted native commands all passed."
    },
    {
      "name": "Full cold services rerun with verified historical archive",
      "command": "LAPIS_DESKTOP_NATIVE_LANE=1 pnpm test:native:macos -- headed --family services with LAPIS_DESKTOP_RETIRED_AI_ARCHIVE",
      "result": "fail",
      "failures": 6,
      "detail": "Terminal passed. The feature stage recorded 16 passed, 5 failed and 11 existing quarantines. The resource stage recorded 1 pass and 1 failure. The archive resolved the six historical fixture failures. Three ACP startup cases and one synthetic app-shell case timed out. The other two failures reproduced the transcript history and development-WebView failures in E-RETIRE-015."
    },
    {
      "name": "Rerun four native readiness cases",
      "command": "node --import tsx --test --test-concurrency=1 with name filters in tests/desktop/acp-transport.test.mjs and tests/desktop/ai-notes-binding.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "All four cases passed against the same built acceptance app in a fresh isolated environment."
    }
  ],
  "remaining": [
    "The full services family retains two previously recorded failures outside Terminal involving transcript history readiness and raw development-WebView startup. See E-RETIRE-015. The wider native suite remains partially qualified."
  ]
}
```
