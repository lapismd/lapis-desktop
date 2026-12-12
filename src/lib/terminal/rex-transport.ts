import type { App } from "@lapis-notes/api";
import type { MuxCommandTransport } from "@lapis-notes/lapis-plugin-terminal";

export type RexInvoke = <T>(
  command: string,
  args: Record<string, unknown>,
) => Promise<T>;

/** How long one native output or event read waits for news (LD-REX-002). */
export const REX_READ_WAIT_MS = 1_000;

/**
 * This window's Rex admission (LD-REX-001). Nothing reaches Rex while the
 * workspace is untrusted or in Safe Mode; the first call admits the window's
 * vault, and a failed admission is retried by the next call.
 */
export function rexAdmission(
  app: Pick<App, "safeMode" | "workspaceTrust">,
  sessionId: string,
  call: RexInvoke,
) {
  const open = () =>
    !app.safeMode.disableOptionalCorePlugins && app.workspaceTrust.trusted;
  let admitted: Promise<void> | null = null;
  return {
    open,
    ready(): Promise<void> {
      if (!open())
        return Promise.reject(new Error("Rex is disabled in this workspace"));
      admitted ??= call<void>("desktop_rex_admit", { sessionId }).catch(
        (error) => {
          admitted = null;
          throw error;
        },
      );
      return admitted;
    },
    /** Reload keeps this window's held sessions; close detaches them. */
    async release(mode: "close" | "reload"): Promise<void> {
      if (admitted === null) return;
      await call("desktop_rex_release", { reload: mode === "reload" });
      admitted = null;
    },
  };
}

/**
 * The shared plugin's command transport over Desktop's Rex IPC. Every call
 * first awaits `ready`; an aborted read drops its late result.
 */
export function nativeRexTransport(
  ready: () => Promise<void>,
  call: RexInvoke,
): MuxCommandTransport {
  type Accepted<T> = T extends (batch: infer B) => void ? B : never;
  return {
    async command(command) {
      await ready();
      return call("desktop_rex_command", { command });
    },
    async outputs(streams, signal, accept) {
      await ready();
      const batch = await call<Accepted<typeof accept>>("desktop_rex_outputs", {
        streams: streams.map(([id, cursor]) => [id, cursor]),
        waitMs: REX_READ_WAIT_MS,
      });
      if (!signal.aborted) accept(batch);
    },
    async events(cursor, signal, accept) {
      await ready();
      const batch = await call<Accepted<typeof accept>>("desktop_rex_events", {
        cursor,
        waitMs: REX_READ_WAIT_MS,
      });
      if (!signal.aborted) accept(batch);
    },
  };
}
