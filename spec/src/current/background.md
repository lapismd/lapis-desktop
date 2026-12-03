# Background activity and responsiveness

LD-DESK-001 startup phases and App-owned background tasks MUST use the public
notification progress API with `location: status`. Progress lasts through the
actual operation, including queued work, and is removed on completion, failure
or drained disposal. Existing App notifications own operational failures.
Optional AI command initialization MUST NOT gate workspace input. Native file,
database and repository computation stays on blocking workers; command-file YAML
parsing uses the native host's dedicated renderer worker. Its timeout, failure
and disposal reject pending work without a synchronous renderer fallback.

LD-AI-002 command initialization and discovery, conversation indexing, memory
catch-up and scheduled maintenance publish App-owned status progress. Optional
command seeding/discovery runs after registering the usable plugin surfaces and
remains owned until drained closure. Native command parsing uses a lazy module
worker; invalid Markdown retains per-file diagnostics, infrastructure failures
use App error notifications, and older discoveries cannot replace a newer scope.
Provider execution and durable conversation qualification remain separate.

E-AI-077's admitted managed processor runs prompt preparation and capture-batch
scanning, normalization, journaling and publication on an awaited blocking
worker. The processor and its counted native authority remain owned through an
abandoned caller or unknown outcome; neither a raw fallback nor a replacement
processor may bypass the receipt fence. The synchronous launch/factory hooks
remain a separate adaptation gap. This implementation draft is unqualified while
verification is parked.

Progress publication and imperative task setup stay outside reactive dependency
tracking. Publishing status MUST NOT retrigger a chat or view effect that
started the work. The unchanged native-factory Chat/catalog story qualifies this
edge.

R1.3.8 database adapters await the shared worker outside the host resource
mutex. Commit forwarding is passive transport observation; it never starts
another indexer or owns the database lifetime. The retained metadata/index
scheduler moves separately under R3 rather than being recreated in the renderer.

Desktop History indexing uses the shared vault-owned scheduler. Renderer
progress is passive cached-status observation: no capture subscription, native
batch stepping or browser retry loop owns derived work. Closing an observer
drains its current request without stopping the native service. Backup pause,
renderer reload and zero clients preserve the owner until explicit vault close.
Shared public History observation and response validation MUST retain those
semantics; the Desktop adapter owns transport/admission, not a second scheduler.

## Native metadata default

Under LD-DB-001/002/003/004, LD-SESSION-001 and LD-NAV-004/006, the default and
`LAPIS_DESKTOP_METADATA_OWNER=core` MUST attach the public native indexing port
to the admitted Notes session before App construction. Explicit `renderer`
selection MAY retain compatibility mode; any other value MUST reject startup.
The native selection is fixed at process startup and MUST independently reject
renderer-mode controls, foreign windows and changed roots.

The port MUST share the existing opaque database session/connection admission
and passive change channel. Its typed command admits no filesystem path, SQL,
callback or independent database authority. Native operations MUST await the
existing core service outside the host resource mutex. Status observation MAY
run while an accepted refresh is pending. View close fences and drains accepted
transport calls and releases only observation; it MUST NOT stop the native owner
or release its writer authority. Vault close and Quit own service drain.

The API-owned MetadataCache observer selects compiled Markdown and compatible
declared projections, publishes existing status progress and suppresses renderer
metadata/projection writes. Unsupported custom contributions MUST remain visibly
unavailable. Failures MUST remain observable without a renderer fallback. Search
selection remains separate in the M16.4 metadata-only cohort. The M16.5 Search
intake MAY admit `select_search` and `disable_search` only on this same selected
Core authority with the source-qualified native Search adapter. Explicit
renderer selection MUST expose no native indexing port. Tasks ordered
writes/recovery remain separately selected. Other compiled projection controls
remain available through MetadataCache.

Qualification MUST cover exact default/admission failures, one shared transport,
passive refresh/disposal, external create/edit/rename/delete after client
detach, cold reopen/rebuild/idempotence and the retained Metadata/Search/Graph
views in the actual native workspace. Browser mocks cannot qualify native view
behavior.

