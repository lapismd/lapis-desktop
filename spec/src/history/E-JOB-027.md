# Bind full qualification to checked source

```json
{
  "id": "E-JOB-027",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-003", "LD-CAT-003"],
  "files": ["spec/src/navigation/history-01.md"],
  "versions": {
    "desktop": "202611.29.0-rc.1",
    "api": "0.6.19",
    "workspace": "0.4.12",
    "checkedParent": "1a74b5d956661a43b6a4d4e8b9c36c1bfbb77fa5"
  },
  "contractReview": "Runtime code, dependencies and the repaired story are unchanged. This qualification-only supplement binds existing full workflow comparison to its already checked first parent, preserving all source history and branch protections. No CI planner, check status, deadline or assertion is changed.",
  "acceptanceReview": "PR75 head1a74 passes all selected hosted checks and local source/family acceptance, but branch protection independently requires both named Native Linux matrix contexts. Change-based CI skipped that matrix and emitted only its unexpanded name. Existing full CI must actually build both targets. Manual CI uses fetched first-parent ancestry; this nonempty evidence child supplies the already checked integrated parent as its comparison instead of the earlier unintegrated ancestor.",
  "runs": [
    {
      "name": "Selected exact-head checks and local acceptance pass",
      "command": "CI46288986264 on1a74 all selected checks pass; Omarchy worker14e85612 fullsource and b6cdfccc116coldfamily pass",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Normal merge remains blocked by missing required native contexts",
      "command": "GitHub required_status_checks onmain requires Native Linux(x86_64-unknown-linux-gnu) and Native Linux(aarch64-unknown-linux-gnu); head1a74 onlyhas skipped unexpandedmatrixcontext; normal merge refused; protections preserved",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Actual full qualification on unchanged runtime inputs",
      "command": "Existing CI workflow_dispatch full=true notification_acceptance=false on this exact head; no native OS acceptance replay requested",
      "result": "pending",
      "failures": 0
    }
  ],
  "remaining": [
    "Both actual required native matrix contexts and full-CI aggregation, then normal merge"
  ]
}
```
