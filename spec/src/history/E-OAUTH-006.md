# Desktop registers the Background jobs view

Notes 0.4.16 moves the job list into a workspace view that the host registers.

```json
{
  "id": "E-OAUTH-006",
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
  "contractReview": "Desktop registers the public app-profile Background jobs view with the same Notes session that registers plugin settings and retires it with them; no native permission, port or policy changes.",
  "acceptanceReview": "Both Background jobs stories pass against the real workspace through the ribbon entry; the hosted Storybook shards are the final proof.",
  "files": [
    "catalog/plugins/background-jobs/Settings.stories.ts",
    "spec/src/history/E-OAUTH-006.md",
    "spec/src/navigation/history-01.md",
    "src/lib/notes/notes-settings.ts"
  ],
  "result": "pass",
  "remaining": [],
  "runs": [
    {
      "name": "background-jobs-stories",
      "command": "vitest run --config vitest.catalog.config.ts --project desktop-catalog catalog/plugins/background-jobs/Settings.stories.ts",
      "result": "pass",
      "failures": 0,
      "passed": 2
    }
  ]
}
```

The view opens from the Background jobs ribbon entry and is disposed with the
settings registrations.