## Staged native Search adoption

Under LD-NAV-001/002/003/005/007/008, the qualified public Search plugin MUST
reuse the App-owned observer and native database admission. Provider/chunking
declarations, refresh, rebuild and explicit disable MUST use typed Core
controls. Passive manager/view disposal MUST NOT stop the vault-owned service.
Unsupported providers MUST remain observable without a renderer writer or
scheduler fallback. Native embedding controls MAY continue through the existing
database actor; client document upsert/delete MUST remain denied under native
Search ownership.

The existing Search UI, progress, settings persistence, query restoration and
metadata handoffs MUST remain authoritative. Native-selected recovery actions
MUST use the same native rebuild control and reject an unavailable observer;
they MUST NOT write generated Search state through a client database fallback.

Qualification MUST independently cover default/admission, lexical and semantic
queries, provider replacement, retained native indexing after detach, disable
and re-enable, external create/edit/rename/delete, cold reopen/rebuild, the
original Metadata/Search/Graph journeys and visible recovery. Catalog evidence
MUST retain real production components and cannot qualify native ownership. The
hidden native API suite MUST include Search ownership; the headed suite MUST
also include the fresh-App safe-mode drain and re-enable journey.

## Plugin background jobs

### Requirements

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-JOB-001 | Desktop MUST admit plugin jobs through shared Core using installation-private storage and the same native vault client as metadata and editing. Renderer code MUST NOT own a scheduler or gain path authority through the job port.                                                                                                                                                   |
| LD-JOB-002 | Closing the main window while eligible jobs exist MUST hide it and retain native work and guarded editor state. Reopening MUST reveal the existing workspace. Explicit Quit and explicit vault close MUST preserve existing save checks and drain native services.                                                                                                                    |
| LD-JOB-003 | Cold startup MUST resume eligible job owners only through recorded native vault identities and revalidated roots. Invalid or unavailable roots MUST remain unavailable without inventing filesystem authority.                                                                                                                                                                        |
| LD-JOB-004 | Optional job system alerts MUST require explicit configuration and existing OS permission. Unattended execution MUST NOT prompt for permission; Lapis notification history MUST remain available when OS delivery fails.                                                                                                                                                              |
| LD-JOB-005 | Native metadata MUST be the default startup owner. Explicit renderer compatibility mode MUST disable background-job admission and controls so competing metadata writers cannot run. Default qualification MUST retain typed metadata, Search and Graph acceptance and cold native ownership checks.                                                                                  |
| LD-JOB-006 | Desktop network jobs MUST use the shared Core broker and explicit approved origins, methods and credential bindings. Renderer code MUST NOT supply an HTTP fallback or a second scheduler. Native cancellation, deadlines and external-effect recovery MUST retain the shared contract.                                                                                               |
| LD-JOB-007 | macOS job credentials MUST remain in native Keychain custody, scoped to the installation profile, vault, plugin and job. Job controls MUST accept write-only replacement/removal and return status without stored values. Existing foreground plugin credential behavior MUST remain unchanged.                                                                                       |
| LD-JOB-008 | Unattended credential reads MUST use a noninteractive per-query policy. Locked or unavailable custody MUST fail closed. Unsupported platforms MUST report native custody unavailable without falling back to renderer or plaintext persistence.                                                                                                                                       |
| LD-JOB-009 | Native plugin service grants and calls MUST use the admitted main-window Core client and explicit installation approval. The default registry grants nothing. Native trust, module/project admission, bounded messages and observer retirement MUST remain shared Core policy. Bank custody MUST use the existing scoped host backend; unsupported platforms refuse without fallback. |

## Registry intake

Published API `^0.6.20` and Workspace `^0.4.12` provide background-network
controls. [E-JOB-012](../history/E-JOB-012.md) binds one immutable Core pin,
accepted only on merged Server main. SDK overlays cannot qualify adoption. API
0.6.19's late-admission leave repair and registry/native qualification are
tracked in [E-JOB-014](../history/E-JOB-014.md). API 0.6.20 scopes metadata
refresh to the requesting domain. [E-JOB-028](../history/E-JOB-028.md) closes
its registry/native/source/catalog qualification and normal main merge;
[E-JOB-019](../history/E-JOB-019.md) retains the original intake.

