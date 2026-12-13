# Tauri preview distribution

Desktop owns packaging and release qualification; `lapismd/homebrew-tap` owns
installation and generated casks. Preview targets Apple Silicon macOS 15+ and
Linux ARM64/x64 on Ubuntu 24.04. macOS is deep ad-hoc signed,
quarantine-cleared, and unnotarized. Linux requires system WebKitGTK 4.1, GTK 3
and Ayatana AppIndicator. Stable cutover remains in the
[distribution backlog](../backlog/distribution.md).

For LD-REL-001, refreshing a version PR MAY replace one stale generated
version-intent receipt after main independently consumes its number. Only an
added receipt matching the exact generated schema, fixed contract, outcomes and
current generated file set qualifies. Manual edits and unknown files MUST fail
closed. The new commit MUST retain all main history through its base tree.

## Requirements

The isolated background-job notification harness carries patch release intent
under LD-REL-001; [E-JOB-006](../history/E-JOB-006.md) retains the original
missing-intent failure. Its actual macOS acceptance remains separate from the
ordinary preview distribution in [E-JOB-005](../history/E-JOB-005.md).

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-REL-001 | Changesets PRs MUST advance Preview candidates; preparation MUST require successful authoritative CI for the identical main commit. Only the latest push/manual attempt MAY qualify; scheduled runs MUST NOT qualify or mask it. Package, Rust and app versions MUST agree on `YYYYMM.D.0-rc.N` from the UTC date, restarting at rc.1 on a new date; legacy rc versions are predecessor state only. The independently monotonic numeric macOS bundle version MUST retain distinct Preview identity without stable URL schemes.                                                    |
| LD-REL-002 | Release packaging MUST use ordinary release binaries without e2e instrumentation, release-built bundled AI helpers and CLI and verified pinned private public archives. All preparation, assembly, publication and recovery jobs MUST use the exact tracked Node patch. Nested signing MUST finish before helper checksum inventory; the outer bundle MUST be signed last without changing helper bytes. Build metadata MUST record source/toolchain identities, archive hashes and exact-source Linux CI, including the macOS build-only limitation and existing RC limitations. |
| LD-REL-003 | Schema-v2 `desktop-manifest.json` MUST bind runtime tauri, channel preview, lapismd/lapis-desktop, source commit and desktop-v tag to canonical versioned macOS ARM64 ZIP and Linux ARM64/x64 tar.gz archives with actual sizes and SHA-256. Final candidates MUST contain all three targets and per-target build metadata, plus native Homebrew receipts for both Linux targets, under a complete checksum inventory. macOS MUST have no runtime receipt while it is build-only. Altered, incomplete, extra or mismatched assets MUST fail closed.                               |
| LD-REL-004 | Manual publication MUST default off; automatic publication MUST follow a reviewed Changesets version PR and full exact-source CI/candidate qualification in the main-only publication environment. It MUST promote tested bytes, publish a source-bound prerelease and reject changed tags/assets. Draft recovery MUST preserve identical bytes, require full exact-main CI and reject ambiguous source/channel/release identity. Public downloads MUST verify before tap updates.                                                                                                |
| LD-REL-005 | A published Preview MUST open or recover a restricted App-authored tap update, refresh its generated available-releases table and enable auto-merge behind four required checks. The retired Deno Desktop MUST NOT remain active. Recovery MUST verify the public release without rebuilding or republishing. Linux install, reinstall, uninstall and data retention MUST pass, with upgrades tested when a prior Preview exists; the macOS archive is build-only and MUST NOT be described as runtime-qualified.                                                                 |
| LD-REL-006 | Linux archives MUST retain the ordinary release executable, its Tauri resource directory, release-built AI helpers, preview desktop entry and icon. Their launcher/profile/desktop identity MUST remain separate from stable. Ubuntu 24.04 ARM64/x64 installation, reinstall, uninstall, profile/vault retention, visible native window and graceful quit MUST qualify the actual installed application without Node/Deno or acceptance drivers. Linux ABI/dependency prerequisites and feature-coverage limits MUST be explicit.                                                 |

