import type { App, PluginManifest } from "@lapis-notes/api";
import {
  TerminalPlugin,
  type TerminalSessionClient,
} from "@lapis-notes/lapis-plugin-terminal";
import {
  createOwnedTerminal,
  releaseOwnedTerminal,
  reportTerminalError,
} from "../../lib/terminal/terminal-binding.ts";
import { migrateTerminalData } from "../../lib/terminal/terminal-data.ts";
import type { TerminalHost } from "../../lib/terminal/terminal-host.ts";

/**
 * A stable session client over the current load's host. The plugin manager
 * keeps one plugin instance across disable and enable, so each load gets a
 * fresh host while the shared plugin keeps this client (LD-TERM-002). Every
 * new shell first drains admitted data operations (LD-TERM-001).
 */
function currentHostSessions(
  app: App,
  host: () => TerminalHost | null,
): TerminalSessionClient {
  const sessions = () => {
    const current = host();
    if (!current) throw new Error("Terminal is disabled");
    return current.sessions;
  };
  return {
    get available() {
      return host()?.sessions.available ?? false;
    },
    get reason() {
      const current = host();
      return current ? current.sessions.reason : "Terminal is disabled";
    },
    // Fixed for the plugin's life; every host launches explicitly.
    launch: "explicit",
    get mux() {
      return host()?.sessions.mux;
    },
    async attach(id) {
      return (await sessions().attach?.(id)) ?? false;
    },
    async create(options) {
      const target = sessions();
      await app.fileEditingSessions.settleOperations();
      return target.create(options);
    },
    write: (id, data) => sessions().write(id, data),
    resize: (id, cols, rows) => sessions().resize(id, cols, rows),
    stop: (id) => host()?.sessions.stop(id) ?? Promise.resolve(),
    onOutput: (listener) => sessions().onOutput(listener),
    onExit: (listener) => sessions().onExit(listener),
  };
}

/**
 * The bundled `terminal` plugin (LD-PLUG-001, LD-TERM-001): the shared
 * package over Desktop's native host, with Rex as its multiplexer.
 */
export class DesktopTerminalPlugin extends TerminalPlugin {
  #host: TerminalHost | null = null;

  constructor(app: App, manifest?: PluginManifest) {
    const current: { plugin?: DesktopTerminalPlugin } = {};
    super(
      app,
      manifest,
      currentHostSessions(app, () => current.plugin?.host ?? null),
    );
    current.plugin = this;
  }

  /** This load's host; none while the plugin is disabled. */
  get host(): TerminalHost | null {
    return this.#host;
  }

  override async onload(): Promise<void> {
    this.#host = createOwnedTerminal(this.app);
    const migrated = await migrateTerminalData(
      this.app.vault.adapter,
      await this.loadData(),
    );
    if (migrated) await this.saveData(migrated);
    await super.onload();
    this.registerEvent(
      this.app.workspaceTrust.on("changed", ({ trusted }) => {
        if (!trusted) this.#release();
      }),
    );
  }

  override async onunload(): Promise<void> {
    await super.onunload();
    const host = this.#host;
    this.#host = null;
    if (host) await releaseOwnedTerminal(this.app, host);
  }

  #release(): void {
    const host = this.#host;
    if (!host) return;
    void releaseOwnedTerminal(this.app, host).catch((error) =>
      reportTerminalError(this.app, error),
    );
  }
}
