# Desktop plugin OAuth adapter

Targeted slice evidence; native acceptance with a real Google sign-in remains
pending.

```json
{
  "id": "E-OAUTH-001",
  "tasks": [],
  "requirements": ["LD-PLUG-005"],
  "revision": "enclosing-change",
  "versions": {
    "node": "24.10.0",
    "pnpm": "10.34.5",
    "api": "0.9.0",
    "tauri": "2.12.4",
    "platform": "macOS ARM64"
  },
  "contractReview": "A plugin may only reach an admitted provider consent page; the redirect is fixed to this host's loopback port, bound before the browser opens, and tokens stay in the plugin Keychain scope through the existing admitted secrets host. No renderer-held token, caller-supplied provider URL or new native permission is added beyond one main-window command.",
  "acceptanceReview": "Cold native acceptance with a configured Google client id: system-browser consent, refresh after expiry and a People API request, plus a full cargo build and clippy where the sibling resources are staged. Compilation and unit checks do not replace it.",
  "files": [
    ".changeset/desktop-plugin-oauth.md",
    ".github/dependency-automation/artifact-projection.json",
    "package.json",
    "scripts/spec-contracts.mjs",
    "spec-validator.config.mjs",
    "pnpm-lock.yaml",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/current/plugin-oauth.md",
    "spec/src/history/E-OAUTH-001.md",
    "spec/src/navigation/current.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification/plugin-oauth.md",
    "src-tauri/src/host/mod.rs",
    "src-tauri/src/host/oauth.rs",
    "src-tauri/src/lib.rs",
    "src-tauri/src/oauth/loopback.rs",
    "src-tauri/src/oauth/mod.rs",
    "src/components/views/Shell.svelte",
    "src/lib/native/plugin-credentials.ts",
    "src/lib/native/plugin-oauth.ts",
    "tests/native/plugin-oauth.test.ts"
  ],
  "result": "pending",
  "remaining": [
    "Native acceptance of a real system-browser Google sign-in, token refresh and People API request with a configured client id.",
    "Full cargo build and clippy: the local checkout lacks the sibling lapis-ai bundle that build.rs requires.",
    "Registry lockfile: the unpublished @lapismd/ai development dependency was set aside during install."
  ],
  "runs": [
    {
      "name": "oauth-rust-isolated",
      "command": "cargo test in a scratch crate containing src-tauri/src/oauth",
      "result": "pass",
      "failures": 0,
      "passed": 4,
      "note": "Consent-URL policy, callback recognition, 404 for other requests and timeout."
    },
    {
      "name": "oauth-renderer",
      "command": "pnpm exec vitest run tests/native/plugin-oauth.test.ts",
      "result": "pass",
      "failures": 0,
      "passed": 3
    },
    {
      "name": "native-build",
      "command": "cargo test --lib oauth",
      "result": "fail",
      "failures": 1,
      "note": "build.rs requires prepared resources (bundled skills, lapis-ai) that this checkout does not stage; not an assertion failure."
    }
  ]
}
```

Desktop adds `@lapis-notes/api` 0.9 and offers Google sign-in to the `contacts`
plugin only when `VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID` is set and the plugin holds
a Keychain approval. The native command accepts only an https consent URL on an
admitted provider host whose redirect is the loopback callback, binds the port
before opening the system browser and returns the redirect URL.
