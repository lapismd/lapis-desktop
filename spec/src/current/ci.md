LD-CI-001 source fixture repairs MUST land independently before a Validator
version intake. The intake retains its dependency-only source allowlist; test or
manual contract edits cannot travel with a catalog version change.

# Affected CI and release qualification

Native bank fixtures MUST use the exact full Server revision selected by all
compiled Core-family dependencies; [E-JOB-012](../history/E-JOB-012.md) records
the candidate and merged-main reachability gate.

Under LD-GOV-004 and LD-CI-001, generated `.release/ci-results/` reports MUST
remain outside source snapshots. Producing a receipt MUST NOT replace the
captured source head. Authored files elsewhere in `.release/` MUST retain the
existing source-intake and release guards. Native acceptance MUST retain its
original assertions and the following immutable-source specification check.

Regular pull-request and main CI use an ordinary affected profile. Full
qualification remains a separate explicit profile. Preview publication retains
the separately required full exact-source qualification.

An explicit manual `notification_acceptance` request MAY additionally build a
debug e2e macOS notification artifact. The request MUST default off, execute no
hosted macOS tests, retain a fresh acceptance-only bundle identity and publish
the binary hash and exact source receipt. Ordinary release bytes and their
qualification MUST remain separate. The explicit request MUST select full
prerequisites and packaging even when the ordinary manual `full` input is false.

Manual full qualification uses the source commit's first parent as its
specification/evidence base, retaining historical receipt ancestry. Missing or
invalid parent history rejects qualification. The existing initial-push root
comparison remains separate; a manual run must not reclassify every old receipt
as newly authored.

The inventoried macOS `job-network` lane requires the existing explicit native
opt-in and verified dedicated e2e artifact. Linux Workspace and plugin-jobs
native lanes collect the same bank scenario. Source/governance collection and
actual native execution retain separate evidence under
[E-JOB-011](../history/E-JOB-011.md).

## Requirements

| ID        | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-CI-001 | CI MUST use actual PR/push ranges, include rename sources and destinations, and select complete dependent gates. Docs-only and dependency-automation changes MUST run governed checks without private packages, native helpers or Rust, subject to the trusted dependency-author exemption. Renderer dependency changes MUST retain renderer and Linux build consumers without selecting Rust tests. Unknown paths, shared configuration or missing history MUST select every Linux gate; explicit full requests MUST also select packaging. |
| LD-CI-002 | Rust caches MUST bind platform/architecture, pinned toolchain, Cargo manifests/locks, build environment and private source pins. All artifact producers and consumers MUST use the exact tracked Node patch. Failed or cancelled jobs MUST NOT save Rust outputs, and ordinary pull requests MUST NOT write the canonical cache. Caches MAY reuse dependencies but MUST NOT replace selected tests; ordinary bundles, helper inventory/signing and final artifact hashes remain authoritative.                                               |
| LD-CI-003 | Full CI MUST remain explicitly dispatchable. Every executable test, quality, catalog and Rust lane MUST run on Linux. Ordinary pull-request and main required checks MUST be Linux-only; macOS runners MUST be packaging-only for explicit full, trial and release publication. Release preparation MUST require successful full Linux tests and three-platform packaging of the identical main commit, not a docs-only green run, and GitHub Releases MUST publish those same qualified bytes with RC versions marked prerelease.           |
| LD-CI-004 | Validate MUST require successful planning and every selected gate, and reject failed/cancelled results even for unselected jobs. It MUST distinguish unselected acknowledgements from test passes and preserve both required Linux target checks. Ordinary Validate MUST NOT require macOS jobs. macOS packaging success MUST NOT be represented as test or native acceptance success.                                                                                                                                                       |
| LD-CI-005 | Read-only nightly health MUST require a canonical scheduled attempt within 30 hours and complete full-CI success within 48 hours. Required jobs and active portable artifacts MUST match the source and current attempt. Missing, expired, malformed or foreign evidence MUST fail closed. Health MUST NOT authorize releases or require retired on-demand native-family artifacts.                                                                                                                                                          |

