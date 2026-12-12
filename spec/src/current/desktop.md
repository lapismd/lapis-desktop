# Desktop shell and CI — [Native plugin calls](background.md)

LD-GOV-002 early process modes MUST reject extra arguments and bypass host/UI
initialization. The [one-read credential child](background.md) retains bounded
private-pipe custody, same-code parent authentication and foreground Keychain
policy ([E-JOB-013](../history/E-JOB-013.md)).

[E-JOB-012](../history/E-JOB-012.md) binds the fresh native bank family to one
Core/Protocol/Content/CLI and fixture source. Accept it only once that immutable
Core commit is verified on merged Server main.

[Sync](lapis-sync.md) scopes, calls and bounded observations MUST retain native
admission. Sync is disabled. Leave MUST prepare Sync before writer teardown,
unfence on refusal and await detach.

[Adapters](ai-adapter.md): E-CORE-025/027. LD-FILE-002/003: watch after
metadata/views, drain on leave, resume on failure. [Navigation](navigation.md),
[plugins](plugins.md), [history](repository.md), [mobile](mobile-layout.md),
[app and loopback skills](skills.md). Loopback and Tasks share merged
Core/Protocol pins.

Desktop exposes scoped plugin credentials through the main window and its
admitted vault session. The [credential contract](repository-remotes.md) defines
approval, OS storage and OAuth; macOS Clippy checks its Keychain adapter. Notes
gets the adapter from its workspace; release revokes its leases.

Native admission, fixture, installed-plugin and prior quarantine boundaries
remain in [native acceptance](native-acceptance.md).

[E-JOB-011](../history/E-JOB-011.md) owns the actual bank-network window-close
and cold-reopen case under [background jobs](background.md). It checks saved
cursor use and import state before a resumed request; Keychain proof remains a
separately identified macOS adapter gate.

## Requirements