Background jobs and credentials MUST share one Server revision across Core,
Protocol, Content, CLI and native fixtures. Keychain identities stay unchanged.
The reviewed helper regenerates SDK projection shape; other ranges, registry
integrities and private source pins remain unchanged.

[E-BANK-005](../history/E-BANK-005.md) qualifies the released API0.6.22 and
Profile0.3.3 dependency cohort through the complete source and cold Linux native
lanes. Renderer service-host wiring and Studio activation remain in the backlog.

## Native Linux qualification

The explicit `pnpm test:plugin-jobs:native` lane MUST run in an unprivileged
Omarchy-compatible Docker worker, with a real GTK/WebKit application and X11
window manager. It MUST retain the production bootstrap, metadata/Search/Graph
journeys, default/renderer admission tests and actual close/Quit background-job
checks. Its fresh profiles, test driver and optional-provider availability
belong to acceptance only; normal and e2e Rust configurations remain separate
checks. The receipt MUST identify source, dependency lock, native executable and
selected test families. Platform-specific system alerts retain their own OS
acceptance.

On-demand macOS notification acceptance MUST use a separately identified e2e
bundle and a fresh isolated profile. It MUST prove unattended denial leaves
undetermined permission unchanged, explicit foreground permission, actual
Notification Center delivery through the production job sink, and authorized
cold-process delivery. Send completion alone MUST NOT establish OS delivery. The
driver MUST remove only its isolated bundle's test alerts. This narrow OS
receipt grants no broader native CI parity or release qualification.

The e2e-only native admission receipt MAY observe successful restore, picker and
recent-vault admissions for the real Notes workspace. It MUST remain bounded and
passive, contain no resource token and introduce no production command or
writer.

Notification acceptance receipts MUST identify their phase. The default fresh
phase retains its unattended/NotDetermined assertions. An explicitly selected
authorized phase MUST verify existing approval and MUST NOT claim fresh
permission proof or reset OS permission. Separate receipts MUST match the exact
dedicated bundle and executable when combined with user-approved Settings
recovery ([E-JOB-010](../history/E-JOB-010.md)).

Native network acceptance uses a synthetic provider in
`tests/desktop/background-network.test.mjs`, collected in the headed Workspace
family on Linux. The explicit macOS `job-network` lane requires the isolated
bundle's source/hash receipt and verifies Keychain replacement/removal and
noninteractive unavailable reads. Its local OS receipt does not establish hosted
or release parity. Released SDK adoption and all 12 actual Linux native cases
pass in [E-JOB-011](../history/E-JOB-011.md) and
[E-JOB-012](../history/E-JOB-012.md). The actual isolated macOS Keychain journey
passes in [E-JOB-017](../history/E-JOB-017.md), including parent authentication,
rotation, removal and noninteractive ACL refusal.

Legacy macOS file-based Keychain ACLs can ignore query-only authentication UI
suppression. LD-JOB-008 MUST execute each background read in a bounded one-read
child of the same signed executable, before host/UI initialization. Only that
child MAY disable process-wide Keychain interaction; the foreground host MUST
retain its existing policy. Requests and bounded secret replies use private
pipes, never command arguments, logs or persistent files. Invalid helper input,
oversized output, process failure and timeout MUST fail closed and reap the
child. No plugin-supplied executable or credential namespace is admitted.

Before Keychain access, that helper MUST validate both its own active code and
its kernel-identified parent's active code against the same architecture's
CodeDirectory hash, and recheck parent continuity. An identifier, executable
path or caller-provided namespace alone MUST NOT authenticate the parent.
Malformed or legacy requests and foreign parents MUST receive only refusal. The
host MAY cache a bounded read-only code-signature inspection; its child MUST
receive a cleared environment. Every inspection/read subprocess MUST be bounded,
drained and reaped. Native acceptance MUST attempt both legacy and current
helper requests from a foreign process against an actual disposable credential,
then retain all positive host/network/custody assertions.
