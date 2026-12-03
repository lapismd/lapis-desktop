import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { nativeSession } from "./native-session.mjs";

const module = `export function run(ctx) {
 return {records:[{id:'one',amount:'12.34'}],transactions:[{ok:true,transaction:{id:'one'}}],
 importIds:[ctx.sourceId+':'+ctx.accountId+':one'],checkpoint:{lastSyncedAt:ctx.now}};
}`;
function install(vault) {
  const directory = join(vault, ".lapis/plugins/beancount");
  mkdirSync(join(directory, "native"), { recursive: true });
  writeFileSync(join(vault, "main.beancount"), "2026-01-01 open Assets:Bank\n");
  const manifest = {
    id: "beancount",
    name: "Native bank acceptance",
    version: "1.0.0",
    minAppVersion: "0.0.1",
    author: "Lapis Notes",
    description: "Synthetic native bank module",
    optionalCapabilities: ["plugin:services"],
    lapis: {
      manifestVersion: 1,
      runtime: {
        entries: {
          workspace: {
            path: "main.mjs",
            format: "esm",
            sharedDependencies: ["@lapis-notes/api"],
            requiresReloadOnUpdate: true,
          },
        },
      },
    },
  };
  const files = Object.entries({
    "manifest.json": JSON.stringify(manifest),
    "main.mjs":
      'import {Plugin} from "@lapis-notes/api"; export default class extends Plugin {onload(){}}',
    "native/lunchflow.mjs": module,
  }).map(([path, text]) => {
    writeFileSync(join(directory, path), text);
    return {
      path,
      size: Buffer.byteLength(text),
      sha256: createHash("sha256").update(text).digest("hex"),
    };
  });
  writeFileSync(
    join(vault, ".lapis/installed-plugins.json"),
    JSON.stringify({
      schemaVersion: 1,
      plugins: {
        beancount: { pluginId: "beancount", installedVersion: "1.0.0", files },
      },
    }),
  );
  writeFileSync(join(vault, ".lapis/community-plugins.json"), '["beancount"]');
}
async function open(session, vault, root) {
  const ready = session.browser.$('[data-notes-ready="true"]');
  const button = session.browser.$("button*=Open Vault");
  await session.browser.waitUntil(
    async () => (await ready.isDisplayed()) || (await button.isDisplayed()),
  );
  if (await button.isDisplayed()) {
    writeFileSync(join(root, "picker.json"), JSON.stringify(vault));
    await button.click();
  }
  await ready.waitForDisplayed({ timeout: 15000 });
  const descriptor = readFileSync(join(root, "vault-admissions.jsonl"), "utf8")
    .trim()
    .split("\n")
    .map(JSON.parse)
    .at(-1);
  assert.ok(descriptor?.sessionId);
  return descriptor;
}
const invoke = (session, command, args) =>
  session.browser.execute(
    async (command, args) => {
      try {
        return { value: await globalThis.__TAURI__.core.invoke(command, args) };
      } catch (error) {
        return { failure: error };
      }
    },
    command,
    args,
  );
