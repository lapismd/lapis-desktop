# Native acceptance modes

Hosted CI and release qualification currently execute tests only on Linux. macOS
runners build private-package projections and ordinary application artifacts;
they do not run this chapter's headed, hidden-WebView, quarantine or Rust
diagnostic cases. The explicit local macOS lanes and their complete assertions,
deadlines, inventories and quarantines remain available for investigation, but
they cannot satisfy hosted or release gates. Linux and browser results do not
qualify macOS native behavior.

Portable native checks retain unsupported credential ports outside macOS; only
the supported Keychain backend constructs its device service identity.

Cold-process acceptance matches the complete Rust readiness output before
retaining a bounded tail. A listening driver socket alone cannot prove IPC
readiness; early evaluation can lose replies during navigation. Keep the bounded
startup deadline. The isolated acceptance launcher disables AppKit persistent
window restoration so deliberately killed test processes cannot accumulate a
crash-recovery modal that blocks Tauri setup before the WebView exists.
Desktop's own isolated window-state fixture and all product lifecycle assertions
remain active.

E-RELEASE-008 quarantines the background AI admission/cold-reset case after an
intermittent second-process readiness failure on an unchanged tree. Its complete
body and 15-second readiness deadline remain intact. Caller/frame, reload-scope,
vault-closure and cold-reset coverage from that case remains unqualified; the
other native cases retain their local acceptance contracts.

E-RELEASE-010 additionally quarantines the exact queue admission/readiness and
deleted-preview merged-file recreation cases. Their complete bodies and all
deadlines remain intact. Ordinary Linux packaged-app acceptance remains
required; other native cases retain their local contracts. These two skipped
cases do not qualify their original admission/refusal or deleted-file
recovery/shutdown boundaries.

E-RELEASE-012 additionally quarantines the complete Explorer rename/move/layout
case after intermittent filename input appended to the old name. Preserve its
callback, assertions and deadlines. Its rename, move and cold-layout boundary
remains unqualified; ordinary Linux package checks remain required.

E-RELEASE-013 quarantines the exact vault-return/cancel/database case after its
replacement input left the original body behind the new text. It passed in the
preceding run with identical product, cohort and helper inputs. Together with
E-RELEASE-012's concatenated filename, this motivates shared native focus,
selection and input-delivery investigation; neither artifact proves the exact
driver cause. Preserve both complete callbacks, assertions and deadlines.
Vault-return/cancellation/database coverage from the new case remains
unqualified.

E-RELEASE-014 additionally quarantines the exact native
queue-owner/cold-recovery case after its first process missed renderer readiness
before driver evaluation. Its complete callback and deadlines remain intact.
E-CI-076 additionally quarantines Graph failed-write recovery after macOS ARM64
Close stayed blocked on `.lapis/lapis-graph.json`; other attempts timed out in
the `.lapis/app.json` review. Its complete callback and deadlines remain intact,
and that recovery boundary stays unqualified. There are now 22 native UI
quarantines: 1 startup and 21 feature cases. A separate Rust Original/Managed
reader case is ignored only on macOS ARM64 after intermittent backup startup;
Linux retains it. These cases remain unqualified; no production policy changes.

Enabled conflict-recovery acceptance MUST observe completion of the existing
review lifecycle before beginning a later edit. After invoking the unchanged
resolution action, it waits for that review to unmount, then performs and
asserts the later edit under the original case deadline. The recovered
CodeMirror content element MUST own document focus before WebDriver delivers
that input. A plugin-data fault that also creates the governed compatibility
mirror MUST prove that mirror matches recovered canonical data before another
write or Close. It MAY observe that equality directly when canonical recovery
already synchronized the mirror; otherwise it MUST recover the mirror's exact
conflict. Acceptance MUST NOT race review cleanup, ignore a retained writer,
loosen content assertions or manufacture a replacement review.

The clean external rename/delete case MUST observe both its expected saved bytes
and the exact editor reporting no unsaved changes before the external deletion.
That observation MUST share the existing save wait and deadline. A missing or
dirty editor MUST NOT qualify merely because Explorer already projected the
rename or later deletion.

Cold Close/Quit lifecycle input MUST wait for the exact expected editor source
before replacement and MUST observe the exact requested editor contents before
closing. It MUST keep the existing case deadline and single input attempt;
prepending the replacement to a late source load MUST fail.

The explicit `test:desktop:api` lane uses a hidden native WebView for IPC-only
checks with macOS activation prohibited. It verifies native caller/frame policy,
vault lifetime and cold admission reset without visible UI or animation claims.
It never invokes foreground recovery, real pickers or popup proofs, refuses a
running acceptance application and checks its binary's background-mode marker
before launch. Background controls compile only in debug e2e artifacts. The
quiet default remains browser/catalog plus native services; the headed lane
retains the complete native UI/OS gate.

Native capture qualification keeps the shared runtime/host/client source, Notes
adapter and actual cold WebView evidence separate. The headed acceptance
inventory includes complete capture batches and withheld receipt outcomes. A
synthetic privacy policy and synced fixture candidate do not qualify production
redaction, JJ publication or unknown-write restart recovery. Ordinary execution
admission and original milestone completion gates remain unchanged.

