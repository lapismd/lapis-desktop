# Desktop terminal host

Desktop's Terminal requirements are LD-TERM-001 to LD-TERM-003 in
[Desktop plugins and catalog](plugins.md). This chapter owns how the native host
meets them. Verification is in
[Terminal verification](../verification/terminal.md).

## Current host

Terminal uses public `@lapismd/terminal` exports and its Rust plugin.
E-CI-011/013 pin ordered frames and remount delivery; npm intake remains
pending. Native policy verifies admitted shell/cwd settings, executables and
physical-vault cwd; the renderer sends opaque target/request IDs.

App-owned sessions separate detach and close. Guarded reload suspends admission
and reconnects the same process; cold restart never launches shells. Plugin
disable, vault return and trust revocation release only their window admission;
the public plugin owns exit cleanup.

After successful scoped host release, close treats typed stale-handle `denied`
as resolved. Reload, other errors and failed release still block (E-CI-013).

Terminal settings use the public controlled plugin-settings definition: plugin
data owns shell/cwd values, subscription cleanup follows plugin disable and the
workspace does not create a second application-configuration writer. New-shell
commands drain admitted data operations before reading native launch policy.

## App-core terminal path

The shared-plugin migration adds a second native path beside that plugin. Each
main-window terminal admission owns one `lapis-app-core` client, and
`desktop_terminal_command` and `desktop_terminal_output` (reads bounded at 1 s)
reach only that client. A create that names a folder is refused. The start
folder comes from the admitted `.lapis/terminal.json`, and app-core resolves the
shell for every create: the preferred absolute executable shell, else `$SHELL`,
the passwd shell or `/bin/sh`, launched with `-l`. The shell inherits only HOME,
USER, LOGNAME, LANG, LC_ALL, LC_CTYPE, TZ, TMPDIR and PATH. Reload keeps the
client of a suspended admission with the same vault identity. Explicit release,
vault closure, revocation, window destruction and exit detach the client, which
stops only that window's shells.
