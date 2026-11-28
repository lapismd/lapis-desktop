# Native Beancount service transport intake

```json
{
  "id": "E-BEAN-001",
  "date": "2026-11-28",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": [
    "LD-BEAN-001",
    "LD-BEAN-002",
    "LD-BEAN-003",
    "LD-DESK-003",
    "LD-SESSION-001",
    "LD-GOV-001",
    "LD-GOV-002"
  ],
  "versions": {
    "desktopParent": "8d5bc14b834a",
    "lapisServerCoreAndProtocol": "d2d9bf6eeecbf5d78a53ddeb79636373fdce660a",
    "node": "26.13.1",
    "pnpm": "10.34.5",
    "rustc": "1.99.0",
    "cargo": "1.99.0"
  },
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "scripts/ci-sources.json",
    "scripts/source-audit.mjs",
    "scripts/spec-contracts.mjs",
    "spec/src/current/ai.md",
    "spec/src/current/beancount.md",
    "spec/src/current/desktop.md",
    "spec/src/current/files.md",
    "spec/src/current/governance.md",
    "spec/src/current/index.md",
    "spec/src/current/local-dependencies.md",
    "spec/src/navigation/current.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification.md",
    "spec-validator.config.mjs",
    "src/lib/native/beancount/beancount.ts",
    "src/lib/notes/notes-session.ts",
    "src-tauri/Cargo.lock",
    "src-tauri/Cargo.toml",
    "src-tauri/build.rs",
    "src-tauri/capabilities/main.json",
    "src-tauri/src/host/mod.rs",
    "src-tauri/src/host/vault/beancount.rs",
    "src-tauri/src/host/vault/mod.rs",
    "src-tauri/src/vault/beancount.rs",
    "src-tauri/src/vault/mod.rs",
    "src-tauri/tests/core_beancount_service.rs",
    "tests/ai/native/notes-session-transport.test.ts",
    "tests/renderer/native-beancount.test.mjs"
  ],
  "contractReview": "Desktop injects the public NativeBeancount port into each admitted Notes session and exposes one named local-main-window Tauri command. The renderer supplies only the opaque admitted session ID and generated request. The host resolves the existing Core client and an explicit executor seam; requests cannot select vault, plugin, credential, secret, root or native-path authority.",
  "acceptanceReview": "Source qualification proves exact renderer frames, transport-loss visibility without replay, main-window capability inventory, admitted Core client reuse, durable duplicate replay and strict normal/e2e Rust lint. It does not qualify a provider, Keychain resolution, installed Beancount plugin, native WebView journey, cold restart, hosted Server, distribution or publication.",
  "runs": [
    {
      "name": "focused Core Beancount service",
      "command": "cargo test --manifest-path src-tauri/Cargo.toml --locked --test core_beancount_service",
      "result": "pass",
      "failures": 0,
      "detail": "Two cases pass: duplicate durable replay executes the provider once, and unknown authority-bearing renderer fields are rejected. The macOS linker retained its existing compact-unwind size warning."
    },
    {
      "name": "renderer Beancount transport",
      "command": "pnpm exec tsx --test tests/renderer/native-beancount.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "Two cases pass for exact typed IPC and one surfaced transport loss with no retry."
    },
    {
      "name": "owned Notes-session transport",
      "command": "pnpm exec vitest run --config vitest.ai.config.mjs tests/ai/native/notes-session-transport.test.ts",
      "result": "pass",
      "failures": 0,
      "detail": "Two cases pass; Beancount shares the injected admitted call with editing and Tasks and never uses the ambient Tauri invoke."
    },
    {
      "name": "renderer types",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:types",
      "result": "pass",
      "failures": 0,
      "detail": "Svelte check reports zero errors and zero warnings."
    },
    {
      "name": "strict normal Rust lint",
      "command": "cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets --locked -- -D warnings",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "strict e2e Rust lint",
      "command": "cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets --features e2e --locked -- -D warnings",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "source ownership",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:architecture && LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check:app-ownership",
      "result": "pass",
      "failures": 0,
      "detail": "Both source-boundary audits pass."
    },
    {
      "name": "spec-first",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm spec:first",
      "result": "pass",
      "failures": 0,
      "detail": "Nineteen protected files map to six updated canonical chapters."
    },
    {
      "name": "aggregate quality",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm check",
      "result": "pass",
      "failures": 0,
      "detail": "Canonical intake, 117-family Storybook parity, seven specification validators, zero renderer diagnostics, strict normal/e2e Rust lint and formatting pass."
    },
    {
      "name": "Server pin and portable native sources",
      "command": "node --import tsx --test tests/governance/native-fixture-portability.test.mjs tests/governance/validation-native.test.mjs",
      "result": "pass",
      "failures": 0,
      "detail": "The hosted source inventory and sealed projection match the Core/Protocol revision consumed by Cargo."
    },
    {
      "name": "aggregate tests before pin repair",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm test",
      "result": "fail",
      "failures": 8,
      "detail": "966 passed, 8 failed and 1 skipped. Two failures exposed the stale hosted Server pin/projection and pass after repair. Six unchanged governance fixtures remain environment/tooling failures outside Beancount."
    },
    {
      "name": "isolated unchanged aggregate failures",
      "command": "node --import tsx --test tests/governance/archive-hook-relocation.test.mjs tests/governance/ci-tool-artifact.test.mjs tests/governance/dependency-note-consumption.test.mjs tests/governance/projected-audit-context.test.mjs tests/governance/refresh-local-dependencies.test.mjs tests/governance/release-context.test.mjs",
      "result": "fail",
      "failures": 6,
      "detail": "24 cases pass and six unchanged fixtures fail: unsupported pnpm --pnpmfile, raw Git in this JJ workspace, three macOS temporary-root containment cases and one validator refresh expectation. No Beancount, renderer transport or native service case fails."
    },
    {
      "name": "incorrect mixed renderer runner",
      "command": "pnpm exec tsx --test tests/renderer/native-beancount.test.mjs tests/ai/native/notes-session-transport.test.ts",
      "result": "fail",
      "failures": 1,
      "detail": "The direct Node runner cannot load the Svelte dependency graph used by the existing Vitest suite. The repository-owned Vitest and renderer commands pass separately."
    },
    {
      "name": "initial spec-first",
      "command": "LAPIS_DESKTOP_VALIDATION_RUNTIME=native pnpm spec:first",
      "result": "fail",
      "failures": 1,
      "detail": "The new Beancount chapter was absent from the canonical chapter registry and overlapping AI, Desktop and Files contracts were unchanged. The registry and all owning chapters were updated before the passing rerun."
    },
    {
      "name": "initial strict normal Rust lint",
      "command": "cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets --locked -- -D warnings",
      "result": "fail",
      "failures": 2,
      "detail": "Rust 1.99 rejected two inherited needless returns in the macOS credential adapter. The behavior-preserving cleanup is committed separately as 256a262b; strict normal and e2e reruns pass."
    }
  ],
  "remaining": [
    "The root test lane retains six unrelated governance fixture failures under this JJ/macOS/pnpm environment; their unchanged ownership and exact diagnostics are recorded above.",
    "Bind the executor to vault- and plugin-scoped Keychain resolution and implement Lunch Flow, Monzo and Starling provider operations.",
    "Persist the full settings, checkpoint, transaction, review, ledger-mutation and receipt records and qualify cold restart, rotation, isolation, stale writes, interruption and database rebuild.",
    "Qualify the installed Beancount plugin in the actual Desktop WebView, then adopt and qualify the shared service on hosted Server.",
    "Retain distribution, registry publication and human visual approval as separate gates."
  ]
}
```

This evidence advances LD-BEAN-001 and LD-BEAN-002 only to source-qualified
Partial status. The fail-closed executor seam is not provider or credential
qualification, and no external bank, user credential or installed application
was used.
