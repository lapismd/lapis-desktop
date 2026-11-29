# E-JOB-011 — Native bank-network acceptance

```json
{
  "id": "E-JOB-011",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": [
    "LD-JOB-006",
    "LD-JOB-007",
    "LD-JOB-008",
    "LD-CI-001",
    "LD-GOV-004"
  ],
  "files": [
    "package.json",
    "pnpm-lock.yaml",
    ".github/dependency-automation/artifact-projection.json",
    "scripts/job-network-acceptance.mjs",
    "scripts/macos-native-lanes.mjs",
    "scripts/native-family-inventory.json",
    "scripts/plugin-jobs-native-tests.mjs",
    "tests/desktop/background-network.test.mjs",
    "tests/governance/native-families.test.mjs",
    "spec/src/current/background.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/navigation/history-01.md",
    "spec/src/current/governance.md",
    "spec/src/current/desktop.md",
    "spec/src/current/native-acceptance.md",
    "spec/src/current/ci.md",
    "spec/src/verification/background-jobs.md",
    "spec/src/backlog.md",
    "tests/governance/ci-prerequisites.test.mjs",
    "tests/governance/profile-registry.test.mjs",
    "tests/governance/validation.test.mjs",
    "tests/governance/native-lane-defaults.test.mjs"
  ],
  "versions": {
    "api": "0.6.18",
    "workspace": "0.4.12",
    "portableCandidate": "54a23c9f59a1f362c16bcf1ffebbd4b2bbdf7298",
    "coreSource": "6a674baa2d98da6cfc4b4b21a7eb160e120bb321",
    "qualifiedRegistrySource": "76709ab8ec33273e33c59df1a04ffa8fd9103972"
  },
  "contractReview": "Native bank acceptance must retain accepted HTTP across window closure, cold ownership and persisted cursor/import state, opaque credential rotation/removal, redacted snapshots and noninteractive unavailable custody. Linux uses the real GTK/WebKit host; macOS uses a verified dedicated bundle and isolated Keychain namespace. Released SDK bytes and final merged Server pins remain independent prerequisites.",
  "acceptanceReview": "Earlier old-SDK macOS attempts failed readiness, and all failed source/tooling/native attempts remain below. Released API0.6.18/Workspace0.4.12 source 76709ab8 now passes frozen registry-consumer check, test, build, specification, all four catalog shards and static Storybook build: 979 governance/renderer cases, 749 TypeScript cases, 297 Rust cases with two existing ignores, and 2180 catalog interaction/accessibility cases; zero failures. Normal/e2e strict Clippy and formatting pass. The final source differs only in this receipt and the native test leaf. The corrected native leaf passes one actual GTK/WebKit synthetic-bank journey with zero failures on the verified unchanged production binary: accepted HTTP survives window closure; both explicit Quit processes exit normally; cold runner, cursor/import state and unsupported custody refusal are checked. The first draft used window Close for cold setup; the next clicked a hidden launcher after automatic restore and admitted twice, causing an AI conflict. The corrected leaf selects explicit Quit, requires a visible picker and exactly one admission per process. No API or AI production change, assertion relaxation, timeout increase or SDK archive overlay is used. Final merged-Core Linux-family and macOS Keychain acceptance remain required.",
  "runs": [
    {
      "name": "Native family and scope collection: 15 passed",
      "command": "node --test tests/governance/native-families.test.mjs tests/governance/native-scope-inventory.test.mjs (Omarchy source tooling snapshot)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Native opt-in/default policy: five passed",
      "command": "node --test tests/governance/native-lane-defaults.test.mjs (Omarchy source tooling snapshot)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Architecture and App ownership source audits",
      "command": "node scripts/source-audit.mjs; node scripts/source-audit.mjs --app-only (Omarchy)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Three retained old-SDK macOS readiness failures",
      "command": "draft background-network native acceptance using artifact 46187811956",
      "result": "fail",
      "failures": 3
    },
    {
      "name": "Expanded tooling: 15 passed; portability module could not load",
      "command": "node --test notification-acceptance.test.mjs ci-selection.test.mjs native-fixture-portability.test.mjs (minimal tooling snapshot)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Memory workspace setup: permissions and nested checkout failures before tests",
      "command": "remote memory qualification containers 2066aa08 and 14c154e8",
      "result": "fail",
      "failures": 2
    },
    {
      "name": "Canonical preflight: metadata block, navigation and chapter size diagnostics",
      "command": "remote memory qualification source 54a23c9f container a5dfad73",
      "result": "fail",
      "failures": 3
    },
    {
      "name": "First full registry consumer test lane: 975 passed, three stale inventory/cohort assertions failed",
      "command": "node --import tsx --test tests/governance/*.test.mjs tests/renderer/*.test.mjs (source 47fb2ba0, container 701553fd)",
      "result": "fail",
      "failures": 3
    },
    {
      "name": "Exact registry regressions repaired: 35 passed",
      "command": "node --test tests/governance/ci-prerequisites.test.mjs tests/governance/profile-registry.test.mjs tests/governance/validation.test.mjs (b8a98248)",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Full check refused oversized validation test file",
      "command": "pnpm check (b8a98248)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Fresh Linux bank fetch completed detached; cold setup used Close instead of explicit Quit",
      "command": "node scripts/plugin-jobs-native-tests.mjs --test-name-pattern=^native network jobs (source 76709ab8, Omarchy worker 77b00799)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Explicit Quit reached cold runner/cursor restoration and unsupported custody; hidden launcher caused duplicate admission and AI conflict",
      "command": "Exact candidate leaf 3fa6eabd with verified unchanged production binary 76709ab8 (Omarchy)",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Visible picker and exactly one admission: actual GTK bank journey passed",
      "command": "Exact candidate leaf e0b210b6 with verified unchanged production binary 76709ab8 (Omarchy); desktop-native-bank-visible-repair.log",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Full frozen registry consumer: 979 governance/renderer, 749 TypeScript, 297 Rust with two existing ignores, and 2180 catalog cases passed",
      "command": "check, test, build, spec:check, test:storybook shards 1-4, build-storybook; source 76709ab8, Omarchy worker 77b00799",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Final native test leaf and checkpoint: formatting, 553 evidence records and canonical specification passed",
      "command": "format:check, check:evidence, spec:check; source 632bf902, Omarchy worker 256302dd",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": [
    "Fresh complete Linux native family with final merged Server pins",
    "Fresh verified macOS Keychain bank journey",
    "Final merged Server Core/Protocol source identity"
  ]
}
```

