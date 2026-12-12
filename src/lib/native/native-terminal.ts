import type { App } from "@lapis-notes/api";
import { invoke } from "@tauri-apps/api/core";
import {
  createCommandMuxClient,
  createCommandTerminalClient,
} from "@lapis-notes/lapis-plugin-terminal";
import {
  createTerminalHost,
  type TerminalHost,
} from "../terminal/terminal-host.ts";
import { reportTerminalError } from "../terminal/terminal-binding.ts";
import { reportRexError } from "../terminal/rex-errors.ts";
import type { RexInvoke } from "../terminal/rex-transport.ts";
import type { VaultDescriptor } from "./vault-client.ts";

/** Desktop's Terminal and Rex host for one App and its admitted vault. */
export function createNativeTerminal(
  app: App,
  vault: Pick<VaultDescriptor, "sessionId">,
  call: RexInvoke = invoke,
): TerminalHost {
  return createTerminalHost(
    app,
    vault,
    call,
    {
      terminal: (error) => reportTerminalError(app, error),
      rex: (error) => reportRexError(app, error),
    },
    { terminal: createCommandTerminalClient, mux: createCommandMuxClient },
  );
}