| ID             | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-DESK-001    | The desktop MUST display Lapis branding and the public Design Core Lapis theme in a bundled Svelte renderer. The first renderer screen MUST use shared branded progress before importing the full shell, followed by ready content or an accessible failure.                                                                                                                                                                                    |
| LD-DESK-002    | macOS MUST retain native close, minimize and fullscreen controls, vertically centered in the 40px top tab strip, in an overlay window with no visible title. Workspace tabs and sidebar tabs MUST meet the top edge with no application title or toolbar above them. Public window-control tokens MUST reserve native-control clearance, and declared background regions MUST use Tauri HTML dragging while interactive controls remain usable. |
| LD-DESK-003    | Native IPC MUST grant only named shell, admitted vault and [scoped AI operations](ai-queue.md) plus drag/zoom to the local main window. External navigation, generic filesystem, arbitrary process launch and remote capability grants MUST remain denied.                                                                                                                                                                                      |
| LD-DESK-004    | The shell MUST persist window geometry in its separate application profile, provide normal native application/edit/window menus, and support cold close and relaunch without leaving an owned process behind.                                                                                                                                                                                                                                   |
| LD-DESK-005    | Native acceptance MUST exercise the actual macOS WebView, resizing, window movement, close, and relaunch using isolated test state. Automation plugins, permissions and frontend hooks MUST be absent from normal bundles.                                                                                                                                                                                                                      |
| LD-HOST-001    | The desktop MUST consume the shared API through public package exports, identify its runtime as `tauri-desktop`, and use the shared `.lapis` state default. Migration acceptance MUST use verified source-owned pnpm archives until publication at the final release gate.                                                                                                                                                                      |
| LD-VAULT-001   | Open and Create MUST use a native picker; Create MUST select the new folder destination. Cancellation MUST leave the current selection and recent profiles unchanged. Create MUST validate a single folder name and reject existing destinations without overwriting them.                                                                                                                                                                      |
| LD-VAULT-002   | Recent vault profiles MUST live in the separate native application profile and reopen only by a host-owned profile ID. Missing or changed physical roots MUST report failure inside the shared vault chooser body without silently selecting another folder or mounting chrome above that chooser.                                                                                                                                              |
| LD-VAULT-003   | Filesystem commands MUST require a live host-issued admission and relative vault paths. Absolute paths, parent traversal, symlink escape, and operations after close MUST reject. Directory handles MUST enforce containment during operations, including concurrent symlink substitution.                                                                                                                                                      |
| LD-VAULT-004   | Text and binary writes MUST stage in the destination directory, flush the staged file, and atomically replace the destination. Failed or interrupted staging MUST preserve the previous complete destination. Permission and encoding failures MUST remain observable.                                                                                                                                                                          |
| LD-VAULT-005   | Attachment URLs MUST use revocable, unguessable admission tokens and the contained native resource handler. Responses MUST have explicit media types, no-store and nosniff headers; executable document types, arbitrary file URLs, traversal, and closed admissions MUST remain unavailable.                                                                                                                                                   |
| LD-VAULT-006   | The launcher MUST compose Workspace's public `DesktopVaultLauncher` with Tauri picker/profile/appearance adapters, retaining branding, Create New Vault, Open Vault, search and in-body errors. Selection MUST open Notes directly. Returning MUST close the Notes owner/admission before another selection. Native acceptance MUST preserve bounded listing, cancellation, collision and byte integrity in isolated real folders.              |
| LD-VAULT-007   | The shared chooser MUST expose its existing close button after leaving a ready vault. Activating it MUST reopen that vault through host-owned profile admission and restore its saved layout. Picker cancellation MUST preserve the return route.                                                                                                                                                                                               |
| LD-DB-001      | Tauri databases MUST use pinned in-process shared Rust services and host-owned profile paths. Opening MUST require a live vault admission; renderer payloads MUST NOT select database or model paths. Unknown, closed or mismatched connection authority MUST reject. Multiple admitted clients of one vault MUST share its existing service owner.                                                                                             |
| LD-DB-002      | Accepted database operations MUST serialize at the shared worker. Conditional metadata transactions MUST commit atomically and publish no failed writes. Closing a view MUST fence its calls and dispose observation without closing shared storage. Explicit vault close and Quit MUST drain accepted work and preserve committed data, independently of response consumption.                                                                 |
| LD-DB-003      | Desktop MUST adapt the public AppDatabase through Rust-generated high-level call, value and change types, retaining its complete method catalogue and explicit undefined/null arguments and replies. The actual packed provider MUST pass native schema, operation and restart qualification before selection. Renderer SQL and a duplicate JavaScript database engine MUST NOT remain selected.                                                |
| LD-DB-004      | Renderer database requests MUST NOT expose SQL, database paths, filesystem functions or transaction-control authority. Native argument validation MUST reject unknown methods, extra fields, more than four arguments and messages over 32 MiB before mutation. Shared native changes MUST be bounded, scoped and disposable; lag MUST trigger a complete refresh before incremental delivery resumes.                                          |
| LD-SESSION-001 | Each Notes session MUST construct one explicitly owned App with an injected direct native Turso provider. It MUST use the shared .lapis state default and public plugin/workspace packages. The compatibility lease MUST span plugin loading through complete owned teardown.                                                                                                                                                                   |
| LD-SESSION-002 | M3 MUST prove a real seeded vault in the actual WebView: open a note, edit and save it to disk, display a local attachment, close the database and reopen successfully. Browser mocks or an in-memory database MUST NOT qualify that gate.                                                                                                                                                                                                      |
| LD-LIFE-001    | Close, Quit, reload and returning to vaults MUST protect registered writers and await pending note and layout persistence before destructive teardown. Persistence failure MUST leave the owned session available and surface the recoverable error through Problems with a transient notification; it MUST NOT mount chrome above WorkspaceShell.                                                                                              |
| LD-LIFE-002    | Native close and Quit MUST wait for a correlated renderer acknowledgement; duplicate requests MUST share one operation. Failure MUST cancel that request and allow explicit retry; a reload pressed while its failed acknowledgement remains pending MUST run after cancellation. A timeout MUST NOT approve exit; successful reload MUST discard queued duplicates; all reloads use the same save and teardown boundary.                       |
| LD-LIFE-003    | The native profile MUST remember the initialized Notes vault separately from folder admissions. Cold startup and reload MUST restore that physical vault and saved layout. Returning to vaults MUST clear the active Notes preference. Failed restoration MUST show the error inside the shared vault chooser body and preserve the recovery route.                                                                                             |
| LD-LIFE-004    | External file edits MUST NOT silently overwrite dirty editor content or be overwritten by a later dirty save. Conflicts MUST remain observable and preserve both the current buffer and external file until an explicit resolution.                                                                                                                                                                                                             |
| LD-LIFE-005    | Repeated vault switching MUST release the old workspace, plugins, metadata, editing sessions, compatibility lease, database and subscriptions before admitting another Notes owner.                                                                                                                                                                                                                                                             |
| LD-LIFE-006    | Native conditional text writes MUST compare exact expected bytes or expected absence before replacement and recheck after staging. An observed regular-file mismatch MUST preserve the current destination and return ECONFLICT. Conditional operations MUST retain admitted-root containment, size limits, metadata handling and staged atomic replacement.                                                                                    |
| LD-LIFE-007    | Every enabled Notes file writer MUST participate in the owning App's flush, protection and conflict lifecycle, including pending, failed and retired writes. Qualification MUST cover both API text editors and editable Markdown previews in the initial profile.                                                                                                                                                                              |
| LD-LIFE-008    | Explicit Core editing selection MUST bind the owning App to native editing intents on its existing admitted vault client. Interactive editors and editable previews MUST acquire before input; noninteractive state MUST use operation-scoped ownership. Existing conditional persistence and native foreign-writer fences MUST remain authoritative. Renderer editing remains the default until its cutover gate.                              |
| LD-LIFE-009    | Before entering protected workspace teardown, the host MUST run the public native-recovery preflight outside the writer guard. Unresolved retained claims or local admission issues MUST refuse leave while preserving the same App, Problems actions, mounted views and recoverable buffers. Observation MUST NOT discard claims or retry content mutations.                                                                                   |
| LD-SESSION-003 | Native Notes startup MUST reuse the Deno branded DesktopWorkspaceStartup from the public Workspace package with accessible progress, real phase statuses and current plugin detail. Restoration and storage opening MUST expose progress before the session mounts. Failure MUST retain its failed phase and a route back to vaults. Successful startup MUST remove the progress surface without adding content above workspace tabs.           |
| LD-SESSION-004 | Notes startup MUST load existing hotkey overrides through the public owned CommandManager before presenting workspace commands. Cold restoration MUST preserve those bindings.                                                                                                                                                                                                                                                                  |
| LD-REC-001     | Startup failure MUST retain the failed phase, complete message and stack, copyable diagnostic, Retry, vault management, optional-plugin disablement, layout skip and explicit saved-layout reset actions. Retry MUST finish owned teardown before creating a fresh App for the admitted vault.                                                                                                                                                  |
| LD-REC-002     | Safe Mode MUST use session-scoped AppSafeModeState across renderer reloads without changing saved configuration merely by entering recovery. Its shared banner MUST describe restrictions, offer metadata and Search rebuilds and a normal restart that clears recovery. Unavailable community and notebook controls MUST remain absent.                                                                                                        |

