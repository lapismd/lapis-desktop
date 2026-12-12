import type { App } from "@lapis-notes/api";
import type {
  createCommandMuxClient,
  createCommandTerminalClient,
  TerminalCommandTransport,
  TerminalSessionClient,
  TerminalWireOutput,
} from "@lapis-notes/lapis-plugin-terminal";
import {
  nativeRexTransport,
  REX_READ_WAIT_MS,
  rexAdmission,
  type RexInvoke,
} from "./rex-transport.ts";

export type TerminalLeaveMode = "close" | "reload";

/**
 * One App's Terminal host (LD-TERM-001..003): the shared plugin's plain
 * sessions over the window's app-core client, with the Rex mirror composed in
 * as `sessions.mux`.
 */
export type TerminalHost = {
  readonly sessions: TerminalSessionClient;
  /** A guarded leave: reload keeps every shell for the next renderer. */
  prepareLeave(mode: TerminalLeaveMode): void;
  /**
   * Release this window's admissions. Close stops its shells and detaches its
   * Rex sessions; reload keeps both. The host is unusable after.
   */
  shutdown(): Promise<void>;
};

/**
 * This window's plain-terminal admission. Nothing reaches the host while the
 * workspace is untrusted or in Safe Mode; a failed admission is retried.
 */
export function terminalAdmission(
  open: () => boolean,
  sessionId: string,
  call: RexInvoke,
) {
  let admitted: Promise<void> | null = null;
  return {
    ready(): Promise<void> {
      if (!open())
        return Promise.reject(
          new Error("Terminal is disabled in this workspace"),
        );
      admitted ??= call<void>("desktop_terminal_admit", { sessionId }).catch(
        (error) => {
          admitted = null;
          throw error;
        },
      );
      return admitted;
    },
    /** Retryable: admission is forgotten only once the host confirms. */
    async release(mode: TerminalLeaveMode): Promise<void> {
      if (admitted === null) return;
      await call("desktop_terminal_release", { reload: mode === "reload" });
      admitted = null;
    },
  };
}

/** The plugin's plain-session transport over Desktop's terminal IPC. */
export function nativeTerminalTransport(
  ready: () => Promise<void>,
  call: RexInvoke,
): TerminalCommandTransport {
  return {
    async command(command) {
      await ready();
      return call("desktop_terminal_command", { command });
    },
    async output(sessionId, cursor, signal, accept) {
      await ready();
      const output = await call<TerminalWireOutput>("desktop_terminal_output", {
        sessionId,
        cursor,
        waitMs: REX_READ_WAIT_MS,
      });
      if (!signal.aborted) accept(output);
    },
  };
}

/** The shared plugin's client factories, injected so tests run without it. */
export type TerminalClients = {
  terminal: typeof createCommandTerminalClient;
  mux: typeof createCommandMuxClient;
};

export function createTerminalHost(
  app: Pick<App, "safeMode" | "workspaceTrust">,
  vault: { sessionId: string },
  call: RexInvoke,
  report: { terminal(error: unknown): void; rex(error: unknown): void },
  clients: TerminalClients,
): TerminalHost {
  const open = () =>
    !app.safeMode.disableOptionalCorePlugins && app.workspaceTrust.trusted;
  const rex = rexAdmission(app, vault.sessionId, call);
  const plain = terminalAdmission(open, vault.sessionId, call);
  const mux = clients.mux(nativeRexTransport(rex.ready, call), {
    available: rex.open,
    unavailableReason: () => "Rex is disabled in this workspace",
    disabledReason: "Start Rex on this computer to open its sessions here.",
    report: report.rex,
  });
  const client = clients.terminal(nativeTerminalTransport(plain.ready, call), {
    available: open,
    unavailableReason: () => "Terminal is disabled in this workspace",
    // A cold restart shows Start instead of launching shells (LD-TERM-003).
    launch: "explicit",
    // The start folder comes from admitted vault settings (LD-TERM-001).
    forwardCwd: false,
    mux,
    report: report.terminal,
  });
  let leaving: TerminalLeaveMode | null = null;
  let shutdown: Promise<void> | null = null;
  let detached: Promise<void> | null = null;
  return {
    sessions: client.sessions,
    prepareLeave(mode) {
      leaving = mode;
      // Fence new work; on close the native release stops this window's shells.
      client.suspend();
    },
    shutdown() {
      shutdown ??= (async () => {
        const mode = leaving ?? "close";
        const failures: unknown[] = [];
        const attempt = async (work: () => Promise<void>) => {
          try {
            await work();
          } catch (error) {
            failures.push(error);
          }
        };
        // Stops reads and makes view stops local. Native release then retires
        // this window's client, which stops only its shells on close.
        client.suspend();
        if (mode === "close") await attempt(() => (detached ??= mux.close()));
        await attempt(() => plain.release(mode));
        await attempt(() => rex.release(mode));
        if (failures.length)
          throw new AggregateError(
            failures,
            `Terminal cleanup failed: ${failures.map(String).join("; ")}`,
          );
        client.dispose();
        mux.dispose();
      })().catch((error) => {
        shutdown = null;
        throw error;
      });
      return shutdown;
    },
  };
}
