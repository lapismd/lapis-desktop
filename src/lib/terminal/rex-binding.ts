import type { App } from "@lapis-notes/api";
import type { TerminalSessionClient } from "@lapis-notes/lapis-plugin-terminal";

/** One App's Rex mirror: pane I/O for the shared Rex plugin plus release. */
export type RexHost = {
  readonly sessions: TerminalSessionClient;
  /** Reload keeps held sessions for the same window; close detaches them. */
  release(mode: "close" | "reload"): Promise<void>;
  /** Stops every read; the host is unusable after. */
  dispose(): void;
};
export type RexFactory = (app: App) => RexHost;

const bindings = new WeakMap<App, RexFactory>();
const active = new WeakMap<App, RexHost>();

export function bindRex(app: App, factory: RexFactory): void {
  bindings.set(app, factory);
}

export function createOwnedRex(app: App): RexHost {
  const factory = bindings.get(app);
  if (!factory) throw new Error("Rex is not bound to this App");
  const host = factory(app);
  active.set(app, host);
  return host;
}

export function releaseOwnedRex(app: App, mode: "close" | "reload"): void {
  void active
    .get(app)
    ?.release(mode)
    .catch((error) => reportRexError(app, error));
}

/** Plugin unload: detach held sessions, then stop the host for good. */
export function disposeOwnedRex(app: App): void {
  const host = active.get(app);
  if (!host) return;
  active.delete(app);
  void host
    .release("close")
    .catch((error) => reportRexError(app, error))
    .finally(() => host.dispose());
}

export function reportRexError(app: App, error: unknown): void {
  app.notifications.notify({
    id: "rex-error",
    title: "Rex",
    message: error instanceof Error ? error.message : String(error),
    severity: "error",
    source: "rex",
  });
}
