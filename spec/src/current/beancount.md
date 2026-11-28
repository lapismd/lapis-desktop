# Native Beancount application service

## Requirements

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-BEAN-001 | Desktop MUST inject the public `NativeBeancount` port into each admitted Notes vault session and expose only the generated `vault_beancount` command to the local main window. The command MUST reuse that session's Core client and MUST reject foreign windows, origins and revoked admissions.                                                                                                                                                                                                                                     |
| LD-BEAN-002 | Requests MUST retain their version, stable identity, ledger-relative `.beancount` path, bounded route, query and body. They MUST NOT carry vault, plugin, credential-store, native-path or secret authority. Replies MUST preserve request identity; renderer transport failures MUST remain visible and MUST NOT be replayed. Passive App detach MUST drain accepted work before host release.                                                                                                                                       |
| LD-BEAN-003 | The Desktop executor MUST resolve Beancount credentials only through the host's vault- and plugin-scoped Keychain service. Core MUST persist authoritative settings, provider checkpoints, fetched transaction identities, review decisions, accepted ledger mutations and operation receipts under `.lapis/beancount/`; database projections MUST remain recreatable. Provider work MUST be deduplicated by request identity and retain explicit cold-restart, rotation, isolation, stale-write and interrupted-write qualification. |

## Staged Desktop intake

The Desktop transport follows the native Tasks boundary without selecting Tasks,
metadata or editing ownership. `NativeBeancount` is an App-owned observation
port: closing a Studio leaf does not retire accepted work, while App teardown
fences new requests and drains accepted calls before closing the admitted vault
client.

The renderer supplies only the generated request and its existing opaque vault
session ID to Tauri. The host's exact local main-window permission admits the
command, then resolves the existing Core client. Core validates ledger-relative
paths, bounds request and reply bodies, serializes ledger operations and records
durable replay receipts. Reusing a request identity with different content
fails.

The current transport selects an explicit host executor seam. An unavailable
executor reports a native unsupported error; the renderer does not substitute
fixture work. Lunch Flow, Monzo, Starling, merchant enrichment, rules and hosted
Server adoption remain incomplete until the provider and installed-host gates in
LD-BEAN-003 pass.

## Qualification boundary

Source qualification covers generated DTO compatibility, exact IPC arguments,
main-window capability registration, admitted-client reuse, durable duplicate
replay and absence of renderer-supplied host authority. It does not qualify a
provider, Keychain access, installed plugin, native WebView journey, hosted
Server, distribution or publication.
