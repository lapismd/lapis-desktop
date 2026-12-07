# Google consent requests the identity scopes

Notes api 0.10.1 adds provider identity scopes. Desktop asks Google for
`openid email` so the account lookup after consent succeeds.

```json
{
  "id": "E-OAUTH-007",
  "tasks": [],
  "requirements": ["LD-PLUG-005"],
  "revision": "enclosing-change",
  "versions": {
    "node": "24.15.0",
    "pnpm": "10.34.5",
    "api": "0.10.1",
    "designCore": "0.14.0",
    "platform": "macOS ARM64"
  },
  "contractReview": "Desktop sets the public identityScopes field on its Google provider and follows the Notes 0.10 cohort; the plugin's granted scopes, Keychain scope, loopback port and native permissions are unchanged.",
  "acceptanceReview": "The native OAuth test captures the consent URL from the loopback authorizer and finds the contacts scope followed by openid and email; a live Google sign-in remains pending.",
  "files": [
    ".changeset/desktop-oauth-identity-scopes.md",
    ".github/dependency-automation/artifact-projection.json",
    "package.json",
    "pnpm-lock.yaml",
    "spec/src/current/desktop.md",
    "spec/src/current/governance.md",
    "spec/src/current/plugin-oauth.md",
    "spec/src/history/E-OAUTH-007.md",
    "spec/src/navigation/history-01.md",
    "src/lib/native/plugin-oauth.ts",
    "tests/governance/ci-prerequisites.test.mjs",
    "tests/governance/profile-registry.test.mjs",
    "tests/native/plugin-oauth.test.ts"
  ],
  "result": "pass",
  "remaining": [],
  "runs": [
    {
      "name": "plugin-oauth-unit",
      "command": "vitest run tests/native/plugin-oauth.test.ts",
      "result": "pass",
      "failures": 0,
      "passed": 4
    },
    {
      "name": "governance-ranges",
      "command": "node --test tests/governance/ci-prerequisites.test.mjs tests/governance/profile-registry.test.mjs tests/governance/artifact-projection.test.mjs",
      "result": "pass",
      "failures": 0,
      "passed": 37
    }
  ]
}
```

Hosted CI runs the full type, unit and catalog lanes.
