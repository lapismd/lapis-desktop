# Desktop Terminal on the shared plugin

Desktop's bundled `terminal` plugin becomes the npm
`@lapis-notes/lapis-plugin-terminal` 0.9.0 plugin over the app-core terminal
path from E-TERMINAL-002, with Rex composed in as its multiplexer. The
standalone `rex` registration and Desktop's own Terminal presentation are
removed.

```json
{
  "id": "E-TERMINAL-003",
  "date": "2026-12-12",
  "revision": "enclosing-change",
  "result": "pending",
  "requirements": [
    "LD-TERM-001",
    "LD-TERM-002",
    "LD-TERM-003",
    "LD-PLUG-001",
    "LD-REX-001",
    "LD-REX-003"
  ],
  "versions": {
    "terminalPlugin": "@lapis-notes/lapis-plugin-terminal 0.9.0 (npm; LPT-045 to LPT-048, merged PR #37)",
    "server": "lapis-server 2329b0bf6e50372817e58b6953fbcc2b42e31b1c (unchanged from E-TERMINAL-002)",
    "node": "v24",
    "platform": "macOS ARM64"
  },
  "files": [
    ".github/dependency-automation/artifact-projection.json",
    "catalog/COVERAGE.md",
    "catalog/DESKTOP_STATES.md",
    "catalog/plugins/terminal/Terminal.stories.ts",
    "catalog/support/terminal/TerminalDemo.svelte",
    "catalog/support/terminal/color-checks.ts",
    "catalog/support/terminal/colored-frames.ts",
    "catalog/support/terminal/fixture.ts",
    "catalog/support/terminal/review.ts",
    "package.json",
    "pnpm-lock.yaml",
    "spec-validator.config.mjs",
    "spec/src/current/plugins.md",
    "spec/src/current/rex.md",
    "spec/src/current/terminal.md",
    "spec/src/history/E-TERMINAL-003.md",
    "spec/src/navigation/history-01.md",
    "spec/src/verification/rex.md",
    "spec/src/verification/terminal.md",
    "src/components/terminal/TerminalPanel.svelte",
    "src/components/terminal/register-terminal-settings.ts",
    "src/components/terminal/rex-plugin.ts",
    "src/components/terminal/terminal-plugin.ts",
    "src/components/terminal/terminal-view.ts",
    "src/components/views/NotesWorkspace.svelte",
    "src/components/views/Shell.svelte",
    "src/components/views/notes-bundled-plugins.ts",
    "src/lib/native/native-rex.ts",
    "src/lib/native/native-terminal.ts",
    "src/lib/terminal/NOTICE.md",
    "src/lib/terminal/rex-binding.ts",
    "src/lib/terminal/rex-errors.ts",
    "src/lib/terminal/rex-transport.ts",
    "src/lib/terminal/terminal-binding.ts",
    "src/lib/terminal/terminal-data.ts",
    "src/lib/terminal/terminal-host.ts",
    "src/lib/terminal/terminal-sessions.ts",
    "src/lib/terminal/terminal-settings.ts",
    "src/lib/terminal/terminal-tab.ts",
    "tests/desktop/terminal-lifecycle.test.mjs",
    "tests/renderer/terminal-host.test.mjs",
    "tests/renderer/terminal-preferences.test.mjs",
    "tests/renderer/terminal-sessions.test.mjs"
  ],
  "contractReview": "The bundled terminal plugin is the shared package's TerminalPlugin, subclassed only to inject Desktop's session client, release the window's host on trust revocation and unload, and adopt old data. The host composes createCommandTerminalClient over desktop_terminal_command/desktop_terminal_output with launch explicit and no forwarded cwd, and the Rex createCommandMuxClient as its mux, so no standalone rex plugin is registered. New shells first settle admitted file operations. Reload suspends the client and releases both admissions in reload mode; close detaches Rex, then releases the terminal admission, whose native retirement stops only that window's shells. Legacy .lapis/plugins/terminal/data.json seeds missing data and the retired Rex plugin's three window settings join without overwriting. Desktop's own Terminal panel, view, session coordinator and settings are removed; the AGPL licence and attribution stay with the bundled package.",
  "acceptanceReview": "Renderer tests cover admission gating and retry, transport framing and abort, explicit launch and cwd policy, reload and close ordering, retryable release and data adoption. Twelve Desktop/Terminal stories drive the production native adapter, shared clients and plugin inside NotesWorkspace over an in-memory native host. Cold native acceptance still exercises the lapis-terminal plugin and is moved with its retirement.",
  "runs": [],
  "remaining": [
    "Cold native-window acceptance on the app-core path with a disposable profile, with the lapis-terminal registration retired.",
    "Hosted validation on the pushed revision."
  ]
}
```
