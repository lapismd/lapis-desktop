import { test } from "node:test";
import assert from "node:assert/strict";
import { NativeBeancountSession } from "@lapis-notes/api/native-beancount";
import { createNativeBeancount } from "../../src/lib/native/beancount/beancount.ts";

const request = {
  api_version: 1,
  request_id: "86efb854-a5c6-48c2-983f-fbb0bb701ee8",
  ledger_path: "finance/main.beancount",
  method: "POST",
  route: "/ingestion/sync",
  query: [],
  body: { sourceId: "lunchflow" },
};

test("native Beancount preserves admission and the exact typed request", async () => {
  const calls = [];
  const reply = {
    request_id: request.request_id,
    status: 202,
    body: { kind: "json", value: { accepted: true } },
  };
  const port = createNativeBeancount(
    { sessionId: "admitted-session" },
    async (command, args) => {
      calls.push([command, args]);
      return reply;
    },
  );
  assert.equal(await port.request(request), reply);
  assert.deepEqual(calls, [
    ["vault_beancount", { sessionId: "admitted-session", request }],
  ]);
});

test("transport loss is surfaced once without renderer replay", async () => {
  let calls = 0;
  const observer = new NativeBeancountSession(
    createNativeBeancount({ sessionId: "admitted-session" }, async () => {
      calls++;
      throw { code: "EIO", message: "Native Beancount reply was lost" };
    }),
  );
  await assert.rejects(observer.request(request), (error) => {
    assert.equal(error.code, "EIO");
    assert.match(error.message, /reply was lost/);
    return true;
  });
  assert.equal(calls, 1);
  await observer.detach();
});
