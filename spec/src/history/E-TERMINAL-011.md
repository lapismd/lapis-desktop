# lapis-terminal native plugin retirement

```json
{
  "id": "E-TERMINAL-011",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pass",
  "requirements": ["LD-TERM-001", "LD-TERM-002", "LD-GOV-006"],
  "versions": {
    "terminal": "0.10.1",
    "lapisAppCore": "5f03cec02751fdee51f9221f7dc96735e35abf35"
  },
  "files": [
    "README.md",
    "package.json",
    "pnpm-lock.yaml",
    ".github/dependency-automation/artifact-projection.json",
    ".changeset/desktop-retire-lapis-terminal.md",
    "catalog/COVERAGE.md",
    "scripts/local-dependency-sources.mjs",
    "scripts/main-capabilities.json",
    "scripts/source-audit.mjs",
    "scripts/validation/native-sources.json",
    "src-tauri/Cargo.toml",
    "src-tauri/Cargo.lock",
    "src-tauri/capabilities/main.json",
    "src-tauri/src/host/mod.rs",
    "src-tauri/src/host/terminal/mod.rs",
    "src-tauri/src/host/terminal/commands.rs",
    "src-tauri/src/terminal/policy.rs",
    "src-tauri/tests/terminal_policy.rs",
    "src/lib/terminal/NOTICE.md",
    "tests/desktop/ai-client-tooling.test.mjs",
    "tests/governance/source-audit.test.mjs",
    "spec/src/current/terminal.md",
    "spec/src/current/ai.md",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/current/plugins.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-TERMINAL-011.md"
  ],
  "contractReview": "Desktop no longer registers the lapis-terminal Tauri plugin or links its crate, npm package, session permission set or source pins. Terminal admission, root re-verification, revocation and teardown stay on the per-window app-core client. The launch policy tests cover the legacy preference keys and replaced roots through app-core launch and the start folder. The source audit now refuses the former lapis-terminal link exception.",
  "acceptanceReview": "Strict Clippy passed for both native configurations and all Rust tests passed. A cold services run on the fresh acceptance app with a disposable profile passed the active Terminal lifecycle case: explicit disable and vault return released only admitted shells, and unsupported targets were rejected. The four quarantined Terminal cases ran as a fresh diagnostic on this change and on main 1714c44a with identical results: cancelled close passed. Reload lost the multibyte suffix of NATIVE-café-你好. Vault switch and revoked root stopped at 'The workspace must save the Terminal tab'. They remain quarantined and are unaffected by this change. The other services failures are outside Terminal and were already recorded in E-TERMINAL-009 and E-RETIRE-015: historical AI fixtures without the archive, transcript history and raw development-WebView startup. The ai-client-tooling scenario needs LAPIS_AI_CLIENT_INSTALL_TEST=1 and was not run. Repairing the three quarantined cases is separate follow-up work.",
  "runs": [
    {
      "name": "Governance audits",
      "command": "node --test tests/governance/source-audit.test.mjs tests/governance/ci-prerequisites.test.mjs tests/governance/validation-native.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "30 tests passed."
    },
    {
      "name": "Artifact projection",
      "command": "node --test tests/governance/artifact-projection.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "27 tests passed after the shape refresh."
    },
    {
      "name": "Desktop Terminal and Rex adapters",
      "command": "node --import tsx --test tests/renderer/*terminal*.test.mjs tests/renderer/*rex*.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "13 tests passed."
    },
    {
      "name": "Strict native Clippy, first attempt",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:rust",
      "result": "fail",
      "failures": 1,
      "detail": "An unused terminal policy import remained in host/terminal/mod.rs; removed."
    },
    {
      "name": "Strict native Clippy",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:rust && pnpm check:rust:e2e",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Native Rust tests",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm test:rust",
      "result": "pass",
      "failures": 0,
      "detail": "317 passed, 4 ignored across 72 suites, including terminal_policy and terminal_launch."
    },
    {
      "name": "Cold native services family",
      "command": "LAPIS_DESKTOP_NATIVE_LANE=1 pnpm test:native:macos -- headed --family services",
      "result": "fail",
      "failures": 11,
      "detail": "Feature stage: 11 passed, 10 failed, 11 quarantined. Resource stage: 1 passed, 1 failed. The active Terminal lifecycle case passed. All failures are the previously recorded non-Terminal AI fixture, transcript history and development-WebView cases."
    },
    {
      "name": "Quarantined Terminal diagnostic on this change",
      "command": "LAPIS_DESKTOP_NATIVE_LANE=1 pnpm test:native:macos -- quarantine --cases=terminal-cold-reload,terminal-cancel-close,terminal-vault-switch,terminal-revoked-vault",
      "result": "fail",
      "failures": 3,
      "detail": "1 passed, 3 failed."
    },
    {
      "name": "Quarantined Terminal diagnostic on main 1714c44a",
      "command": "Same diagnostic without this change",
      "result": "fail",
      "failures": 3,
      "detail": "Identical: 1 passed, 3 failed with the same messages."
    }
  ],
  "remaining": []
}
```