Lapis Notes Preview uses `com.lapismd.lapis-desktop.preview`. Vite binds
loopback on port 1431. Production loads bundled assets through Tauri's local
application protocol and permits no network connection except native IPC.

## Source organization

`src/main.ts` mounts shared progress through `src/lib/desktop/launch.ts` before
lazily importing `bootstrap.ts`. The e2e entry shares this sequence. Components
and logic group by feature under `src/components` and `src/lib`; adapters stay
independent of Notes orchestration and local UI. Global host CSS lives in
`src/styles`; component styles stay scoped. Use direct relative imports and
avoid catch-all helpers.

Only `main.rs` and `lib.rs` remain at `src-tauri/src` root. Features own
reusable services; `host` owns Tauri adapters. `acceptance` compiles only with
the existing debug e2e gate. The library forbids unsafe code; the binary denies
it except its audited macOS chrome module. `AGENTS.md` defines the layout;
architecture checks reject root implementations. Moves preserve permissions,
state, registration and milestone gates.

## Native shell presentation

Use public Tauri overlay configuration and native menus. Native-pointer access
is limited to the macOS control-layout helper described below. Glass, other
platform-pointer interop and user documents remain later work; see
[windows](windows.md). Closing the only window exits this shell;
unsaved-document coordination precedes document-editing qualification in M4.

