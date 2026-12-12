import type { App, PluginManifest } from "@lapis-notes/api";
import { TerminalPlugin } from "@lapis-notes/lapis-plugin-terminal";
import {
  createOwnedTerminal,
  releaseOwnedTerminal,
  reportTerminalError,
} from "../../lib/terminal/terminal-binding.ts";
import { migrateTerminalData } from "../../lib/terminal/terminal-data.ts";
import type { TerminalHost } from "../../lib/terminal/terminal-host.ts";
import type { TerminalSessionClient } from "@lapis-notes/lapis-plugin-terminal";

/** Every new shell first drains admitted data operations (LD-TERM-001). */
function settledCreates(
  app: App,
  sessions: TerminalSessionClient,
): TerminalSessionClient {
  return Object.create(sessions, {
    create: {
      value: async (...args: Parameters<TerminalSessionClient["create"]>) => {
        await app.fileEditingSessions.settleOperations();
        return sessions.create(...args);
      },
    },
  });
}

/**
 * The bundled `terminal` plugin (LD-PLUG-001, LD-TERM-001): the shared
 * package over Desktop's native host, with Rex as its multiplexer.
 */
export class DesktopTerminalPlugin extends TerminalPlugin {
  readonly #host: TerminalHost;

  constructor(app: App, manifest?: PluginManifest) {
    const host = createOwnedTerminal(app);
    super(app, manifest, settledCreates(app, host.sessions));
    this.#host = host;
  }

  override async onload(): Promise<void> {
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
    await releaseOwnedTerminal(this.app, this.#host);
  }

  #release(): void {
    void releaseOwnedTerminal(this.app, this.#host).catch((error) =>
      reportTerminalError(this.app, error),
    );
  }
}