[AI](ai.md) owns UI, JSONL and cleanup; [repository](repository.md) owns history
admission (E-REPO-006). Native scope gates retain execution authority.

The headed native acceptance inventory retains original ACP compatibility and
adds complete capture-group delivery with withheld-receipt/no-replay checks.
These cases use compiled synthetic providers and isolated profiles; they do not
enable ordinary execution or replace production privacy and JJ persistence
qualification. Foreground readiness remains mandatory.

Real privacy acceptance uses the existing native policy through the production
capture adapter. Its provider emits split workspace paths and exact credentials,
plus an unregistered detector fixture; all must be sanitized before candidate
storage and renderer delivery. The scanner cache is a native-owned disposable
temporary directory retained through processor closure. The synced candidate
sink remains synthetic and cannot qualify JJ durability or restart recovery.

The hidden native API lane separately qualifies ordinary conversation
preparation and exact receipt recovery across cold application restart,
preserving dirty notes and the JJ operation. It invokes the production command
and real Git ThreadStore without enabling an execution target. This prerequisite
cannot qualify a managed conversation, its capture processor or chat UI
recovery.

The quiet native API catalog retains History owner selection/status, paused and
cold cache rebuild, storage relocation, capture recovery and detached lifetime
regressions. These use hidden isolated WebViews; no foreground/window/OS or
provider acceptance is inferred.

Metadata adoption adds hidden typed-admission, renderer-default and foreign
caller denial, changed-root, closed-client, unsupported-contribution, detached
reconciliation and cold rebuild checks. The existing e2e-only hidden, unfocused
foreign-window fixture remains available in background mode; AI
enable/disable/revoke controls remain denied there. Actual Metadata/Search/Graph
view families also run with explicit native metadata selection; hidden reads
cannot replace their visible workspace gate. Native Search selection stays
unavailable in this metadata-only intake. Bounded driver observations retain
handles immediately before and after secondary close and when main restoration
fails (E-CI-060). The fixture requests one native close from the admitted
secondary renderer, then observes until `main` is present and the secondary
handle is absent before explicitly restoring `main` (E-CI-063). It MUST NOT use
a driver close hook that selects a handle returned by the close response. It
never recreates, shows, focuses or retries a vanished window; disappearance
before the native close request remains an immediate failure.

Native fixture tools MUST resolve from the selected runner installation before
hardening the application PATH. Repository fixtures retain that absolute JJ
identity instead of assuming Homebrew. The actual native process keeps only
`/usr/bin:/bin`; fixture tool discovery does not broaden application admission.
Shared native turn/queue peers MUST come from lapis-server at the same full Git
commit selected by the compiled app core, with an explicit hosted source
prerequisite. Retired Notes source paths do not supply those peers. E-CI-006
retains the original 97-pass/12-failure hosted result and separate repair proof.

Before terminating a still-running isolated acceptance process, cleanup retains
a bounded DOM/probe diagnostic when the driver responds. Diagnostic collection
cannot change assertions, native close deadlines or the original test outcome.

## Hosted fixture prerequisites

Verified Lapis AI helpers ship as resources; native checks stage them first.
[Client delivery](ai-clients.md), [turn adoption](ai-adapter.md), and
[dependency intake](local-dependencies.md) retain the pinned helper/crate
sources. Hosted native acceptance prepares real portable plugin archives and
Tasks with ephemeral test keys. This does not replace the native product gates.

## Bounded startup and independent diagnostic execution

Startup latches renderer-ready markers before waiting, preserves split-chunk
parsing and one total 15-second budget, and stops polling once the listener
responds. Process failure, exit, cancellation and deadline exhaustion reject
startup and clean up owned listeners/processes. Listening alone does not prove
renderer IPC readiness; the later shell-ready assertion remains required. Phase
timings distinguish listener, renderer and shell acknowledgement.

The headed dispatcher accepts `--operation prepare|execute`,
`--family smoke|workspace|services` and `--reuse-artifact <manifest>`.
Execution-only mode requires a verified artifact; omitted options retain
complete-suite behavior. Families remain serial internally and own fresh mutable
state. Aggregation requires the expected files/stages, actual nonzero executed
cases and matching source/profile/run/attempt/artifact identities.

Explicit `quarantine --cases=<stable IDs>` dispatch executes up to five selected
original JavaScript bodies per fresh batch. Unknown/empty selections and zero
intended executions fail. Default skips, assertions and deadlines remain; no
automatic retry or result-cache reuse is allowed. The Rust ARM64 diagnostic
stays separate and narrowly scoped to its integration-test binary. No
quarantines are re-enabled by this instrumentation. Secondary-window
disappearance and ARM64 backup initialization remain unresolved until original
isolated and normal-group scenarios complete on the affected platform after a
demonstrated repair.

