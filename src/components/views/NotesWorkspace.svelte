<script lang="ts">
  import type { DesktopPluginHost } from "../../lib/native/plugin-credentials.ts";
  import { onMount, tick, untrack } from "svelte";
  import {
    App,
    installApplicationCompatibility,
    provideApplicationState,
    takeHostSyncService,
    registerDefaultDailyDocumentProvider,
    type VaultSession,
    type AppSafeModeState,
    type AppPluginDistributionOptions,
  } from "@lapis-notes/api";
  import {
    WorkspaceShell,
    DesktopWorkspaceStartup,
    DesktopRecoveryBanner,
  } from "@lapis-notes/workspace";
  import { registerDesktopSettings } from "../../lib/notes/notes-settings.ts";
  import { notesNavigation } from "../../lib/notes/notes-navigation.ts";
  import type {
    WorkspaceStartupFailure,
    WorkspaceStartupTask,
  } from "@lapismd/design-core/workspace/startup";
  import {
    startNotes,
    startupTasks,
    StartupPhaseError,
  } from "../../lib/notes/notes-startup.ts";
  import { unavailableDesktopPlugins } from "../../lib/notes/plugin-policy.ts";
  import { registerDesktopPluginBrowser } from "../../lib/notes/notes-plugin-browser.ts";
  import { NotesRecovery } from "../../lib/notes/notes-recovery.svelte.ts";
  import FileConflicts from "../files/FileConflicts.svelte";
  import { disposeNotesWorkspace } from "../../lib/notes/notes-dispose.ts";
  import { getWorkspaceHostBinding } from "@lapis-notes/api/workspace-host";
  import { attachNotesUrls } from "../../lib/notes/notes-integration.ts";
  import type { DesktopUrlDelivery } from "../../lib/native/integration-urls.ts";
  import { bindHostLifecycleFailure } from "../../lib/desktop/host-lifecycle-failure.ts";

  import type { TerminalFactory } from "../../lib/terminal/terminal-binding.ts";
  import type { NativeChatHost } from "@lapis-notes/app-profile/native-chat";
  import type { AiFactory } from "../../lib/ai/plugin/services.ts";
  import type { RepositoryFactory } from "@lapis-notes/history/repository/controllers/services";
  import type {
    DesktopPopouts,
    PopoutFactory,
  } from "../../lib/desktop/workspace-popouts.ts";
  import { notesBundledPlugins } from "./notes-bundled-plugins.ts";

  let {
    session,
    hostFailure = "",
    pluginHost,
    pluginDistributionOptions,
    createTerminal,
    createRex,
    createAi,
    nativeChat,
    createRepository,
    createPopouts,
    cliSettings,
    onBack,
    onReady,
    onRestart,
    safeMode,
    urlDelivery,
  }: {
    session: VaultSession;
    hostFailure?: string;
    pluginHost?: DesktopPluginHost;
    pluginDistributionOptions?: AppPluginDistributionOptions;
    createTerminal?: TerminalFactory;
    createRex?: import("../../lib/terminal/rex-binding.ts").RexFactory;
    createAi?: AiFactory;
    nativeChat?: (app: App) => NativeChatHost;
    createRepository?: RepositoryFactory;
    createPopouts?: PopoutFactory;
    cliSettings?: import("@lapis-notes/ui/cli").CliSettingsHost;
    onBack(): Promise<void>;
    onReady(): Promise<void>;
    onRestart(mode: AppSafeModeState): Promise<void>;
    safeMode: AppSafeModeState;
    urlDelivery: DesktopUrlDelivery;
  } = $props();
  const app = untrack(
    () =>
      new App({
        version: "0.1.0",
        session,
        ...pluginHost,
        pluginDistributionOptions,
        unavailablePlugins:
          createAi || nativeChat ? {} : unavailableDesktopPlugins,
        safeMode,
        workspaceShell: { notifications: true },
        markdownRenderer: async () => {},
      }),
  );
  const bundled = untrack(() =>
    notesBundledPlugins(
      app,
      createTerminal,
      createAi,
      createRepository,
      nativeChat,
      createRex,
    ),
  );
  provideApplicationState(app);
  const releaseCompatibility = installApplicationCompatibility(app);
  const sync = takeHostSyncService(app);
  const disposePluginSettings = registerDesktopSettings(app, () => cliSettings);
  const disposePluginBrowser = registerDesktopPluginBrowser(app);
  const dailyDocumentProvider = registerDefaultDailyDocumentProvider(app);
  const lifecycle = bindHostLifecycleFailure(app);
  let ready = $state(false);
  let popouts = $state.raw<DesktopPopouts>();
  let busy = $state(true);
  let error = $state("");
  let startupFailure = $state<WorkspaceStartupFailure | null>(null);
  const recovery = untrack(() => new NotesRecovery(app, onRestart));
  let tasks = $state<WorkspaceStartupTask[]>(startupTasks());
  let stopMetadataTracking: (() => void) | undefined;
  let stopUrls: (() => void) | undefined;
  let startup: Promise<void>;
  let shutdown: Promise<void> | undefined;
  let disposed = false;
  let coreDisposed = false;
  let section: HTMLElement | undefined;
  const workspaceNavigation = $derived(
    notesNavigation(session.profile?.name ?? "Lapis Notes", back),
  );

  function setTask(
    id: string,
    status: WorkspaceStartupTask["status"],
    detail?: string,
  ): void {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, status, detail } : task,
    );
  }

  async function initialize(): Promise<void> {
    try {
      await startNotes(app, {
        registerBundledPlugins: bundled.register,
        setTask,
        onMetadataTracking: (stop) => {
          stopMetadataTracking = stop;
        },
        onReady,
      });
      if (!shutdown) popouts = await createPopouts?.(app);
      ready = true;
      await tick();
      try {
        await getWorkspaceHostBinding(app.workspace).controller.start();
      } catch (failure) {
        ready = false;
        setTask("layout", "failed");
        throw new StartupPhaseError("layout", failure);
      }
      if (!shutdown) stopUrls = attachNotesUrls(app, urlDelivery);
    } catch (failure) {
      const task =
        failure instanceof StartupPhaseError ? failure.task : "vault";
      const cause =
        failure instanceof StartupPhaseError ? failure.failure : failure;
      const result = recovery.failure(task, cause);
      startupFailure = {
        ...result,
        actions: [
          ...(result.actions ?? []),
          { id: "back", label: "Back to vaults", onSelect: back },
        ],
      };
    } finally {
      busy = false;
    }
  }

  $effect(() => {
    const message = ready ? error || hostFailure : "";
    if (message) lifecycle.publish(message);
    else lifecycle.clear();
  });

  onMount(() => {
    startup = initialize();
    return () => {
      lifecycle.dispose();
      if (!disposed)
        void dispose().catch((failure) =>
          console.error("Notes teardown failed", failure),
        );
    };
  });

  export function dispose(mode: "close" | "reload" = "close"): Promise<void> {
    if (shutdown) return shutdown;
    if (disposed) return Promise.resolve();
    busy = true;
    stopUrls?.();
    stopUrls = undefined;
    error = "";
    shutdown = (async () => {
      const focused = section?.ownerDocument.activeElement;
      // Settings and editor controls can be portalled outside this section.
      if (focused instanceof HTMLElement) focused.blur();
      await tick();
      await startup;
      await popouts?.fence();
      popouts?.blurFocused();
      await tick();
      busy = true;
      if (!coreDisposed) {
        await disposeNotesWorkspace(app, {
          popouts,
          prepareLeave: () => bundled.prepareLeave(mode),
          resumeLeave: () => bundled.resumeLeave(),
          beforeDispose: async () => {
            ready = false;
            await tick();
          },
          stopMetadataTracking,
          disposeSync: () => sync.dispose(),
          disposeSettings: disposePluginSettings,
          disposeBrowser: disposePluginBrowser,
          complete: () => {
            coreDisposed = true;
          },
          canResume: () => ready && !coreDisposed,
        });
      }
      await app.fileEditingSessions.dispose();
      await session.close();
      bundled.dispose();
      dailyDocumentProvider.dispose();
      releaseCompatibility();
      disposed = true;
    })().catch(async (failure) => {
      shutdown = undefined;
      error = failure instanceof Error ? failure.message : String(failure);
      busy = false;
      if (ready && !coreDisposed) {
        await popouts?.resume();
        stopUrls = attachNotesUrls(app, urlDelivery);
      }
      throw failure;
    });
    return shutdown;
  }

  async function back(): Promise<void> {
    busy = true;
    error = "";
    try {
      await dispose();
      await onBack();
    } catch (failure) {
      error = failure instanceof Error ? failure.message : String(failure);
      busy = false;
    }
  }

  export async function openVaults(): Promise<void> {
    if (busy || disposed) return;
    await back();
  }

  export function canEdit(): boolean {
    return ready && !busy && !disposed;
  }
</script>

<section
  bind:this={section}
  class="notes-session"
  data-notes-ready={ready && !busy}
  role="group"
  aria-label="Notes workspace"
  aria-busy={busy}
>
  {#if ready}
    <div class="notes-session-workspace" inert={busy}>
      <WorkspaceShell
        {app}
        popoutHost={popouts?.host ?? null}
        {workspaceNavigation}
        workspaceLabel={session.profile?.name}
      />
    </div>
    {#if app.safeMode.active}
      <DesktopRecoveryBanner
        reasons={recovery.reasons}
        lastFailure={app.safeMode.lastStartupFailure?.message}
        message={recovery.message}
        metadataBusy={recovery.metadataBusy}
        searchBusy={recovery.searchBusy}
        disabled={busy}
        onRebuildMetadata={() => recovery.rebuild("metadata")}
        onRebuildSearch={() => recovery.rebuild("search")}
        onRestart={() => recovery.normal()}
      />
    {/if}
  {:else}
    <DesktopWorkspaceStartup {tasks} failure={startupFailure} />
    {#if recovery.message}<p role="status">{recovery.message}</p>{/if}
  {/if}
  <FileConflicts {app} disabled={busy} />
</section>
