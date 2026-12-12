import {
  createNativeChatPlugin,
  prepareNativeChatLeave,
  type NativeChatHost,
} from "@lapis-notes/app-profile/native-chat";
import type { App } from "@lapis-notes/api";
import { TerminalPlugin } from "../terminal/terminal-plugin.ts";
import { DesktopRexPlugin } from "../terminal/rex-plugin.ts";
import {
  bindRex,
  releaseOwnedRex,
  type RexFactory,
} from "../../lib/terminal/rex-binding.ts";
import { AiPlugin } from "../ai/plugin/ai-plugin.ts";
import { RepositoryPlugin } from "@lapis-notes/history/repository";
import {
  bindRepository,
  prepareRepositoryLeave,
  type RepositoryFactory,
} from "@lapis-notes/history/repository";
import { terminalEnabledByDefault } from "../../lib/terminal/terminal-preferences.ts";
import { aiEnabledByDefault } from "../../lib/ai/plugin/preferences.ts";
import {
  bindTerminal,
  prepareTerminalLeave,
  type TerminalFactory,
} from "../../lib/terminal/terminal-binding.ts";
import {
  bindAi,
  prepareAiLeave,
  type AiFactory,
} from "../../lib/ai/plugin/services.ts";

/** Composition stays beside NotesWorkspace; reusable policy does not import UI. */
export function notesBundledPlugins(
  app: App,
  terminal?: TerminalFactory,
  ai?: AiFactory,
  repository?: RepositoryFactory,
  nativeChat?: (app: App) => NativeChatHost,
  rex?: RexFactory,
) {
  if (terminal) bindTerminal(app, terminal);
  if (rex) bindRex(app, rex);
  if (ai && nativeChat) throw new Error("Only one AI owner may be selected");
  const unbind = ai ? bindAi(app, ai) : () => {};
  const unbindHistory = repository ? bindRepository(app, repository) : () => {};
  return {
    async register(): Promise<void> {
      if (repository)
        app.plugins.registerStaticPlugins([
          { plugin: RepositoryPlugin, required: false, enabledByDefault: true },
        ]);
      if (terminal)
        app.plugins.registerStaticPlugins([
          {
            plugin: TerminalPlugin,
            required: false,
            enabledByDefault: await terminalEnabledByDefault(app),
          },
        ]);
      if (rex)
        app.plugins.registerStaticPlugins([
          { plugin: DesktopRexPlugin, required: false, enabledByDefault: true },
        ]);
      if (nativeChat)
        app.plugins.registerStaticPlugins([
          {
            plugin: createNativeChatPlugin(nativeChat),
            required: false,
            enabledByDefault: await aiEnabledByDefault(app),
          },
        ]);
      if (ai)
        app.plugins.registerStaticPlugins([
          {
            plugin: AiPlugin,
            required: false,
            enabledByDefault: await aiEnabledByDefault(app),
          },
        ]);
    },
    async prepareLeave(mode: "close" | "reload"): Promise<void> {
      const history = app.plugins.plugins.get("repository-history");
      if (history instanceof RepositoryPlugin)
        await history.backup?.prepareLeave();
      prepareTerminalLeave(app, mode);
      releaseOwnedRex(app, mode);
      prepareAiLeave(app, mode);
      prepareNativeChatLeave(app, mode === "reload" ? "detach" : "close");
      prepareRepositoryLeave(app, mode);
    },
    async resumeLeave(): Promise<void> {
      const history = app.plugins.plugins.get("repository-history");
      if (history instanceof RepositoryPlugin)
        await history.backup?.resumeLeave();
    },
    dispose() {
      unbindHistory();
      unbind();
    },
  };
}
