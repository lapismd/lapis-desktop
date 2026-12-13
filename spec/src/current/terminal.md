# Desktop terminal host

Desktop's Terminal requirements are LD-TERM-001 to LD-TERM-003 in
[Desktop plugins and catalog](plugins.md). This chapter owns how the native host
meets them. Verification is in
[Terminal verification](../verification/terminal.md).

## Shared plugin

The bundled `terminal` plugin is the npm `@lapis-notes/lapis-plugin-terminal`
package's `TerminalPlugin`. It supplies the Terminal view, panel, Ghostty
renderer, commands, settings and Rex windows. `src/components/terminal` holds
only `DesktopTerminalPlugin`. That subclass injects Desktop's session client,
creates a fresh host on every plugin load, releases it on trust revocation and
unload, and adopts old data once. If no current data exists, it adopts
`.lapis/plugins/terminal/data.json`. It folds in the retired `rex` plugin's
three window settings from `.lapis/rex.json`. It never overwrites a saved value
and never deletes either file. No standalone `rex` plugin is registered.

`src/lib/terminal/terminal-host.ts` builds one host per App from the shared
command clients. The plain-session client uses `launch: "explicit"`, so a fresh
vault gets no Terminal tab and a restored tab shows Start. It does not forward
the cwd setting. Rex's command client is its `mux`. A new shell first settles
admitted file operations. Both admissions are refused while the workspace is
untrusted or in Safe Mode.

A guarded reload suspends the client: reads stop, closing a view keeps its shell
and both native admissions are released in reload mode. The next renderer
reattaches its restored tabs, replaying from cursor 0. Close, plugin disable and
trust revocation detach held Rex sessions, then release the terminal admission,
which stops only that window's shells. A failed native release stays visible and
is retried without detaching Rex twice.

The shared workspace keeps its shell tabs inside the current Lapis view by
default. Selecting a shell updates the Lapis tab title. Its palette previews a
recorded shortcut alongside its saved bindings. Pressing another combination
updates the preview. Save or Enter confirms the new binding. Font preferences
apply to the terminal renderer. Closing a shell tab stops its own process. With
close confirmation enabled, a second click on the same tab control confirms the
close. Other shells in the view stay active.

## App-core terminal path

Each main-window terminal admission owns one `lapis-app-core` client, and
`desktop_terminal_command` and `desktop_terminal_output` (reads bounded at 1 s)
reach only that client. A create that names a folder is refused. The start
folder comes from the admitted `.lapis/terminal.json`, and app-core resolves the
shell for every create: the preferred absolute executable shell, else `$SHELL`,
the passwd shell or `/bin/sh`, launched with `-l`. The shell inherits only HOME,
USER, LOGNAME, LANG, LC_ALL, LC_CTYPE, TZ, TMPDIR and PATH. When the app has
none of LC_ALL, LC_CTYPE or LANG, as when Finder or launchd starts it, the shell
gets `LC_CTYPE=UTF-8` (`C.UTF-8` off macOS) so its line editor accepts non-ASCII
input. An inherited locale choice is kept. Reload keeps the client of a
suspended admission with the same vault identity. Explicit release, vault
closure, revocation, window destruction and exit detach the client, which stops
only that window's shells.

Closing the last Terminal tab stops its shell (Terminal 0.10.3, LPT-049). The
four native lifecycle cases quarantined by E-CI-036 and E-CI-042 run again
(E-TERMINAL-012).

Desktop registers no `lapis-terminal` Tauri plugin and links no
`lapismd/lapis-terminal` crate or package. A revoked vault root retires the
window's client on the next terminal command.
