# Desktop Changesets version intent

```json
{
  "id": "E-RELEASE-040",
  "date": "2026-12-13",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-REL-001", "LD-REL-004"],
  "files": [
    "package.json",
    ".github/dependency-automation/artifact-projection.json",
    "CHANGELOG.md",
    "src-tauri/Cargo.toml",
    "src-tauri/Cargo.lock",
    "src-tauri/tauri.conf.json",
    "src-tauri/tauri.preview.conf.json",
    "spec/src/current/desktop.md",
    "spec/src/current/distribution.md",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md",
    "spec/src/history/E-RELEASE-040.md",
    ".changeset/desktop-loopback-plugin-skills.md",
    ".changeset/desktop-macos-keychain-clippy.md",
    ".changeset/desktop-oauth-identity-scopes.md",
    ".changeset/desktop-plugin-oauth.md",
    ".changeset/desktop-rex-sessions.md",
    ".changeset/desktop-shared-terminal.md",
    ".changeset/desktop-signed-plugin-operations.md",
    ".changeset/desktop-terminal-app-core.md"
  ],
  "contractReview": "Changesets consumes reviewed Desktop release notes and advances the UTC calendar preview: a new date starts rc.1 and the same date increments rc.N. Package, Cargo, lock and Tauri public versions stay synchronized, mapped governance and distribution chapters carry the same pending intent, and the numeric Apple bundle version advances independently; no npm package or stable cutover is authorized.",
  "acceptanceReview": "Version preparation is not release acceptance. Full exact-source CI, candidate packaging, native Linux Homebrew qualification and immutable-publication verification must pass after this PR merges.",
  "runs": [
    {
      "name": "Changesets preview version preparation",
      "command": "node scripts/release/version-pr.mjs",
      "result": "pass",
      "failures": 0
    }
  ],
  "versions": {
    "node": "24.15.0",
    "changesets": "3.0.3",
    "candidate": "202612.13.0-rc.1",
    "macOSBundle": "2026.31.10"
  },
  "remaining": [
    "Full exact-source CI and candidate/native installation qualification",
    "Verified GitHub publication and generated Homebrew update"
  ]
}
```
