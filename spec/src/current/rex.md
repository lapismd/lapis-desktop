# Desktop Rex sessions

Rex sessions open in Desktop beside its own Terminal. The shared
`@lapis-notes/lapis-plugin-terminal` package supplies the standalone `rex`
plugin, its window, split and pane views, commands and settings. The
lapis-server-owned `lapis_app_core::services::rex` service owns every Rex
operation. Desktop adds only native admission, the local Rex Server's location
and lifecycle. Verification is in [Rex verification](../verification/rex.md).

## Requirements

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-REX-001 | Desktop MUST bundle the shared standalone `rex` plugin beside its own `terminal` plugin and MUST NOT register the shared `terminal` identity. Only the admitted main window of a trusted vault outside Safe Mode MUST reach Rex. Every native call MUST re-verify that vault's physical root, and a failed check MUST detach only that window's held sessions.                        |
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
dialing. The next call retries once the socket exists.

## Renderer boundary

`src/lib/terminal/rex-transport.ts` maps the shared plugin's command transport
onto those commands. It admits the vault before the first call, refuses every
call while the workspace is untrusted or in Safe Mode, and drops a read's late
result after abort. `src/lib/native/native-rex.ts` builds the shared command
client from it. `src/components/terminal/rex-plugin.ts` registers the shared
`TerminalMuxPlugin` with that client and releases it on trust revocation and
unload. Notes composition binds the factory per App, like Terminal, and its
leave coordinator releases Rex in the same reload or close mode.