Status: registry-consumer source and full catalog qualification passed; final
merged-Core Linux-family and macOS custody acceptance remain pending.

The synthetic provider case covers an accepted request across window closure,
cold runner identity, cursor/import state, credential rotation/removal and
snapshot/journal redaction. On macOS it also checks a task-only Keychain ACL
fixture returns unavailable without interaction and removes only that entry.
Linux retains the real native application and ordinary headed Workspace family;
macOS has a separate explicit `job-network` adapter lane and verified isolated
bundle. These local macOS results cannot qualify hosted or release parity.

The earlier ignored draft failed workspace readiness on three actual macOS
attempts with
`Load configured core plugins: Invalid native background jobs response`. Those
attempts used the hosted 7979ec7b application artifact and registry API 0.6.16;
credential operations were never reached. The released API/Workspace consumer
and full source qualification now pass; final merged-Core native receipts remain
pending. No deadlines or assertions are relaxed by the prepared scenario.

Collection checks on Omarchy passed all 15 family/scope cases and all five
native-lane/default-policy cases. Architecture and App-ownership source audits
also passed. Syntax checking passed for the new native case. These checks use a
source-only tooling snapshot and do not qualify the native application. The
evidence checker requires the complete Jujutsu snapshot and remains part of the
final registry-consumer qualification.

An expanded source-only governance attempt passed 15 CI-selection/notification
cases but could not collect native-fixture portability: the minimal snapshot had
no installed `@lapismd/jj-history` prerequisite (one module-load failure). That
file must run again in the complete frozen registry-consumer environment; no
fixture assertion or dependency requirement is bypassed.
