# Plugins chapter records the Background jobs story selection

The canonical plugins chapter now states that Background jobs stories select a
job before asserting its detail heading.

```json
{
  "id": "E-OAUTH-005",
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
  "contractReview": "A one-sentence addition to the mapped plugins chapter, reflowed within its existing line budget; no requirement changes.",
  "acceptanceReview": "The hosted Governance spec-first lane and Storybook shard 2 are the acceptance for this change.",
  "files": [
    "spec/src/current/plugins.md",
    "spec/src/history/E-OAUTH-005.md",
    "spec/src/navigation/history-01.md"
  ],
  "result": "pending",
  "remaining": [
    "Hosted Governance and Storybook shard 2 on the final pushed head."
  ],
  "runs": [
    {
      "name": "spec-validate",
      "command": "pnpm exec spec-validator validate",
      "result": "pass",
      "failures": 0
    }
  ]
}
```

The chapter stays at 400 lines.
