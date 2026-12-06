# Design Core follows the Notes cohort

`@lapis-notes/api` 0.9 and `@lapis-notes/workspace` 0.4.16 require Design Core
0.14, so Desktop moves to that single Design Core release.

```json
{
  "id": "E-OAUTH-003",
  "tasks": [],
  "requirements": ["LD-PLUG-005"],
  "revision": "enclosing-change",
  "versions": {
    "node": "24.10.0",
    "pnpm": "10.34.5",
    "api": "0.9.0",
    "designCore": "0.14.0",
    "platform": "macOS ARM64"
  },
  "contractReview": "Desktop keeps exactly one Design Core in the lockfile and the pinned catalog; the option-source bridge in api 0.9 needs the registry setFallback hook that 0.13.9 lacks, so the stories failed with a missing function before this bump.",
  "acceptanceReview": "The hosted Storybook interaction shards that failed with setFallback is not a function are the acceptance for this change; governance tests pass locally.",
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "spec/src/current/local-dependencies.md",
    "spec/src/history/E-OAUTH-003.md",
    "spec/src/navigation/history-01.md",
    "tests/governance/ci-prerequisites.test.mjs"
  ],
  "result": "pending",
  "remaining": [
    "Hosted Storybook interaction shards on the final pushed head."
  ],
  "runs": [
    {
      "name": "governance-design-core",
      "command": "node --import tsx --test tests/governance/ci-prerequisites.test.mjs tests/governance/profile-registry.test.mjs tests/governance/artifact-projection.test.mjs",
      "result": "pass",
      "failures": 0,
      "passed": 37
    }
  ]
}
```

Desktop now resolves Design Core 0.14.0 for the application and every Notes
package, and the sealed projection descriptor is refreshed for the new shape.