The Notes workspace fills the native content area. Its existing 40px tab strips
start at the top edge; no application title or session toolbar precedes them.
The native title stays hidden. The configured native inset is 16,26 logical
pixels, and the control centers stay at y=20 in the 40px tabs. A macOS-only
helper retains native button geometry and hover tracking after AppKit relayout.
It borrows the live NSWindow only inside Tauri's main-thread callback or the
window's own update notification. Each window's observer retires on destruction,
with a reentrancy guard and no polling or stored raw pointers. Native interop,
including related script isolation, stays there. No HTML traffic lights or tab
transforms are added. Host CSS maps the Deno shell's 65px main-pane and 80px
sidebar clearances through public Design Core window-control tokens, subtracting
the ribbon width where appropriate. Expanded and collapsed sidebar states keep
their controls clear without shifting tabs vertically.

The host maps shared `data-desktop-drag-region` backgrounds to Tauri's
`data-tauri-drag-region="deep"`, excluding explicit `false` controls. It tracks
mounted/reconfigured regions and releases its observer on teardown. Tauri owns
native movement and double-click zoom; launcher controls remain excluded.
`dragDropEnabled` MUST be false so HTML workspace tab drops reach WebKit. Main
and related windows inherit this policy; native file-drop events have no
consumer. Back to vaults and Mod+R retain guarded leave/reload. Recovery stays
below the top-edge tabs.

The private `shell_info` command reports runtime, platform, process identity and
application version. `shell_ready` acknowledges renderer readiness. Native
state, rather than a DOM marker alone, confirms that handshake. These commands
confer no vault or process authority.

Native acceptance launches its separately identified macOS application bundle
and brings the real WebView forward before interactions. Hidden WebKit cannot
qualify menu completion. Focus permission belongs only to the e2e capability;
ordinary bundles keep their grants.

Startup reads public API `path`/`runtime` entrypoints without loading optional
database or model services.

Native e2e uses separate config/profile, never an ordinary bundle; browser/Rust
cannot replace WebView. Builds reject catalog imports and retain one main
landmark. Producers share the verified dev-origin HTTP binary; clean consumers
reuse it outside the deadline. Changed-file acceptance reads public row path
identities. Its e2e-only hook reads an open Markdown editor's exact dirty state;
absence fails closed; it cannot create, focus, show or repair it.

Ad-hoc previews follow [distribution](distribution.md). Local unsigned gates
check identity, architecture and runtime contents. WebDriver DOM MouseEvents
cannot prove AppKit dragging; physical input and persisted positions qualify
separately, and synthetic results cannot waive it.

Headed e2e readiness unhides the application and shows/focuses its window before
the handshake; focus alone cannot unhide a background macOS process. This
activation code is excluded from ordinary bundles. An e2e-only native probe
distinguishes visibility, minimization, active-Space membership, occlusion and
key-window state when foreground qualification fails. The original
visible-document guard and its deadline remain mandatory. While that 15-second
deadline stays open, the acceptance driver may repeat Tauri's focus request for
a hidden document; macOS can decline the first request while a preceding cold
process leaves its Space. The driver must observe actual visibility and a real
animation frame before interacting. No Space, window-level or stacking override
is applied.

