# Join owned catalog state and complete portal exit

```json
{
  "id": "E-JOB-016",
  "date": "2026-11-29",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": ["LD-GOV-002", "LD-GOV-004", "LD-CI-001"],
  "files": [
    "catalog/plugins/ai/Models.stories.ts",
    "catalog/plugins/ai/shell/Desktop.stories.ts",
    "catalog/plugins/ai/History.stories.ts",
    "catalog/plugins/ai/LocalConversations.stories.ts",
    "catalog/plugins/repository/FileHistory.stories.ts",
    "catalog/plugins/repository/Restore.stories.ts",
    "catalog/support/ai/AiChatDemo.svelte",
    "spec/src/current/plugins.md",
    "spec/src/current/governance.md",
    "spec/src/navigation/history-01.md",
    "spec/src/current/ai.md",
    "catalog/support/portal-animations.ts",
    "catalog/support/ai/menu-interactions.ts",
    "catalog/support/ai/history-assertions.ts",
    "catalog/support/background/fixture.ts",
    "catalog/plugins/background/Work.stories.ts",
    "catalog/plugins/ai/shell/FollowScope.stories.ts",
    "catalog/plugins/ai/TraceAndScrolling.stories.ts",
    "catalog/support/repository/picker-interactions.ts",
    "spec/src/current/ai-presentation.md",
    "spec/src/current/repository-review.md"
  ],
  "versions": {
    "before": "8f6ba65ccb3070362f5ac109c4fa6f60e4e69f51",
    "nativeBefore": "52089d99668ff38fb6806bde88ff7c18766c6776",
    "api": "0.6.19",
    "workspace": "0.4.12",
    "macOSReceipt": "E-JOB-017"
  },
  "contractReview": "Catalog controls join their own published fixture state before UI observations. Dialog closure retains the original accessible absence assertion and additionally requires actual portal removal and pointer release. Menu gestures reuse the existing geometry/animation/hit-test helper rather than raw synthetic coordinates. No product module, dependency, assertion, numeric timeout, patch or quarantine policy is changed. Portal observations now join their own Web Animations finished/cancelled lifecycle before unchanged removal/pointer assertions. Background command completion joins the existing AiOperations settlement; FollowScope joins its existing owned fixture.ready promise. No new delay, timeout or production extension is introduced. Scroll recovery now joins the transcript native scrollend completion at the bottom before the unchanged latest-message bounds. Revision selection joins the portal render frame and actual entry animation before its original visibility, selection and removal assertions.",
  "acceptanceReview": "The source passes hosted full catalog CI but the first complete Omarchy continuation exposes seven local functional failures. Focused and small-family unmodified passes do not repair those failures and are retained only as ordering diagnostics. Fixture gaps include a direct Settings mutation returning before the Svelte publication, a one-second selector poll instead of the existing owned Notes startup promise, raw menu gestures and closure queries that can precede actual portal exit. These fixture changes strengthen readiness/actionability; the original broad targets and complete 2180-case lane must pass before closing this receipt. The same source native code already passes all12 Linux cases and the actual macOS positive/negative custody journey; this catalog-only slice does not repeat or replace those native receipts.",
  "runs": [
    {
      "name": "Original Omarchy full continuation fails the narrow dark Desktop shell menu",
      "command": "source52089d99; workerdeb9eef0; spec/check/test/build and12 native cases pass; catalog shard1 first three variants134 each pass, narrow/dark133 pass/1 fail: catalog/plugins/ai/shell/Desktop.stories.ts > Desktop; hidden model submenu",
      "result": "fail",
      "passed": 535,
      "failures": 1
    },
    {
      "name": "Isolated shard2 first desktop/light variant retains two pointer-release failures",
      "command": "source8f6ba65c; workerba8db581; pnpm test:storybook -- --shard=2/4; History.stories.ts > Archive Restore Delete and LocalConversations.stories.ts > Supported Modes And Pin",
      "result": "fail",
      "passed": 132,
      "failures": 2
    },
    {
      "name": "Isolated shard4 first desktop/light variant retains four readiness/portal failures",
      "command": "source8f6ba65c; worker004f7cc3; pnpm test:storybook -- --shard=4/4; Models > Settings Harness Model Refresh, FileHistory > Preparing, Restore > Interrupted Restore and Keep Current Files",
      "result": "fail",
      "passed": 147,
      "failures": 4
    },
    {
      "name": "Unmodified four exact cases pass all display variants: nonreproduction only",
      "command": "source8f6ba65c; workera845481d; test:storybook explicit Models/FileHistory/Restore files, -t Settings Harness Model Refresh|Preparing|Interrupted Restore|Keep Current Files",
      "result": "pass",
      "passed": 16,
      "failures": 0
    },
    {
      "name": "Unmodified complete three affected families pass all display variants: ordering diagnostic only",
      "command": "source8f6ba65c; worker651dfad9; test:storybook Models, FileHistory and Restore files, all tests and four display variants",
      "result": "pass",
      "passed": 64,
      "failures": 0
    },
    {
      "name": "Unmodified three additional exact cases pass all variants: nonreproduction only",
      "command": "source8f6ba65c; worker764ffee4; test:storybook Desktop shell, History and LocalConversations files, -t Desktop|Archive Restore Delete|Supported Modes And Pin",
      "result": "pass",
      "passed": 12,
      "failures": 0
    },
    {
      "name": "First focused repair exposes the intentionally hidden History trigger",
      "command": "sourcedcb7796e5e35f66230529b0f1af7e21ff12f4f56; worker7f127059; seven exact cases desktop/light: six pass/one fail. The geometry helper correctly refuses the opacity-zero action; reveal it through actual focus and retain focus/visibility/hit-test assertions",
      "result": "fail",
      "passed": 6,
      "failures": 1
    },
    {
      "name": "Focused History action now reveals through focus and passes every display variant",
      "command": "sourceaf9cd94628d940d79fe1a928e6287648e59c8d7c; worker57cc1563; test:storybook History.stories.ts -t Archive Restore Delete; four actual selected cases pass, original domain and pointer-release assertions retained",
      "result": "pass",
      "passed": 4,
      "failures": 0
    },
    {
      "name": "Source validation rejects duplicated draft evidence fences",
      "command": "sourceff51d99b88a63a3e3c08808cd675d438b753b8b7; worker693a4a67; spec:check stops before other lanes: Evidence needs exactly one JSON metadata block; rewrite the uncommitted draft through an exactly-one-block serializer",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Spec-first requires the mapped AI chapter for AI catalog fixtures",
      "command": "sourcefd5a0682022969d6f36897d8959a7293de41637b; workerece5bc1a; validate, dependency intake, Rust format and mdBook pass; spec-first reports missing current/ai.md, now linked to this fixture contract",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "All seven selected regressions pass in all display variants after fixture changes",
      "command": "sourceff51d99b88a63a3e3c08808cd675d438b753b8b7; workerc6285876; six explicit files with seven-name filter; 28 selected pass, zero failures. Nonmatching file completions are not counted as executed cases",
      "result": "pass",
      "passed": 28,
      "failures": 0
    },
    {
      "name": "Complete six affected story files pass all themes and viewports",
      "command": "same c6285876 worker and source; second invocation removes the test-name filter; 25 cases per variant, 100 passed, zero failed/skipped",
      "result": "pass",
      "passed": 100,
      "failures": 0
    },
    {
      "name": "Complete source qualification passes with corrected evidence and mapped AI chapter",
      "command": "sourceaba6ed515ea98a41f8cfb56e514cb3afce51a51e; workera854a592; spec:check check test build; 980 governance/renderer, 749 TypeScript and301 Rust pass, two existing Rust ignores",
      "result": "pass",
      "counts": {
        "governance": 980,
        "typescript": 749,
        "rust": 301,
        "existingRustIgnored": 2
      },
      "failures": 0
    },
    {
      "name": "First repaired full cohort exposes dark-mode menu-exit and shell-startup joins",
      "command": "source127df8100ae5b636bed0d94d9d11d481c33b02a4; workera07ee15e; full shard4 desktop/light151 and narrow/light151 pass; desktop/dark149 pass and2 fail: Models Settings Harness Model Refresh retains a closed animating portal; FollowScope remains booting before its owned ready promise resolves; narrow/dark not executed",
      "result": "fail",
      "passed": 451,
      "failures": 2
    },
    {
      "name": "Complete first full attempt retains all five dark-mode failures",
      "command": "same127df810 source and four original workers; all light variants1090 pass; desktop/dark540 pass/5 fail across four shards: Work Responsive Startup, LocalConversations Supported Modes And Pin, placements History Bottom Panel, Models Settings Harness Model Refresh and FollowScope; narrow/dark not executed",
      "result": "fail",
      "passed": 1630,
      "failures": 5
    },
    {
      "name": "Five later regressions pass all display variants after operation/portal joins",
      "command": "source2f1cf3e9dc41b889ebab2acf8a52f12779d476ea; workera70ee3e9; five selected names across Work, LocalConversations, placements History, Models and FollowScope; 20 selected cases pass; name-filter exclusions are not qualification",
      "result": "pass",
      "passed": 20,
      "failures": 0
    },
    {
      "name": "Wider affected family exposes an entry animation still running before geometry",
      "command": "same2f1cf3e9 source; workerba56126e; eleven complete files desktop/light43 pass/1 fail: Models Lapis Agent Picker; unchanged running-animation assertion in hoverHarnessControl correctly refuses the still-entering control; remaining variants not executed",
      "result": "fail",
      "passed": 43,
      "failures": 1
    },
    {
      "name": "Full source checks pass the first portal-join source",
      "command": "source2f1cf3e9; workere3608b60; spec:check check test build; actual retained Docker output:980 governance,749 TypeScript,301 Rust pass; two existing Rust ignores",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "Preserve and stop three superseded full shards before requalifying entry joins",
      "command": "same2f1cf3e9 source; workerse6fcd37e/8d09fcb6/54e0968e; all reports and logs copied before owned stop after affected-family failure; no full-cohort pass is claimed",
      "result": "pending",
      "failures": 0
    },
    {
      "name": "Entry-join source check rejects incomplete pending-run metadata",
      "command": "sourceccaee2ab7c7d478d0870af61e6f9d46e42802255; worker5c92e631; spec validation rejects missing required numeric failures in the superseded-run observation; add failures0 while retaining pending result and no full-cohort claim",
      "result": "fail",
      "failures": 1
    },
    {
      "name": "Entry-joined full cohort retains two further UI lifecycle failures",
      "command": "source2447b75f189eca6adb7b5abf031d100b71c1ba38; shards1/2 each536 pass, shard3 desktop/light126 pass and narrow/light125 pass/1 fail TraceAndScrolling Scroll Recovery, remaining252 not executed; shard4 three variants151 each and narrow/dark150 pass/1 fail LivePlugin Operation Cards And Command; no full-cohort pass claimed",
      "result": "fail",
      "passed": 1926,
      "failures": 2
    },
    {
      "name": "Unmodified two later regressions pass every isolated display variant; nonreproduction only",
      "command": "source9b4f1f73; worker24608f56; pnpm test:storybook explicit TraceAndScrolling/LivePlugin files -t Scroll Recovery|Operation Cards And Command; all four variants; retains full-cohort1926 pass/2 fail/252 unexecuted as original failures",
      "result": "pass",
      "passed": 8,
      "failures": 0
    },
    {
      "name": "First full shard also completes unchanged static build",
      "command": "source2447b75f; worker90280623; original result.json verifies test:storybook shard1 and build-storybook status passed, exitCode0",
      "result": "pass",
      "failures": 0
    },
    {
      "name": "First later fixture repair catches an incorrect control assumption",
      "command": "sourceb47f4ecdb57ece4f58be507edd133f21d59ab4d0; worker82453322; exact two-case desktop/light1 pass/1 fail: Scroll Recovery correctly rejects a nonexistent layout-scroll-button ancestor. Actual public ChatNavigation uses root.scrollTo smooth; join its native scrollend instead. Remaining variants unexecuted",
      "result": "fail",
      "passed": 1,
      "failures": 1
    },
    {
      "name": "Corrected scroll and picker lifecycle joins pass every exact selected case",
      "command": "source7f245cf4db3b8a3415bab60a360f76bdebdf0ce3; worker4d32174d; pnpm test:storybook explicit TraceAndScrolling/LivePlugin files -t Scroll Recovery|Operation Cards And Command; four display variants; original message bounds and picker visibility/selection/removal retained",
      "result": "pass",
      "passed": 8,
      "failures": 0
    }
  ],
  "remaining": [
    "Complete follow-up affected-family, full catalog and source validation",
    "Final follow-up hosted checks and normal merge"
  ]
}
```

Failed workers retain input, result, inspect and log archives under the ignored
`preserved-native-qualification-workers-20261129` directory in the Server task
workspace. Every regular file and symlink was verified before removing only
those stopped containers; their images and volumes remain intact. Actual macOS
proof uses the corrected canonical E-JOB-017 receipt; committed E-JOB-015 bytes
remain preserved.
