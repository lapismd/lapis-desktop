# Desktop Rex sessions

Rex sessions open in Desktop's Terminal. The shared
`@lapis-notes/lapis-plugin-terminal` package's `terminal` plugin supplies Rex
windows, split and pane views, commands and settings. The lapis-server-owned
`lapis_app_core::services::rex` service owns every Rex operation. Desktop adds
only native admission, the local Rex Server's location and lifecycle.
Verification is in [Rex verification](../verification/rex.md).

## Requirements

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-REX-001 | Desktop's shared `terminal` plugin MUST own Rex windows through its multiplexer client, and Desktop MUST NOT register a standalone `rex` plugin. Only the admitted main window of a trusted vault outside Safe Mode MUST reach Rex. Every native call MUST re-verify that vault's physical root; a failed check MUST detach only that window's held sessions.                         |
| LD-REX-002 | Rex MUST run through the app-core Rex service, connecting lazily to the local Rex Server socket from `REX_SERVER` or the platform default only once that socket exists. The renderer MUST NOT name a socket, executable or directory. New sessions MUST start at the admitted vault's root and any other requested directory MUST be refused. Each read MUST wait at most one second. |
| LD-REX-003 | Reload MUST suspend the window's Rex admission and keep its held sessions for the reloaded renderer. Plugin disable, vault closure and trust revocation MUST detach that window's held sessions. No Desktop action MUST destroy a Rex session, window or pane except an explicit Rex close command.                                                                                   |

## Native boundary

`src-tauri/src/rex` is service policy: the socket location, the lazily connected
mirror and the vault-root start directory. `host/rex.rs` is the IPC adapter. It
admits one main window per vault through `desktop_rex_admit`, and forwards
`desktop_rex_command`, `desktop_rex_outputs` and `desktop_rex_events` to the
shared service with the window label as its client. `desktop_rex_release`
suspends on reload and detaches otherwise. Each command has one main-window
grant; plugins gain no shell or socket access.

Application exit closes the mirror without touching Rex sessions. A missing Rex
Server leaves the mirror disabled, so `status` reports Rex unavailable without
dialing. The next call retries once the socket exists. When a session attaches,
its view reports whether the negotiated Rex revision supports transferring tabs
between sessions. The requesting Desktop window must hold both sessions.

## Renderer boundary

`src/lib/terminal/rex-transport.ts` maps the shared plugin's command transport
onto those commands. It admits the vault before the first call, refuses every
call while the workspace is untrusted or in Safe Mode, and drops a read's late
result after abort. `src/lib/terminal/terminal-host.ts` builds the shared
command multiplexer client from it and passes that client to Terminal's session
client as `mux`. The bundled `terminal` plugin therefore shows Rex windows,
splits, panes, commands and settings. The host releases Rex in the same reload
or close mode as Terminal. See [Desktop terminal host](terminal.md).