The planner selects whole test families rather than removing assertions. Desktop
currently owns one Rust application crate, `lapis-desktop`; its changes select
native unit/Clippy and Linux builds. Cargo workspace dependency closure includes
transitive consumers when more crates are present. Catalog-only changes do not
rebuild native apps. Production renderer changes include catalog and Linux
native consumers. An inventoried native test-only change selects static
governance and both Linux native targets; it does not dispatch macOS packaging.
Unmapped harness, shared infrastructure and unknown ownership select every Linux
test/build gate without macOS packaging. Explicit full, trial and release
publication still package on macOS. Release-tool changes MUST run both Linux
builds: versioning and packaging change native release identities and resources.
Their required target contexts MUST be emitted by PR CI itself. Release-tool
tests retain governance coverage without unrelated feature/browser suites.

Ordinary PR CI MUST instantiate both required Linux target contexts after a
successful planner, including when Linux execution is unselected. Unselected
jobs MUST report that no native build or test ran. Step-level selection MUST
retain all planned native tests and release builds; a failed planner MUST NOT
admit either matrix job. A separate manual workflow does not replace missing
PR-associated contexts. [E-CI-107](../history/E-CI-107.md) records the
regression.

A small published, locked docs toolchain supplies spec-validator, TypeScript,
Svelte parsing and formatting. It installs no private app package and starts no
application. Its reviewed frozen bootstrap tools MUST project the validator from
the application's exact locked SDK and integrity, retaining the unchanged
published jiti/TypeScript closure and every unrelated tool. Unsupported closure
changes MUST fail closed. Source manifests and descriptor hashes MUST remain
unchanged; only the disposable runner graph changes (E-CI-113). Documentation
validation retains full ancestry and immutable receipt checks. Default developer
`check`/`test` commands keep their full behavior.

The frozen docs bootstrap MUST match the application’s reviewed validator
version. Cold-install regression coverage MUST construct an explicit older
bootstrap fixture so advancing the maintained pin preserves upgrade and
immutable-input coverage ([E-CI-116](../history/E-CI-116.md)).

Selected hosted Rust tests and Clippy MUST prepare the public plugin skill
resource before compiling the Desktop crate, including workspace-wide
selections. Independent Rust package selections retain their existing
preparation scope. Missing package exports or failed resource preparation MUST
fail qualification. Clean-checkout regression evidence is retained in
[E-CI-102](../history/E-CI-102.md). The direct Linux x86_64 Cargo step retains
this same prerequisite; its real workflow command is probed in a fresh directory
by [E-CI-103](../history/E-CI-103.md).

Trusted dependency PR authors, including on human reruns, skip the docs runner's
specification validation, build and spec-first phases through the shared author
policy. Formatting and selected functional gates remain required. Human and
untrusted bot PRs, main pushes and ordinary local commands retain spec checks.

The normal required job names and Validate remain stable. Unselected required
Linux matrix contexts use lightweight Ubuntu acknowledgements with all build
steps skipped and explicit not-selected summaries. A separate Full source
qualification job succeeds only for a complete plan after Validate; release
preparation checks that marker and all Linux test/platform-build results. Four
Storybook shards must all pass whenever selected. Audits start after the
lightweight planner, independently of the other validation gates. The plan,
reasons and actual job results remain visible in CI summaries. Explicit full
qualification runs all gates even if only documentation changed. Cache misses
preserve correctness and are reported as misses, not test passes.

## Reliability and feedback profiles

Schema 2 records the actual checked-out Git revision separately from the PR
source range, profile, an empty hosted native-family inventory, catalog profile
and private prerequisite platforms. Rename sources and destinations both
contribute. An ordinary success cannot create the full-source marker. Missing,
cancelled, failed or incomplete selected reports fail their stable aggregate.
Full qualification requires all four catalog display modes, ordinary macOS
packaging and both Linux platform builds on the exact main SHA. Release checks
inspect current job attempts across all result pages.

