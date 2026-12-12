import type { App } from "@lapis-notes/api";
import { invoke } from "@tauri-apps/api/core";
import { createCommandMuxClient } from "@lapis-notes/lapis-plugin-terminal";
import { reportRexError, type RexHost } from "../terminal/rex-binding.ts";
import {
  nativeRexTransport,
  rexAdmission,
  type RexInvoke,
} from "../terminal/rex-transport.ts";
import type { VaultDescriptor } from "./vault-client.ts";

/** Desktop's Rex host for one App and its admitted vault (LD-REX-001..003). */
export function createNativeRex(
  app: App,
  vault: Pick<VaultDescriptor, "sessionId">,
  call: RexInvoke = invoke,
): RexHost {
  const admission = rexAdmission(app, vault.sessionId, call);
  const client = createCommandMuxClient(
    nativeRexTransport(admission.ready, call),
    {
      available: admission.open,
      unavailableReason: () => "Rex is disabled in this workspace",
      disabledReason: "Start Rex on this computer to open its sessions here.",
      report: (error) => reportRexError(app, error),
    },
  );
  return {
    sessions: client.sessions,
    async release(mode) {
      if (mode === "close") await client.close();
      await admission.release(mode);
    },
    dispose: () => client.dispose(),
  };
}