The explicit API dispatcher MUST compile actual macOS OS-conditional source with
strict all-target Clippy in normal and e2e modes and build the normal binary
before building the cold e2e bundle. Compilation MUST NOT launch the normal
application or access a user profile. Custody probes MUST remain debug/e2e-only,
noninteractive, source/hash-bound and scoped to task-owned OS entries with
cleanup. These compiler and local adapter results do not qualify hosted or
release gates.

## App Profile cold-chat and preservation

[E-RETIRE-013](../history/E-RETIRE-013.md) collects the existing
`ai-core-chat.test.mjs` in the explicit headed `services` feature stage as a
cold-process case. It selects Core only inside its isolated test-file process,
restores the inherited owner/native-policy environment and retains its complete
assertions and deadlines. The separate renderer retirement matrix retains its
owner and expectations. Default portable commands and hosted Linux-only policy
remain unchanged; collection/governance checks do not execute native acceptance.

The existing protocol-peer input is a separate execution prerequisite. CI pins
Server `83fca8ddd25b7b7913723e231779862f94f7dbcb`, matching the compiled Cargo
source; the native fixture reads its sibling `peer.py` at invocation. That peer
is not frozen in the native acceptance artifact. Before any authorized native
execution, independently verify its bytes against that exact clean Server commit
and record the digest alongside the Desktop binary/package inputs. Neither a
pin-manifest match nor collection success proves those runtime bytes. No shared
helper, artifact schema, Server/core implementation or API changes are included.
E-RETIRE-015 closes the retirement-specific preservation boundary below. That
evidence landed before the frozen Notes host was removed; E-RETIRE-016 records
the resulting retired-host boundary without qualifying the two accepted
failures.

E-RETIRE-015 adds four cases to that same inventoried file: synthetic and
checksum-pinned original installed copies under normal and Safe Mode startup.
Every case uses a disposable acceptance profile and preserves exact installed
plugin, settings, legacy-controller session, transcript and memory bytes through
guarded exit and cold reopen. Normal startup admits only bundled App Profile
chat, sends one isolated peer turn and never replays it. Safe Mode exposes no AI
action and starts no ACP worker; a cold normal restart then admits only bundled
chat. The synthetic trap must never evaluate. Historical bytes remain data-only
input and confer no install authority.

The focused App Profile and complete renderer matrices pass all four and all ten
retirement cases respectively. Reopening an unchanged legacy conversation MUST
retain its exact metadata bytes; a parsed-equal metadata snapshot is a no-op,
while actual metadata changes retain the existing validation and serialization.
The full services replay retains two unrelated failures in repository-history
backup readiness and the raw development-WebView diagnostic. Neither qualifies
or changes this retirement boundary. On 2026-11-19 the user explicitly accepted
both unchanged failures as non-blocking for E-RETIRE-015; their original counts
remain recorded and their owning code remains unchanged.

Execution requires the exact Server pin and peer digest, the checksum-pinned
historical archive, an acceptance-only app bundle and a workspace-local profile.
It must never open an installed application, user profile or live provider. This
matrix changes no core API service/function or planned Language Service wiring.

## Installed registry Contacts

The workspace family's `contacts-installed` case downloads the signed Contacts
archive that the official plugin registry lists, pins its size and SHA-256, and
checks every payload file against the signed release record and the host import
map. It installs that archive disabled and never links Contacts source. The host
enables it through the public App plugin API and persists that choice. Contacts
then saves one contact as Markdown, and a cold process reopens the same contact
with unchanged bytes (LD-INSTALL-001/002,
[E-INSTALL-002](../history/E-INSTALL-002.md)). Its first native run is pending.
Google sign-in and installation-signature acceptance remain separate.

## Shared native fixture contracts

LD-DESK-003 keeps AI/History admission native; renderer
paths/generations/actors/executables/environment stay denied. Docker uses
compatible bundles; helpers/windows/platform resources need native proof.
Fixtures match versions/hashes and stream logs. E-CI-009/056 retain
assertions/deadlines and await review teardown. Terminal 0.1.2 uses qualified
Git ([intake](local-dependencies.md), E-CI-011/013). Denied cleanup settles only
on close. Tasks use pin (E-CI-034); Graph hover (E-CI-012). ARM64 skips:
E-CI-036/042/044/076, E-RELEASE-004/006/008/010/012/013/014. [CI](ci.md):
E-CI-054/057/059/060 transcripts; E-CI-058 recovery sync; E-CI-063/064 native
close/readiness; E-CI-072: unadmitted Terminal list is empty; recovered preview
edits stay dirty before close. E-CI-081/082/084 require ready/focused CodeMirror
input and mirror equality before replacement/Close; synced mirrors need no
review UI. E-RELEASE-023: picker search focus.

ARM64 diagnostics use hosted SHA, pinned `jj` and exact args. E-CI-054–064/084
retain deadlines/assertions, exact editor readiness and
no-retry/quarantine/release policy. Native close never retries; empty
comparisons continue; unavailable/conflicting fail closed.

Artifact roles MUST separate dependencies from fixtures. Archive rewriting is
idempotent only for exact verified tarball paths; CI hooks MUST relocate.