Private package producers build public exports once per selected platform and
transfer verified relocatable archives and their projected dependency graph.
Ordinary required consumers select Linux platforms only; macOS private-package
archives are produced only when packaging is selected. Consumers verify
source/configuration/tool identities and hashes before install; no
cross-platform node_modules or private signing keys are transferred. Native and
non-native workflows provision the exact `.node-version` patch so concurrent
jobs cannot resolve different Node releases while sharing verified artifacts.
The recorded executable version remains part of artifact identity. Desktop's
tooling image is manually published for Linux ARM64/x64 from immutable bases,
contains no repository source, credentials or package graph, and carries
checksum-verified Linux and macOS ARM64 Jujutsu/mdBook payloads plus each
supported runner's original Vectorscan archive. Consumers MUST pin its registry
digest and authenticate the pull with the ephemeral workflow token; an
unpublished tag cannot enter qualification and no credential enters the image or
exported payload. The image MUST pin a checksum-verified Git version compatible
with its Jujutsu binary and execute a real local Jujutsu fetch during image
verification; consumer jobs MUST NOT download or substitute either tool. The
current `2026.11.3` image is pinned at
`sha256:ae8bcdde66e170bae0bc334d47ada879c345912ac3581e1ec8d766c3e4b1a858`. The
publisher builds a local image first and runs Jujutsu-dependent source checks
inside it; a clean host never downloads those tools or falls back. Each workflow
exports the image-owned bytes once, binds them to the current repository,
source, run and attempt, and transfers one mode/hash-verified cross-platform
artifact. Linux Quality, Unit and selected native Linux jobs execute inside that
pinned image so Rust checks, tests and release builds receive its fixed
GTK/WebKit libraries without a runner download. Consumers reject a missing
producer, foreign attempt, changed digest, extra file, unsupported platform or
non-executable payload. After verification they force Vectorscan's crate-owned
offline mode and select only that platform's archive directory. Turbo MUST pass
both values into every selected child task; ordinary jobs MUST NOT download this
native dependency. Hosted native preparation, family execution, quarantine
diagnostics and the Native ARM64 aggregate are disabled. Their local entry
points, inventories, assertions, deadlines and quarantine records remain intact.
Linux tests and browser/catalog results cannot qualify macOS WebView, focus,
window, lifecycle, Keychain or backup behavior. A macOS bundle build proves only
compilation, packaging and the ordinary-bundle audit.

A listener-confirmed native startup that exhausts its renderer-acknowledgement
budget remains failed. Before cleanup, its harness MAY make one bounded driver
attachment solely to retain startup phase and DOM state. The attachment occurs
only after the original failure and MUST NOT restart the app, retry acceptance,
extend the readiness deadline or substitute diagnostic state for a pass.

Native restore acceptance selects the revision whose changed-path response
contains the seeded file. A current status head is not evidence that the head's
own delta contains that file because independent startup writers may create
later checkpoints. The graph may also expose a clean working-copy comparison;
its explicit no-changed-files state contributes an empty path inventory and
inspection continues to older saved revisions. An unavailable comparison,
contradictory visible states or missing file-bearing history fails closed.
Original restore, cold-reopen and no-replay assertions and deadlines remain
unchanged.

When that comparison boundary fails, headed acceptance retains bounded
per-revision fixture paths and records the expected and actually expanded
revision plus busy/files/empty/unavailable state (E-CI-059). Diagnostics do not
retry a selection, extend the 30-second wait or substitute another revision.
Changed-file discovery reads each public file row's exact `data-file-path`
identity rather than splitting the rendered region text (E-CI-061). Directory
labels, counts and layout-dependent WebDriver whitespace cannot be treated as a
path, and duplicate or malformed row identities fail closed. The oldest-to-
newest inspection, original comparison deadline and restore/no-replay assertions
remain unchanged.

WebdriverIO's element-array `map` is asynchronous. Acceptance MUST await that
collection before applying exact row validation; treating the map promise as a
`Promise.all` iterable is a harness failure, not product evidence (E-CI-062).
The same hosted attempt exposed a separate lifecycle race: a deliberate reload
pressed after its persistence failure became visible but before native failure
acknowledgement was silently coalesced. Desktop retains that one user request
until cancellation completes, while successful reload discards queued duplicate
presses. The original five-second reload assertion and all save barriers remain.