## Candidate and publication boundary

`.github/workflows/release-desktop.yml` accepts prepare, publish-candidate or
recover-tap. Prepare requires a passing full exact-source CI run; selective
green runs cannot qualify a release. The latest exact-source push or manual
full-CI attempt remains authoritative, so a later failed authoritative attempt
cannot hide behind an earlier pass. Scheduled runs are excluded before this
selection: they remain health evidence and can neither authorize preparation nor
mask valid push/manual qualification. A separate manual trial workflow builds
the same ordinary archives without tests, Homebrew qualification, or the
protected publication environment. Its prerelease uses a `desktop-trial-` tag
created on the built commit and cannot authorize preview publication. Full CI
remains manually dispatchable; `publish` defaults false. Initial promotion
selects an unexpired artifact from a successful preparation on the same main
commit, so review without publication does not require a rebuild. After an
interrupted publication, a later fully qualified main repair may select that
same candidate only when its exact source-bound tag and draft already exist. The
candidate source remains authoritative; the repair revision cannot select
another candidate, create a cross-source release or bypass its own full CI. The
pre-approval selector retains repository read authority: it requires the exact
candidate-source tag and refuses an already public release. GitHub hides drafts
from that token, so only the environment-protected, write-scoped publisher
enumerates exact-tag drafts, verifies source/channel/assets and selects the
compatible release ID. The selector MUST NOT gain unprotected contents-write
authority merely to inspect drafts. Platform builds produce three ordinary
archives from the same source. Every job pins `.node-version` directly,
including tap-only jobs whose checked-out repository does not contain that file.
E-CI-050 aligns that exact Node patch with the separately published Desktop CI
image source. Release consumers pin reviewed image `2026.11.3` at
`sha256:ae8bcdde66e170bae0bc334d47ada879c345912ac3581e1ec8d766c3e4b1a858`; no
mutable reference is allowed. The image pins checksum-verified Git compatible
with its Jujutsu binary and verifies a real local fetch before publication. The
workflow authenticates that digest-pinned pull with package-read-only workflow
authority and restores Jujutsu and mdBook only from its source/run/attempt-bound
image artifact. Its container producer trusts only the exact mounted
`GITHUB_WORKSPACE` before resolving checked-out Git provenance; wildcard trust
is prohibited. Neither the image nor artifact contains the credential.
Preparation then assembles the complete manifest before testing both Linux
archives through the pinned tap's temporary installer and sealing those exact
bytes with their receipts. The macOS archive receives build and ordinary-bundle
audit evidence only. Native installation and window/quit checks run only on
ephemeral Linux runners; no developer profile or installed application is
replaced.

The source-owned smoke uses X11 window-manager observation on Linux. It observes
an on-screen native window for the actual installed bundle and requests normal
application termination with Node/Deno absent from the application's PATH. It
adds no driver, profile override or fixture to the ordinary application. This
boundary does not prove all editor/provider behavior; the separate original
exact-source CI and its documented skips remain authoritative.

Linux X11 observation MUST treat only `wmctrl` status 1 before Openbox publishes
its EWMH client list as not-yet-observable inside the existing 60-second
deadline. Missing tools, timeouts, other statuses, early application exit,
absent or undersized windows and deadline expiry MUST fail qualification.

E-RELEASE-003 records the native watcher shutdown regression found while
qualifying the preview branch. Candidate preparation still requires successful
CI for the final source; an infrastructure retry cannot waive that regression.
E-RELEASE-004 adds one approved ACP renderer-reload quarantine; its exact
failure, owner and re-enable gate join the candidate limitations and remain
unqualified. E-RELEASE-006 additionally defers the intermittent first-frame
progress/clearance case. E-RELEASE-008 defers the background AI
admission/cold-reset case after an intermittent readiness failure. E-RELEASE-010
adds queue admission/readiness and deleted-preview merged-file recreation.
E-RELEASE-012 defers the Explorer rename/move/cold-layout case after
intermittent filename replacement. E-RELEASE-013 defers the vault-return case
after replacement input retained the original note body. E-RELEASE-014 defers
native queue-owner startup and one macOS ARM64 Rust reader/backup case. E-CI-076
defers Graph failed-write recovery after macOS ARM64 Close stayed blocked. There
are 22 native UI quarantines plus that Rust quarantine. Linux retains the Rust
case; ordinary package/Homebrew checks remain required.

