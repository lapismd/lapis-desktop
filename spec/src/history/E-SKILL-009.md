# Desktop loopback dependency audit refresh

```json
{
  "id": "E-SKILL-009",
  "date": "2026-12-05",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-004", "LD-SKILL-001"],
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "pnpm-lock.yaml",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-02.md"
  ],
  "versions": { "dompurify": "3.5.1", "minimatch": "11.0.10" },
  "contractReview": "Published patch resolutions stay inside the existing dependency ranges. The SDK projection keeps its exact source binding.",
  "acceptanceReview": "The registry-only projection passed frozen lock validation and had zero production findings. Hosted audit of the complete installed graph remains required.",
  "runs": [
    {
      "name": "frozen-registry-lock",
      "command": "pnpm install --lockfile-only --frozen-lockfile --ignore-scripts",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "registry-development-audit",
      "command": "pnpm audit",
      "result": "fail",
      "failures": 4,
      "detail": "Three findings match existing approvals. The new glob finding remains on the WebdriverIO 9 development path."
    }
  ],
  "remaining": [
    "Qualify patched WebdriverIO and the native Tauri service together."
  ]
}
```
