import type { App, PluginManifest } from "@lapis-notes/api";
import { TerminalMuxPlugin } from "@lapis-notes/lapis-plugin-terminal";
import {
  createOwnedRex,
  disposeOwnedRex,
  releaseOwnedRex,
} from "../../lib/terminal/rex-binding.ts";

/**
 * The shared plugin's Rex views beside Desktop's own Terminal (LD-REX-001):
 * the `rex` identity carries only Rex windows, commands and settings, so the
 * desktop-owned `terminal` plugin keeps its shells.
 */
export class DesktopRexPlugin extends TerminalMuxPlugin {
  constructor(app: App, manifest?: PluginManifest) {
    super(app, manifest, createOwnedRex(app).sessions);
  }

  override async onload(): Promise<void> {
    await super.onload();
    this.registerEvent(
      this.app.workspaceTrust.on("changed", ({ trusted }) => {
        if (!trusted) releaseOwnedRex(this.app, "close");
      }),
    );
  }

  override onunload(): void {
    super.onunload?.();
    disposeOwnedRex(this.app);
  }
}
