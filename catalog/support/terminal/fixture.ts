import type { App } from "@lapis-notes/api";
import { createNativeTerminal } from "../../../src/lib/native/native-terminal";
import type { TerminalFactory } from "../../../src/lib/terminal/terminal-binding";
import type { TerminalHost } from "../../../src/lib/terminal/terminal-host";
import type { RexInvoke } from "../../../src/lib/terminal/rex-transport";

export type TerminalScenario =
  | "normal"
  | "restored"
  | "unavailable"
  | "error"
  | "high-output"
  | "disabled"
  | "safe-mode"
  | "installed-disabled"
  | "installed-copy";

type Shell = { bytes: number[]; running: boolean; exit: number | null };
type Wire = Record<string, unknown> & { kind: string };

const BANNER = ["Lapis Terminal", "Unicode: café 你好 👩🏽‍💻", "$ ready"];

/**
 * An in-memory stand-in for Desktop's native terminal commands: the catalog
 * drives the production host adapter, shared clients and plugin over it.
 */
export function terminalFixture(scenario: TerminalScenario) {
  const encoder = new TextEncoder();
  const shells = new Map<string, Shell>();
  const waiters = new Set<() => void>();
  const inputs: string[] = [];
  const dimensions: [number, number][] = [];
  const calls: string[] = [];
  let admitted = false;
  let next = 1;
  let fail = scenario === "error";
  const wake = () => {
    for (const waiter of waiters) waiter();
    waiters.clear();
  };
  const emit = (shell: Shell, text: string) => {
    shell.bytes.push(...encoder.encode(text));
    wake();
  };
  const shell = (id: unknown) => {
    const found = shells.get(String(id));
    if (!found) throw new Error("Terminal session is not running");
    return found;
  };
  function command(wire: Wire): Wire {
    if (!admitted) throw new Error("Terminal is not admitted");
    switch (wire.kind) {
      case "create": {
        const id = `catalog-shell-${next++}`;
        const created: Shell = { bytes: [], running: true, exit: null };
        shells.set(id, created);
        dimensions.push([Number(wire.cols), Number(wire.rows)]);
        const lines =
          scenario === "high-output"
            ? Array.from({ length: 180 }, (_, i) => `build step ${i + 1}`)
            : BANNER;
        emit(created, `${lines.join("\r\n")}\r\n`);
        return { kind: "created", session_id: id };
      }
      case "write": {
        const target = shell(wire.session_id);
        if (fail) {
          fail = false;
          throw new Error("Terminal temporarily unavailable");
        }
        inputs.push(String(wire.data));
        emit(target, String(wire.data).replaceAll("\r", "\r\n"));
        return { kind: "done" };
      }
      case "resize":
        shell(wire.session_id);
        dimensions.push([Number(wire.cols), Number(wire.rows)]);
        return { kind: "done" };
      case "stop":
        shells.delete(String(wire.session_id));
        wake();
        return { kind: "done" };
      case "close_all":
        shells.clear();
        wake();
        return { kind: "done" };
    }
    throw new Error(`Unsupported terminal command ${wire.kind}`);
  }
  async function output(args: Record<string, unknown>) {
    const id = String(args.sessionId);
    const cursor = Number(args.cursor);
    let target = shell(id);
    if (target.running && target.bytes.length <= cursor) {
      await new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, Math.min(Number(args.waitMs), 250));
        waiters.add(() => {
          clearTimeout(timer);
          resolve();
        });
      });
      target = shell(id);
    }
    return {
      cursor: target.bytes.length,
      bytes: target.bytes.slice(cursor),
      truncated: false,
      running: target.running,
      exit_code: target.exit,
    };
  }
  const call = (async (name: string, args: Record<string, unknown>) => {
    calls.push(name);
    switch (name) {
      case "desktop_terminal_admit":
        if (scenario === "unavailable")
          throw new Error("Terminal service unavailable");
        admitted = true;
        return undefined;
      case "desktop_terminal_release":
        admitted = false;
        if (!args.reload) shells.clear();
        wake();
        return undefined;
      case "desktop_terminal_command":
        return command(args.command as Wire);
      case "desktop_terminal_output":
        return output(args);
      case "desktop_rex_admit":
      case "desktop_rex_release":
        return undefined;
      case "desktop_rex_command":
        return { kind: "status", available: false };
    }
    throw new Error(`Rex is not running (${name})`);
  }) as RexInvoke;

  let owner: App | undefined;
  let host: TerminalHost | undefined;
  const factory: TerminalFactory = (app) => {
    owner = app;
    host = createNativeTerminal(app, { sessionId: "catalog-vault" }, call);
    return host;
  };
  return {
    factory,
    inputs,
    dimensions,
    calls,
    /** Running shells, as the native host sees them. */
    sessions: () => shells.size,
    exit(code = 0) {
      for (const value of shells.values()) {
        value.running = false;
        value.exit = code;
      }
      wake();
    },
    get app() {
      return owner;
    },
    get host() {
      return host;
    },
  };
}
