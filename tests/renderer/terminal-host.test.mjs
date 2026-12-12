import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createTerminalHost,
  nativeTerminalTransport,
  terminalAdmission,
} from "../../src/lib/terminal/terminal-host.ts";
import { migrateTerminalData } from "../../src/lib/terminal/terminal-data.ts";

function host({ trusted = true, safe = false } = {}) {
  return {
    safeMode: { disableOptionalCorePlugins: safe },
    workspaceTrust: { trusted },
  };
}
function recorder(replies = {}) {
  const calls = [];
  const call = async (command, args) => {
    calls.push([command, args]);
    const reply = replies[command];
    if (reply instanceof Error) throw reply;
    return typeof reply === "function" ? reply(args) : reply;
  };
  return { calls, call };
}
/** Fake shared-plugin clients that record what the host asks of them. */
function clients() {
  const events = [];
  const seen = {};
  return {
    events,
    seen,
    factories: {
      mux(transport, options) {
        seen.mux = { transport, options };
        return {
          mux: { provider: "rex" },
          close: async () => events.push("mux:close"),
          dispose: () => events.push("mux:dispose"),
        };
      },
      terminal(transport, options) {
        seen.terminal = { transport, options };
        return {
          sessions: { launch: options.launch, mux: options.mux.mux },
          suspend: () => events.push("suspend"),
          closeAll: async () => events.push("closeAll"),
          dispose: () => events.push("dispose"),
        };
      },
    },
  };
}
const report = { terminal() {}, rex() {} };

test("terminal admits the vault once, never when untrusted, and retries a failure", async () => {
  let open = false;
  let fail = true;
  const { calls, call } = recorder({
    desktop_terminal_admit: () => {
      if (fail) throw new Error("not yet");
    },
  });
  const admission = terminalAdmission(() => open, "s1", call);
  await assert.rejects(admission.ready(), /disabled in this workspace/);
  assert.deepEqual(calls, []);
  open = true;
  await assert.rejects(admission.ready(), /not yet/);
  fail = false;
  await admission.ready();
  await admission.ready();
  assert.deepEqual(
    calls.map(([c, a]) => [c, a.sessionId]),
    [
      ["desktop_terminal_admit", "s1"],
      ["desktop_terminal_admit", "s1"],
    ],
  );
});

test("the transport admits before commands and bounded reads, and drops aborted reads", async () => {
  const output = {
    cursor: 3,
    bytes: [104, 105],
    truncated: false,
    running: true,
    exit_code: null,
  };
  const { calls, call } = recorder({
    desktop_terminal_admit: undefined,
    desktop_terminal_command: { kind: "created", session_id: "t1" },
    desktop_terminal_output: output,
  });
  const admission = terminalAdmission(() => true, "s1", call);
  const transport = nativeTerminalTransport(admission.ready, call);
  const command = { kind: "create", cwd: null, cols: 80, rows: 24 };
  assert.deepEqual(await transport.command(command), {
    kind: "created",
    session_id: "t1",
  });
  const accepted = [];
  await transport.output("t1", 0, new AbortController().signal, (o) =>
    accepted.push(o),
  );
  const aborted = new AbortController();
  aborted.abort();
  await transport.output("t1", 3, aborted.signal, (o) => accepted.push(o));
  assert.deepEqual(accepted, [output]);
  assert.deepEqual(
    calls.map(([c]) => c),
    [
      "desktop_terminal_admit",
      "desktop_terminal_command",
      "desktop_terminal_output",
      "desktop_terminal_output",
    ],
  );
  assert.deepEqual(calls[1][1], { command });
  assert.deepEqual(calls[3][1], { sessionId: "t1", cursor: 3, waitMs: 1000 });
});

test("the host launches explicitly, resolves cwd natively, and composes Rex as its mux", () => {
  const fake = clients();
  const { call } = recorder();
  const terminal = createTerminalHost(
    host(),
    { sessionId: "s1" },
    call,
    report,
    fake.factories,
  );
  assert.equal(terminal.sessions.launch, "explicit");
  assert.deepEqual(terminal.sessions.mux, { provider: "rex" });
  assert.equal(fake.seen.terminal.options.forwardCwd, false);
  assert.equal(fake.seen.terminal.options.available(), true);
  const untrusted = clients();
  createTerminalHost(
    host({ trusted: false }),
    { sessionId: "s1" },
    call,
    report,
    untrusted.factories,
  );
  assert.equal(untrusted.seen.terminal.options.available(), false);
  assert.equal(untrusted.seen.mux.options.available(), false);
  const safe = clients();
  createTerminalHost(
    host({ safe: true }),
    { sessionId: "s1" },
    call,
    report,
    safe.factories,
  );
  assert.equal(safe.seen.terminal.options.available(), false);
});