Qualified assets include all three archives, manifest, per-target build and
bundle reports, Linux Homebrew receipts, limitations and SHA256SUMS. The
protected job downloads that artifact, verifies its contents and source CI,
creates a source-bound tag, resumes only identical draft assets by immutable
release ID, and verifies the published downloads. GitHub's by-tag endpoint is
not draft discovery: recovery enumerates drafts, verifies every exact-tag
candidate and chooses the unique compatible draft with the greatest verified
asset coverage. Empty duplicate drafts remain untouched; equal candidates,
unexpected names, changed bytes, source/channel changes and inconsistent public
lookup fail closed. Preview is never marked as the latest stable GitHub release.

All CLI, Preview and recovery tap-update callers MUST give upstream release
reverification a separate read-only workflow token. The tap-only App token MUST
remain confined to tap PR writes. Both callers pin the same verified tap tooling
revision, retain public download verification and preserve native installation
gates. [E-RELEASE-038](../history/E-RELEASE-038.md) records the 403 regression.

The tap App is restricted to Contents/Pull requests write on homebrew-tap. Its
private key stays in GitHub Actions secrets. No release or metadata file may
contain credentials, user profiles or checkout-specific download URLs. Private
archive provenance records source revisions and content hashes, not local paths;
registry manifests and lockfiles remain portable.

First preview install/reinstall/uninstall and real profile/vault retention are
required. An upgrade without an existing different preview is reported not-run.
The Deno schema-v1 cask is retired from the active tap; its immutable upstream
archives remain historical. A later approved stable migration owns old-to-new
upgrade and rollback qualification without reviving that cask.

Linux candidate installation provisions the same pinned Homebrew setup action
used by tap CI before invoking trust, audit and native installation. The macOS
build runner performs no installation qualification.

Linux packaging MUST retain the generated `bundled-skills.json` in the Tauri
resource root; a self-consistent file inventory that omits this required startup
resource MUST fail verification before installation.

Linux packaging retains `bin/lapis-notes-preview` beside
`lib/Lapis Notes Preview/lapis-ai`, matching the ordinary Tauri resource lookup.
The complete archive stays in Homebrew's Caskroom; only the preview launcher and
its own desktop entry are linked into the installation. The desktop entry
contains no stable URL registrations. Exact artifact hashes bind each native
receipt to the tested archive. A final candidate cannot substitute a rebuilt
archive underneath an earlier successful installation receipt.

The existing native feature suite remains available only as an explicit local
macOS lane and is not release qualification. Linux qualifies ordinary
installation, resources, startup/window and shutdown; it does not claim full
Linux feature parity or any macOS runtime behavior from those smoke checks.

## Complete source qualification profiles

Candidate preparation requires the latest successful full CI attempt for the
identical main commit among authoritative push and manual attempts, including
private package preparation, all Linux test lanes, all catalog display variants,
ordinary macOS bundle audit and both Linux targets. Scheduled runs are monitored
independently and do not participate in release-authority ordering. An ordinary
profile, quarantine diagnostic, artifact, incomplete matrix or earlier passing
authoritative job attempt cannot authorize preparation. Source equality requires
the exact commit rather than an equal tree. The release build uses the
configured minimum macOS version before dependency cache restore and build.

Ordinary bundles MUST include the release-built `lapis` CLI, independently
pinned to its owning Server source, with checksum/provenance and executable
checks. Registration stores a private copy so moving the app does not strand
PATH.