Workspace acceptance waits for the complete expected seeded editor source before
replacement input and retains the exact post-input assertion (E-CI-060).
Secondary-window diagnostics observe handles before close, after close and on
main restoration failure without recreating, showing, focusing or retrying a
vanished window. Original case deadlines and errors remain unchanged.

Native conflict acceptance selects the exact diagnostic resource when identical
messages exist for multiple paths. After disk recovery closes its review, later
preview input waits within the unchanged case deadline until the recovered
editor is saved, shows the disk text and is writable. The actual CodeMirror
content element must then own document focus before the existing replacement
input is delivered, and the replacement must become visible and dirty or already
stored. Hidden, protected or unfocused input is not a save. When canonical
plugin data also owns a compatibility mirror, acceptance waits for the initial
mirror and then requires it to equal recovered canonical plugin data before
another write or Close. An already synchronized mirror satisfies that boundary;
otherwise acceptance recovers its exact conflict. Conflict contents, close
barriers, deadlines and final disk assertions remain unchanged, and unavailable
targets fail closed. A Terminal list refused because no vault is admitted is an
empty baseline for the request that has not opened. Every other list error still
fails. The prompt assertion, deadline and single attempt stay unchanged.

Clean external-deletion acceptance requires both the expected saved disk bytes
and the exact editor's clean acknowledgement before deleting that file. Explorer
projection or disk bytes alone cannot prove that its writer has settled. The
e2e-only observation stays inside the existing wait and does not extend its
deadline; dirty or unavailable editors fail closed.

Cold lifecycle replacement input likewise waits for the complete expected editor
source, then requires the exact requested replacement to be visible before Close
or Quit. The existing case deadline and one input attempt remain; an incomplete
selection that later prepends the original source is a harness failure, not
successful writer qualification.

Rust cache keys use one effective variant/target/source-pin identity, retain
toolchain/manifest/lock/build-environment hashing and explicitly discriminate
jobs. The configured macOS minimum is selected before restore/build and
conflicting overrides fail. Ordinary bundles rely on Tauri's single renderer
build hook and retain the bundle audit. Timing receipts report restore, build
and execution durations and cache reuse; hosted cold/warm comparisons remain
required before claiming performance or reliability improvements.

Linux x86_64 executes selected portable Rust service tests and explicitly
verifies the Original/Managed reader case whenever Rust tests are selected. Rust
integration-test-only changes do not build a release binary; renderer and
production native changes retain both Linux release targets. Linux release
builds remain separate evidence and cannot qualify the ARM64 backup quarantine
or macOS UI. Local quarantine diagnostics remain explicit, uncached and
non-qualifying.

The Original/Managed reader failure in Linux job `130024094859` was reproduced
locally as a completed jj-store session/relink command leaving the next command
spuriously `Busy`. Desktop and Core pin the owning explicit-unlock repair
recorded by E-CI-085. True overlapping same-binding commands remain `Busy`; no
retry, deadline, assertion, process boundary or quarantine changes. Linux
reproduction and repair do not qualify the retained macOS ARM64 quarantine. The
original exact dependency refresh is recorded by E-CI-086; E-CI-087/088 record
the two rebased Core identities without changing that boundary. The
approximately ten-minute ordinary feedback objective is a measurement target,
not an acceptance bypass.

The former hosted paired diagnostic dispatch is unavailable under the Linux-only
test policy. Any local macOS investigation remains a fresh, non-retrying,
non-qualifying result and MUST retain original callbacks, deadlines, resource
verification, exact selectors and earlier failures.

## Scheduled validation and rollout

Canonical main runs full validation daily at 02:17 UTC in a separate concurrency
group; an active nightly is allowed to finish. Nightly/full test execution
bypasses Turbo result reuse while dependency build caches remain available.
Scheduled runs validate only: they cannot publish, sign or authorize a release.
A separate read-only health workflow every six hours requires a nightly attempt
within 30 hours and a complete success within 48 hours, with failed, missing,
access-denied and incomplete evidence reported distinctly. Prior-nightly success
on another revision cannot qualify a release candidate. The active portable
evidence set is the attempt-named CI plan, portable Rust report and both Linux
target artifacts. Static artifact names MUST bind to the current run window
through creation timestamps between its start and completion. Retired on-demand
native-family archives are not part of this hosted profile.

