# Background jobs stories follow the Notes workspace

The Notes 0.4.16 workspace shows a job heading only after the job is selected.

```json
{
  "id": "E-OAUTH-004",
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
  "contractReview": "The stories now select the job through its accessible button before asserting its heading; no assertion is removed or loosened and the visible contract is the published workspace behaviour.",
  "acceptanceReview": "The hosted Storybook interaction shard that failed on the missing heading is the acceptance for this change.",
  "files": [
    "catalog/plugins/background-jobs/Settings.stories.ts",
    "spec/src/history/E-OAUTH-004.md",
    "spec/src/navigation/history-01.md"
  ],
  "result": "pending",
  "remaining": [
    "Hosted Storybook interaction shard 2 on the final pushed head."
  ],
  "runs": [
    {
      "name": "hosted-shard-2",
      "command": "ci:storybook-interaction shard 2/4",
      "result": "fail",
      "failures": 2,
      "note": "Local Alerts And Pause and Unavailable Runner failed before the selection step was added."
    }
  ]
}
```

Both stories open Background jobs settings, select Overdue task digest and then
continue unchanged.
