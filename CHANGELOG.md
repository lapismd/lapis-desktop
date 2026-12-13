# @lapismd/lapis-desktop

## 202612.13.0-rc.1

### Minor Changes

- 34b5ff1: Open Rex sessions in Desktop beside the Terminal: attach to the local
  Rex Server's sessions and work in their windows, splits and panes.

### Patch Changes

- 509f7be: Expose packaged plugin skills to authorized CLI and MCP clients
  through the Desktop loopback listener.
- f0ce227: Keep the macOS Keychain adapter clean under strict Clippy so native
  macOS checks run to completion. Credential storage behaves as before.
- b8f985e: Ask Google for `openid email` during Contacts sign-in so Desktop can
  identify the connected account.
- 3e1bd45: Add Google sign-in for the Contacts plugin through the system
  browser, with OAuth state kept in the plugin's Keychain scope.
- e93fdc2: Use the shared Terminal plugin for local shells and Rex sessions in
  Desktop, preserving existing Terminal settings.
- 31ff821: Expose approved plugin operations through Desktop's loopback CLI and
  MCP connection when the selected vault has a verified, enabled installation.
- c225c92: Add a native terminal path over the vault's app-core client: each
  window's shells start in the vault's start folder with only a fenced set of
  host variables, and stop when that window releases its Terminal.

## 202612.3.0-rc.1

### Patch Changes

- 2cb9397: Add an installation-approved native plugin-service IPC port backed by
  shared Core admission and custody. Beancount remains opt-in, with main-window
  and native-metadata guards and no renderer or plaintext fallback.
- 8b5ecbc: Adopt released Notes API 0.6.22 and App Profile 0.3.3 for the native
  plugin-services SDK and optional capability declarations.

## 202611.29.0-rc.2

### Patch Changes

- 73ce739: Adopt the published API repair that scopes metadata refresh to its
  requesting domain, preserving background-job scheduling and host ownership.
- e97d53e: Map generated Preview versions to their canonical governance and
  distribution chapters before exact-source main qualification.

## 202611.29.0-rc.1

### Patch Changes

- cc8c909: Add isolated, on-demand macOS qualification for background-job
  notification permission and delivery. Ordinary application bundles retain
  their existing notification behavior.
- d265d68: Adopt UTC calendar versions for Preview releases, keep Apple bundle
  versions monotonic independently, and preserve published release evidence when
  preparing the next reviewed version.
- 7979ec7: Admit shared native network jobs with isolated macOS Keychain
  credential custody and noninteractive unattended reads.

## 2026.31.6-rc.5

### Minor Changes

- a59b697: Support opt-in native plugin background jobs while the window is
  closed, with explicit Quit draining, private checkpoints, runner handoff and
  optional local alerts. Select native metadata by default while retaining
  explicit renderer compatibility mode.

### Patch Changes

- 4d9121c: Use a shared OS credential adapter for Repository, forge accounts,
  AI, Sync, and explicitly approved plugins. Existing native keychain
  identifiers are preserved.

## 2026.31.6-rc.4

### Patch Changes

- c55ba51: Include the bundled Markdown skills resource in Linux preview
  packages so the installed application can start, and reject incomplete startup
  resources during package verification.

## 2026.31.6-rc.3

### Patch Changes

- b2c0a6d: Deliver the shared Desktop MCP listener and approved local CLI
  discovery, automate verified preview releases through Changesets version PRs,
  and prepare standalone CLI Homebrew distribution.
- e9f357f: Adopt the published API localization fix and patched i18next peer,
  preserving the single API context and existing native source pins.