[Governance](governance.md#native-acceptance-modes) defines the separate hidden
IPC acceptance mode and cold readiness policy.

## Native vault access (M2)

The native profile owns at most 20 recent `desktop-folder` records. A picker
selection admits one canonical root through a directory capability; the renderer
receives its identity and an opaque session ID. Reopening requires a saved
profile ID, never a renderer-provided absolute path. Closing revokes the session
and its resource token. Every process starts without a live admission.

Create opens the new child through the selected parent's directory capability.
It MUST NOT grant admission by reopening an ambient child pathname, which could
have become a symlink outside that parent after creation.

M2 supplies bounded stat, existence, list, text/binary read, range read, mkdir,
append, and whole-file atomic write operations. Requests are serialized by the
native vault owner. Files are limited to 64 MiB per whole-file operation, range
reads to 256 KiB, and listings to 2,000 entries. The public Notes adapter is
translated through an explicit command allowlist; unrelated service capabilities
remain unavailable. M5 file management and watching are governed separately in
[File management](files.md). Streamed writes remain later intake and MUST fail
explicitly until implemented.

Vault paths use forward slashes; the virtual root is the empty string. Reject
dot/parent components, NUL, backslashes, drive prefixes, and paths over 4,096
bytes. Symlinks are unsupported, including links whose targets remain inside a
vault. Capability-based filesystem resolution provides an additional containment
boundary if a path changes after validation. Reads accept only regular files;
listings omit symbolic links and special files.

Atomic writes keep existing mode and valid mtime; creation time is
filesystem-owned. Power loss after rename is outside M2. Pre-release state may
reset; ordinary note integrity remains. Permission tests keep all assertions;
root harnesses run the exact case as UID/GID 65534 and require child success.

The `lapis-vault` protocol serves only supported image, audio, video, and PDF
attachments, with a restrictive response CSP. Neither raw HTML nor scripts are
served. The only added renderer network origins are this local resource scheme
and its platform-local equivalent. M2 does not construct App or claim note
editing; M3 mounts the existing workspace and proves the native database.

The renderer transport translates native serialized errors into JavaScript
Errors while preserving their portable code and message. Shared adapters must
receive usable filesystem failures, including EEXIST during state
initialization.

Directory listings return immediate child names at every depth, relative to the
requested directory, per the public Notes vault adapter contract.

## Native database and Notes intake (M3)

R1.3.8/M16.3 supersedes M3's historical SQL transport with the shared Rust
AppDatabase used by HTTP. Its interface and schema remain unchanged; renderer
SQL frames, guards and the duplicate renderer engine are retired.

File and database commands use one admitted `VaultServices` runtime. Native
installation policy selects private database/model directories outside vaults;
callers pass only opaque session/connection IDs and generated calls. Async
execution and change forwarding release the host mutex before waiting. Repeated
opens for an admission retain its connection; independent admissions share the
vault's worker. Closing a vault with a live database view still rejects. Private
directory permissions use readable capability handles, including on Linux.

Closing a view stops its observation and future calls, while accepted native
work and storage remain vault-owned. The last explicit vault close drains and
releases the worker even with stale client handles or unpolled replies. Change
channels are bounded by the core's 128-entry buffer, and overflow publishes a
complete reset at the current revision before later changes. No subscription
owns a native work lease, and no WASM, memory or JavaScript engine is
substituted.

The shared desktop launcher selects or creates a native folder and opens the
owned Notes session immediately, matching the Deno flow. Returning to vaults
MUST finish session teardown before the launcher becomes available. A failed
startup or teardown MUST remain visible and retain ownership for recovery
instead of silently opening another session.

The desktop-owned initial plugin profile contains Source Editor, Markdown and
File Explorer through public exports. Search and other plugin intake retain
later milestones. The retained WorkspaceShell owns presentation; desktop owns
boot, profile resolution, native transport and teardown. M3's editing proof does
not waive M4's close/save/conflict/session-restoration gate.

## Notes startup presentation

Startup reports awaited vault, configuration, plugin, layout and metadata
through the shared startup component. No simulated time/minimum delays are
added. Design Core owns progress, tasks and semantics. Recovery uses its themed
banner. Native acceptance diagnostics follow `ci.md`. Editable merges retain the
writer guard (`files.md`).

## Safe lifecycle and restoration (M4)

Native Close/Quit emits one host request and accepts only its matching result.
Failure cancels it; an unresponsive renderer remains open. The listener is ready
before the shell. Reload shares this boundary. A deliberate retry pressed before
failed acknowledgement completes runs after cancellation; success drops queued
duplicates. This is not an automatic retry.

Notes uses the public editing guard and API layout writer; there is no second
layout copy. Failed saves precede teardown. A completed guard disposes the
editing registry before session release.

M16.7 selects native editing with `LAPIS_DESKTOP_EDITING_OWNER=core`. Only the
main local window receives typed intents/snapshots for its admitted vault
client. App construction uses its injected call for both editing and Tasks
ports; the shared registry owns editing/recovery.

The public `preflightNativeRecovery()` call precedes the existing protected
writer handoff and final layout saves, avoiding registry-queue reentry. Refusal
preserves mounted recovery actions and resumes watching; explicit successful
recovery permits the original leave path. Native host acceptance remains
separate.

Before entering that guard, the host finishes the focused existing form control
and awaits its blur callbacks. This admits Properties and Settings changes that
commit on blur while their component is still mounted. Teardown must not remove
an active input before its normal commit can join the owned writer queue.

Last-Notes intent uses a known native profile, never a renderer-selected path.
Restoration revalidates its physical root through recent-vault admission.
Missing folders, changed roots, corrupt state and startup failures retain
launcher recovery, fresh selection and intentional return. Shell failures MUST
render once as a destructive body alert with an error icon, without a corner
duplicate.

Native watching and conditional-save protection retain separate contracts.
E-QUALIFICATION-002 records the original complete writer qualification.

Conditional text storage is an independently qualified component. It receives
the caller's snapshot explicitly, never a host-wide last-read cache. The host
serializes its own requests and checks immediately before atomic replacement,
including changes observed during staging. Uncoordinated filesystem writers can
race OS operations; this is not a cross-process filesystem transaction. Editor
baselines, visible conflicts and explicit recovery remain required.

The [enabled-writer contract](writer-audit.md#editing-and-recovery-boundaries)
retains note, preview, Properties and metadata recovery requirements.

Configuration changes use the existing shared Settings controls. Logical updates
serialize against acknowledged values, and pending/failed drafts join the App
writer lifecycle. An invalid external record cannot clear a conflict during a
rejected reset.

Core-plugin choices, App Shell enablement and compatibility data files use
App-owned retained state writers on conditional hosts. Runtime recovery holds
the owning lease while applying the selected state outside the persistence
queue, then rechecks disk bytes before acknowledging the decision. A failed or
stale projection retains the original draft and shutdown barrier.

Before the global writer guard, teardown awaits admitted App Shell transitions
and multi-step App file operations. Creation stays admitted through native IO,
file-tree projection and the existing Explorer open action. Initial Properties
read failures retain their admitted mutation for retry. The remaining writer
audit and remaining qualification live in verification and backlog.

Startup recovery uses the existing shared startup component and extracted Deno
Safe Mode banner. Host callbacks retry through guarded session teardown and
fresh App construction. Recovery is scoped to the selected vault in session
storage, never vault configuration. Skipping layout leaves its original bytes
untouched; only explicit reset uses Workspace reset/flush before restarting. The
banner remains below the tabs. Message-plus-stack diagnostics retain their
message when WebKit supplies a stack without it.

M5 watch ownership: `files.md`; M7 integration: `integration.md`.

[File integration](files.md) keeps native mutation and writer protection.

[Native gates](native-acceptance.md) include App Profile retirement.

CLI custody and vault-scoped discovery follow
[LD-CLI-001/002/003](integration.md).
[Signed plugin reads](../history/E-SKILL-007.md) use the admitted Core pin.

Published preview: [2026.31.6-rc.5](../history/E-JOB-005.md).

Preview intent: [202612.3.0-rc.1](../history/E-RELEASE-037.md) (pending).

Release `2026.31.6-rc.2` keeps non-publishing three-platform qualification in
[E-CLI-007](../history/E-CLI-007.md).

Shared remotes keep main-window/vault admission and OS custody (LD-DESK-003).
E-REPO-059 separates transport, catalog and distribution gates.

[Skills](skills.md); [AI](ai-adapter.md); [job alerts](background.md);
[OAuth](plugin-oauth.md); [Rex](rex.md); [Terminal](terminal.md). The bundled
Terminal view and Rex share the plugin's workspace UI. Desktop owns the native
host for each load of the plugin and retires its admission on unload.
