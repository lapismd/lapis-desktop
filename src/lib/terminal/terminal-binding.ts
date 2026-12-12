import type { App } from "@lapis-notes/api";
import type { TerminalHost, TerminalLeaveMode } from "./terminal-host.ts";

export type TerminalFactory = (app: App) => TerminalHost;
const active = new WeakMap<App, TerminalHost>();
const bindings = new WeakMap<App, TerminalFactory>();
export function bindTerminal(app: App, factory: TerminalFactory): void {
  bindings.set(app, factory);
}
export function createOwnedTerminal(app: App): TerminalHost {
  const factory = bindings.get(app);
  if (!factory) throw new Error("Terminal client is not bound to this App");
  const host = factory(app);
  active.set(app, host);
  return host;
}
/** Plugin unload or trust revocation: release this App's host once. */
export function releaseOwnedTerminal(app: App, host: TerminalHost) {
  if (active.get(app) === host) active.delete(app);
  return host.shutdown();
}
export function reportTerminalError(app: App, error: unknown): void {
  app.notifications.notify({
    id: "terminal-error",
    title: "Terminal",
    message: error instanceof Error ? error.message : String(error),
    severity: "error",
    source: "terminal",
  });
}

export function prepareTerminalLeave(app: App, mode: TerminalLeaveMode): void {
  active.get(app)?.prepareLeave(mode);
}