Narrower ordinary catalog profiles stay disabled until a complete hosted
full/nightly baseline passes. `LAPIS_CI_NARROW_PROFILES=qualified` explicitly
enables the inventoried narrower catalog selections; absent that setting,
affected catalog gates retain all display modes. Required risk-related PR checks
are never deferred exclusively to nightly.

Artifacts retain attempt-specific names and producer provenance. Qualification
requires current-attempt reports from every selected Linux test and build gate:
rerun the complete workflow after failure, because rerunning only failed jobs
cannot reuse earlier results as current execution. Earlier attempts and failures
stay retained. Image-backed producer and consumer jobs explicitly trust only
their exact mounted workspace before resolving the checked-out commit; checkout
trust written under a temporary home is not inherited by later container steps.
An image-backed unit process with effective UID 0 MUST run an exact
permission-sensitive case in an unprivileged child. Child launch or assertion
failure MUST fail the parent; the case is never skipped or weakened.

Native runtime packaging MUST prepare the pinned AI source checkout's declared
Node tooling with its frozen lock before importing its bundle verifier. Packed
application client archives do not supply that source-side TOML tooling. This
preparation must preserve manifests/locks and avoid rebuilding public exports;
installer failure remains a real preparation failure.

Portable Docker workers run as the dedicated unprivileged validation user with
all Linux capabilities dropped. Input, result, source and newly keyed cache
directories must be writable by that user. Permission tests execute their real
DAC assertions directly; the harness must not depend on switching UID after
capabilities are dropped. Both UI and full images retain this boundary, while
image identity invalidates caches created under the previous worker identity.

CLI packaging is prepared alongside native AI prerequisites in CI. The CLI
resource and source/hash manifest enter immutable acceptance inventories. macOS
build checks do not execute the CLI or qualify native runtime.

## Private dependency artifact roles

LD-CI-002 private package artifacts MUST distinguish dependency installation
from native plugin fixtures. Package names MUST be unique within each declared
role; unknown roles and duplicate identities MUST fail closed. Only the pinned
Tasks package may use the native-fixture role. Installers MUST select exactly
one dependency-role archive, independently of inventory order, and native
fixture consumers MUST select the fixture role. Both retain complete source,
producer/run/platform identity, payload hash and frozen projection verification.
Legacy entries without a role remain dependency entries; role distinctions do
not authorize another source pin or package implementation.

LD-CI-002 reused private projections MUST install with the verified frozen lock
when the checkout root changes between host and container jobs. Generated hook
bytes MUST be independent of that root; archive and semver paths MUST resolve
from the hook's actual location at runtime. Root importer specifiers MUST retain
their admitted relative archive declarations. Missing producers, incompatible
ranges and unknown outcomes MUST NOT trigger a non-frozen retry or checksum
rewrite. Producer and consumer retain the same admitted package identities.

Held dependency automation adds the independent source-owned SDK policy/shape
check before quality lanes and canonical spec checks. Original native/product,
archive/export and full/production audit gates retain their existing authority.
The exact metadata-only completion delegate adds no local runtime or writer.

Changesets preview version PRs retain ordinary affected CI. Their merge triggers
the release controller, which requests full exact-source CI before candidate
publication. Scheduled health and PR runs cannot authorize a release; all
existing full-qualification job names and native/platform gates remain required.

Product PRs must add a Desktop Changeset; readme-only notes do not qualify. The
generated version PR may consume notes only while changing its restricted
version/changelog/evidence files. Product source cannot use that exemption.

The isolated notification artifact uses `native-jobs-test` to run the existing
production bootstrap without the broad distribution-fixture entry. A cold
renderer build verifies this prerequisite before the build-only macOS attempt;
[E-JOB-007](../history/E-JOB-007.md) retains the original missing-fixture
failure.

The isolated notification bundle MUST include production bundled skills and a
verified ad-hoc signature before hashing/archive creation
([E-JOB-009](../history/E-JOB-009.md)).

[E-JOB-010](../history/E-JOB-010.md) records separate fresh-permission and
authorized-delivery receipts for the same verified isolated executable.