The published preview is `2026.31.6-rc.5`, source `4b20715f`, including shared
credentials and background-job delivery. [E-JOB-005](../history/E-JOB-005.md)
records exact candidate qualification, sealed publication, public bytes and the
tap update. Earlier releases retain their own source and bytes; current main
stays on that public version until a reviewed version PR consumes its pending
Changesets notes into the first calendar candidate.

The CLI resource manifest MUST match the CLI tooling source pin, package target,
release profile, executable flag and actual SHA-256. A matching outer file
inventory cannot admit a stale CLI. Bundle success is recorded only after these
checks.

CLI preparation isolates Cargo output by source revision and stamps its build
schema. Reuse and bundle checks reject older preparation manifests rather than
relabel a cached executable as a different source.

Tap metadata verification uses the workflow's contents-read token before the
separate App write authorization. The pinned tap verifier may authenticate only
canonical GitHub API release/tag reads, refuses authenticated redirects and
keeps manifest/archive downloads unauthenticated. No API error may waive source
or artifact checks. E-RELEASE-024 retains the original anonymous HTTP 403 and
the source-owned repair; the published candidate bytes stay unchanged.

[E-RELEASE-025](../history/E-RELEASE-025.md) closes the subsequent caller
checked-head gate from E-RELEASE-024 after PR #41 passes and merges. Published
app source and qualified assets remain bound to `c2971126`; this workflow/docs
follow-up does not rebuild or republish rc.2.

## Changesets and automatic delivery

Reviewed Changesets notes are aggregated using the pinned public Changesets CLI.
Version qualification includes the real root formatter configuration and the
workflow's public docs-tools installation before Changesets runs. Generated
version documents retain the same formatting and file limits. The preview
adapter derives `YYYYMM.D.0` from the version PR's UTC date, starts rc.1 on a
new date and increments only `rc.N` on the same date. It synchronizes
Package/Cargo/lock/Tauri public identities, advances the independent numeric
Apple bundle version and records a generated pending evidence receipt in the
version PR. No npm package or stable cutover is published. Private application
archives are not needed to run the independent source-owned release toolchain.
Versioning MUST change only the dedicated release-intent statement, never the
published-preview statement, and preserve earlier qualification versions and
evidence links. Missing or multiple anchors fail closed. Intent remains pending
until the new source independently passes every release gate. The governance
mapping MUST recognize its single `Distribution` link as well as the existing
Preview, Release, Intent or version label, retaining fail-closed handling of
missing and ambiguous links. [E-RELEASE-031](../history/E-RELEASE-031.md)
records the calendar adapter, intent repair and Preview-only tap handoff.

Current preview intent: 202612.13.0-rc.1 (E-RELEASE-040; pending).

After authoritative successful main CI, the release controller checks current
main and the immutable release tag. An unpublished candidate requests full CI
when selective lanes were skipped, then dispatches preparation with publication
requested. Existing candidate attempts are not silently retried, and failed or
superseded source cannot publish. Candidate/native installation verification and
same-byte publication remain mandatory. The main-only publication environment
has no separate reviewer pause, as explicitly requested by the user.

The existing restricted Homebrew release App also reconciles published Server
CLI archives through the tap's independent CLI channel on main pushes, scheduled
runs and explicit dispatch. It verifies public bytes and opens a formula-only
update behind native tap checks; it cannot publish Server releases.

The CLI tooling pin selects Server 2.9.2 source `4c22844f` after its version PR
passes all 11 checks. It advances only CLI custody; qualified Core/HTTP/MCP and
native plugin engine pins remain unchanged. Public CLI archives and the first
real formula still require their own publication and native install receipts.

Release version fixtures MUST supply the same explicit SDK manifest/lock inputs
as hosted docs setup; version metadata synchronization remains unchanged
(E-CI-113).

The release-version fixture MUST derive its specification-validator selection
from the frozen docs bootstrap manifest and lock. Validator version bumps MUST
retain real Changesets consumption, native identity synchronization and every
existing rejection assertion ([E-CI-119](../history/E-CI-119.md)).

Release fixture temporary roots MUST use physical canonical paths while
production source readers retain strict symlink and immutable-shape rejection.
