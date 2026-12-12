import { test } from "node:test";
import assert from "node:assert/strict";
import {
  REX_READ_WAIT_MS,
  nativeRexTransport,
  rexAdmission,
} from "../../src/lib/terminal/rex-transport.ts";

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

test("Rex admits the vault once before any command and never when untrusted", async () => {
  const { calls, call } = recorder({ desktop_rex_command: { kind: "done" } });
  const untrusted = rexAdmission(host({ trusted: false }), "s1", call);
  await assert.rejects(untrusted.ready(), /disabled in this workspace/);
  const safe = rexAdmission(host({ safe: true }), "s1", call);
  await assert.rejects(safe.ready(), /disabled/);
  assert.deepEqual(calls, []);

  const admission = rexAdmission(host(), "s1", call);
  const transport = nativeRexTransport(admission.ready, call);
  await transport.command({ kind: "list_sessions" });
  await transport.command({ kind: "status" });
  assert.deepEqual(calls, [
    ["desktop_rex_admit", { sessionId: "s1" }],
    ["desktop_rex_command", { command: { kind: "list_sessions" } }],
    ["desktop_rex_command", { command: { kind: "status" } }],
  ]);
});

test("a failed admission is retried by the next call", async () => {
  let fail = true;
  const { calls, call } = recorder({
    desktop_rex_admit: () => {
      if (fail) throw new Error("no vault");
    },
  });
  const admission = rexAdmission(host(), "s1", call);
  await assert.rejects(admission.ready(), /no vault/);
  fail = false;
  await admission.ready();
  assert.equal(calls.filter(([c]) => c === "desktop_rex_admit").length, 2);
});

test("reload keeps held sessions; close detaches; release without admission is silent", async () => {
  const { calls, call } = recorder();
  const admission = rexAdmission(host(), "s1", call);
  await admission.release("close");
  assert.deepEqual(calls, []);
  await admission.ready();
  await admission.release("reload");
  await admission.ready();
  await admission.release("close");
  assert.deepEqual(
    calls.map(([c, a]) => (c === "desktop_rex_release" ? a.reload : c)),
    ["desktop_rex_admit", true, "desktop_rex_admit", false],
  );
});

test("bounded reads carry cursors and drop results after abort", async () => {
  const outputs = { outputs: [] },
    events = { cursor: 4, events: [], truncated: false, available: true };
  const { calls, call } = recorder({
    desktop_rex_outputs: outputs,
    desktop_rex_events: events,
  });
  const transport = nativeRexTransport(async () => {}, call);
  const seen = [];
  await transport.outputs([["a", 3]], new AbortController().signal, (b) =>
    seen.push(b),
  );
  await transport.events(2, new AbortController().signal, (b) => seen.push(b));
  const aborted = new AbortController();
  aborted.abort();
  await transport.events(4, aborted.signal, (b) => seen.push(b));
  assert.deepEqual(seen, [outputs, events]);
  assert.deepEqual(calls.slice(0, 2), [
    ["desktop_rex_outputs", { streams: [["a", 3]], waitMs: REX_READ_WAIT_MS }],
    ["desktop_rex_events", { cursor: 2, waitMs: REX_READ_WAIT_MS }],
  ]);
});
