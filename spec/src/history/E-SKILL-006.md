# Desktop loopback release metadata

```json
{
  "id": "E-SKILL-006",
  "date": "2026-12-05",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-SKILL-001", "LD-GOV-004"],
  "files": [
    ".changeset/desktop-loopback-plugin-skills.md",
    "spec/src/current/files.md",
    "spec/src/current/skills.md",
    "spec/src/navigation/history-02.md"
  ],
  "versions": {
    "desktop": "202612.3.0-rc.1",
    "core": "6a11bc3f1903352e2f88ae90cfc662424ff7768f"
  },
  "contractReview": "The Changeset describes the Desktop loopback feature. The skill requirement retains its existing scope.",
  "acceptanceReview": "The four Linux listener tests in E-SKILL-005 qualify the listener behavior. This change supplies release metadata and formats the owning chapter.",
  "runs": [
    {
      "name": "loopback-release-metadata-format",
      "command": "prettier --check spec/src/current/files.md spec/src/current/skills.md spec/src/navigation/history-02.md .changeset/desktop-loopback-plugin-skills.md",
      "result": "pass",
      "failures": 0
    }
  ],
  "remaining": [
    "Hosted dependency audits and packaged Desktop qualification remain pending."
  ]
}
```