const project = { id: "project-one", entry: "main.beancount" };
function port(session, sessionId) {
  const command = (command) =>
    invoke(session, "vault_plugin_services", { sessionId, command });
  return {
    command,
    async open() {
      const result = await command({ kind: "open", plugin: "beancount" });
      assert.equal(result.failure, undefined);
      return result.value.lease;
    },
    call(lease, operation, input = {}) {
      return command({
        kind: "call",
        lease,
        request: {
          service: "beancount",
          version: 1,
          operation,
          input: { project, ...input },
        },
      });
    },
  };
}
test("native bank service port confines admission and retains records across cold restart", async (context) => {
  const previous = process.env.LAPIS_DESKTOP_SERVICE_PLUGINS;
  const previousMetadata = process.env.LAPIS_DESKTOP_METADATA_OWNER;
  process.env.LAPIS_DESKTOP_SERVICE_PLUGINS = "beancount";
  delete process.env.LAPIS_DESKTOP_METADATA_OWNER;
  context.after(() => {
    if (previous === undefined)
      delete process.env.LAPIS_DESKTOP_SERVICE_PLUGINS;
    else process.env.LAPIS_DESKTOP_SERVICE_PLUGINS = previous;
    if (previousMetadata === undefined)
      delete process.env.LAPIS_DESKTOP_METADATA_OWNER;
    else process.env.LAPIS_DESKTOP_METADATA_OWNER = previousMetadata;
  });
  mkdirSync(".local/native-test", { recursive: true });
  const root = mkdtempSync(resolve(".local/native-test/bank-service-"));
  const vault = join(root, "Vault");
  install(vault);
  let session = await nativeSession("bank-service", root);
  context.after(() => session.cleanup());
  const selected = await open(session, vault, root);
  const grants = await invoke(session, "vault_service_grants", {
    sessionId: selected.sessionId,
  });
  assert.deepEqual(grants, { value: ["beancount"] });
  const p = port(session, selected.sessionId);
  assert.equal(
    (await p.command({ kind: "open", plugin: "unapproved" })).failure.code,
    "EACCES",
  );
  const lease = await p.open();
  const configured = await p.call(lease, "connection.configure", {
    connection: {
      id: "bank-one",
      accounts: [
        { id: "one", sourceAccount: "Assets:Bank", defaultCurrency: "GBP" },
      ],
      config: {},
    },
  });
  assert.equal(configured.failure, undefined);
  for (let i = 0; i < 2; i++)
    assert.equal(
      (
        await p.call(lease, "account.sync", {
          source: "bank-one",
          account: "one",
        })
      ).failure,
      undefined,
    );
  const page = await p.call(lease, "snapshot.page", {
    collection: "transactions",
  });
  assert.equal(page.value.value.total, 1);
  assert.equal(
    (
      await p.call(lease, "snapshot.page", {
        project: { id: "escape", entry: "../foreign.beancount" },
        collection: "transactions",
      })
    ).failure.code,
    "EINVAL",
  );
  await invoke(session, "vault_background_jobs", {
    sessionId: selected.sessionId,
    command: { kind: "fence", trusted: false, safeMode: false },
  });
  assert.equal(
    (await p.call(lease, "snapshot.page", { collection: "transactions" }))
      .failure.code,
    "EACCES",
  );
  await invoke(session, "vault_background_jobs", {
    sessionId: selected.sessionId,
    command: { kind: "fence", trusted: true, safeMode: false },
  });
  if (process.platform !== "darwin") {
    const custody = await p.call(lease, "credential.status", {
      source: "bank-one",
    });
    assert.ok(
      custody.failure,
      "Unsupported custody must refuse rather than claim configured status",
    );
  }
  writeFileSync(
    join(vault, ".lapis/plugins/beancount/native/lunchflow.mjs"),
    "export function run(){return []}",
  );
  assert.equal(
    (await p.call(lease, "snapshot.page", { collection: "transactions" }))
      .failure.code,
    "EINVAL",
  );
  writeFileSync(
    join(vault, ".lapis/plugins/beancount/native/lunchflow.mjs"),
    module,
  );
  const bytes = readFileSync(
    join(vault, ".lapis/beancount/project-one/state.json"),
    "utf8",
  );
  await session.close(true);
  await session.cleanup();
  session = await nativeSession("bank-service-reopen", root);
  const reopened = await open(session, vault, root);
  const cold = port(session, reopened.sessionId);
  assert.equal(
    (await cold.call(lease, "snapshot.page", { collection: "transactions" }))
      .failure.code,
    "EACCES",
  );
  const fresh = await cold.open();
  assert.equal(
    (await cold.call(fresh, "snapshot.page", { collection: "transactions" }))
      .value.value.total,
    1,
  );
  const operations = await cold.call(fresh, "snapshot.page", {
    collection: "operations",
  });
  assert.equal(operations.value.value.total, 2);
  assert.equal(
    readFileSync(
      join(vault, ".lapis/beancount/project-one/state.json"),
      "utf8",
    ),
    bytes,
  );
  await session.close(true);
});