async function admitted(fake, replies = {}) {
  const recorded = recorder(replies);
  const terminal = createTerminalHost(
    host(),
    { sessionId: "s1" },
    recorded.call,
    report,
    fake.factories,
  );
  await fake.seen.terminal.transport.command({ kind: "close_all" });
  await fake.seen.mux.transport.command({ kind: "status" });
  return { terminal, ...recorded };
}
const releases = (calls) =>
  calls
    .filter(([c]) => c.endsWith("_release"))
    .map(([c, a]) => `${c}:${a.reload}`);

test("reload keeps every shell and Rex session for the next renderer", async () => {
  const fake = clients();
  const { terminal, calls } = await admitted(fake);
  terminal.prepareLeave("reload");
  await terminal.shutdown();
  assert.deepEqual(releases(calls), [
    "desktop_terminal_release:true",
    "desktop_rex_release:true",
  ]);
  assert.ok(
    !fake.events.includes("closeAll") && !fake.events.includes("mux:close"),
  );
  assert.deepEqual(fake.events.slice(-2), ["dispose", "mux:dispose"]);
});

test("close detaches Rex, then releases this window's shells natively", async () => {
  const fake = clients();
  const { terminal, calls } = await admitted(fake);
  terminal.prepareLeave("close");
  await terminal.shutdown();
  await terminal.shutdown();
  assert.deepEqual(releases(calls), [
    "desktop_terminal_release:false",
    "desktop_rex_release:false",
  ]);
  assert.deepEqual(fake.events, [
    "suspend",
    "suspend",
    "mux:close",
    "dispose",
    "mux:dispose",
  ]);
});

test("a failed native release stays visible and is retried without detaching twice", async () => {
  const fake = clients();
  let fail = true;
  const { terminal, calls } = await admitted(fake, {
    desktop_terminal_release: () => {
      if (fail) throw new Error("host busy");
    },
  });
  await assert.rejects(
    terminal.shutdown(),
    /Terminal cleanup failed: Error: host busy/,
  );
  assert.ok(!fake.events.includes("dispose"));
  fail = false;
  await terminal.shutdown();
  assert.deepEqual(releases(calls), [
    "desktop_terminal_release:false",
    "desktop_rex_release:false",
    "desktop_terminal_release:false",
  ]);
  assert.equal(fake.events.filter((e) => e === "mux:close").length, 1);
  assert.deepEqual(fake.events.slice(-2), ["dispose", "mux:dispose"]);
});

test("a host that never admitted releases nothing", async () => {
  const fake = clients();
  const { calls, call } = recorder();
  const terminal = createTerminalHost(
    host(),
    { sessionId: "s1" },
    call,
    report,
    fake.factories,
  );
  await terminal.shutdown();
  assert.deepEqual(releases(calls), []);
});

function adapter(files) {
  return {
    exists: async (path) => path in files,
    read: async (path) => files[path],
  };
}

test("legacy Terminal data seeds missing data and retired Rex keys join without overwriting", async () => {
  const legacy = JSON.stringify({
    shell: "/bin/sh",
    cwd: "notes",
    retainedExtra: true,
  });
  const rex = JSON.stringify({
    rexFollowActiveWindow: true,
    rexPlacement: "right",
    unrelated: 1,
  });
  assert.equal(await migrateTerminalData(adapter({}), null), null);
  assert.deepEqual(
    await migrateTerminalData(
      adapter({ ".lapis/plugins/terminal/data.json": legacy }),
      null,
    ),
    { shell: "/bin/sh", cwd: "notes", retainedExtra: true },
  );
  assert.deepEqual(
    await migrateTerminalData(
      adapter({
        ".lapis/plugins/terminal/data.json": legacy,
        ".lapis/rex.json": rex,
      }),
      { shell: "/bin/zsh", rexPlacement: "tab" },
    ),
    { shell: "/bin/zsh", rexPlacement: "tab", rexFollowActiveWindow: true },
  );
  const current = { shell: "/bin/zsh", rexFollowActiveWindow: false };
  assert.equal(
    await migrateTerminalData(
      adapter({ ".lapis/rex.json": rex.replace("rexPlacement", "x") }),
      current,
    ),
    null,
  );
  assert.equal(
    await migrateTerminalData(
      adapter({ ".lapis/rex.json": "not json" }),
      current,
    ),
    null,
  );
});
