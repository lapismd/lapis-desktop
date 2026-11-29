import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createHash, randomBytes } from "node:crypto";
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  readdirSync,
  realpathSync,
  existsSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { spawnSync } from "node:child_process";
import { notificationSession } from "./notification-session.mjs";
import { nativeLaneGate } from "../../scripts/macos-native-lanes.mjs";
import { dirname, isAbsolute } from "node:path";
import {
  credentialExecutableIdentity,
  assertForeignCredentialReaderRefused,
} from "./credential-helper.mjs";

let verifiedBuild;
let executableCodeHash;
if (process.platform === "darwin") {
  const gate = nativeLaneGate();
  if (!gate.ok) throw Error(gate.reason);
  const binary = process.env.LAPIS_DESKTOP_ACCEPTANCE_BINARY;
  const receipt = process.env.LAPIS_DESKTOP_ACCEPTANCE_RECEIPT;
  if (!binary || !receipt || !isAbsolute(binary) || !isAbsolute(receipt))
    throw Error("Provide the isolated acceptance binary and build receipt");
  verifiedBuild = JSON.parse(readFileSync(receipt, "utf8"));
  assert.equal(
    createHash("sha256").update(readFileSync(binary)).digest("hex"),
    verifiedBuild.binarySha256,
  );
  const bundle = dirname(dirname(dirname(binary)));
  const identifier = spawnSync(
    "/usr/libexec/PlistBuddy",
    ["-c", "Print :CFBundleIdentifier", join(bundle, "Contents/Info.plist")],
    { encoding: "utf8" },
  );
  assert.equal(identifier.status, 0);
  assert.equal(identifier.stdout.trim(), verifiedBuild.bundleId);
  assert.match(
    verifiedBuild.bundleId,
    /^com\.lapismd\.lapis-desktop\.acceptance\.notifications\.r\d+a\d+$/u,
  );
  assert.equal(
    spawnSync("/usr/bin/codesign", ["--verify", "--deep", "--strict", bundle])
      .status,
    0,
  );
  executableCodeHash = credentialExecutableIdentity(binary);
}
async function networkSession(name, root, binary) {
  if (process.platform === "darwin")
    return notificationSession(name, root, binary);
  const { nativeSession } = await import("./native-session.mjs");
  return nativeSession(name, root, binary);
}

// Synthetic provider acceptance; Beancount's project/ledger service stays separate.
test("native network jobs survive window detach and cold restart with opaque custody", async (context) => {
  mkdirSync(".local/native-test", { recursive: true });
  const root = mkdtempSync(resolve(".local/native-test/job-network-"));
  const vault = join(root, "Vault");
  const directory = join(vault, ".lapis/plugins/example");
  mkdirSync(directory, { recursive: true });
  const receipt = {
    schema: 1,
    build: verifiedBuild ?? null,
    platform: process.platform,
    arch: process.arch,
    root,
    startedAt: new Date().toISOString(),
    steps: [],
    bodyPassed: false,
  };
  context.after(() => {
    receipt.finishedAt = new Date().toISOString();
    writeFileSync(
      process.env.LAPIS_JOB_NETWORK_ACCEPTANCE_RECEIPT ??
        join(root, "network-receipt.json"),
      JSON.stringify(receipt, null, 2),
    );
  });
  const custody = process.platform === "darwin";
  const keys = [
    randomBytes(32).toString("hex"),
    randomBytes(32).toString("hex"),
  ];
  let current = keys[0];
  const authorized = [];
  const cursors = [];
  let release;
  const held = new Promise((resolve) => {
    release = resolve;
  });
  const bank = createServer(async (request, response) => {
    cursors.push(
      new URL(request.url, "http://127.0.0.1").searchParams.get("cursor"),
    );
    authorized.push(
      custody
        ? request.headers.authorization === `Bearer ${current}`
        : request.headers.authorization === undefined,
    );
    if (authorized.length === 1) await held;
    response.writeHead(200, { "content-type": "application/json" });
    response.end(
      JSON.stringify({ cursor: "fixture-cursor", importIds: ["fixture-1"] }),
    );
  });
  await new Promise((resolve, reject) => {
    bank.once("error", reject);
    bank.listen(0, "127.0.0.1", resolve);
  });
  context.after(async () => {
    release();
    bank.closeAllConnections();
    await new Promise((resolve) => bank.close(resolve));
  });
  const origin = `http://127.0.0.1:${bank.address().port}`;
  const permissions = {
    metadataRead: false,
    frontmatterRead: false,
    frontmatterFields: [],
    notifications: false,
    network: [
      {
        origin,
        methods: ["GET"],
        allowPrivateNetwork: true,
        credentials: [
          { id: "bank", header: "authorization", prefix: "Bearer " },
        ],
      },
    ],
  };
  const manifest = {
    id: "example",
    version: "1.0.0",
    name: "Synthetic network acceptance",
    author: "Lapis Notes",
    description: "Native provider and custody qualification",
    minAppVersion: "0.1.0",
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
      contributes: {
        backgroundJobs: [
          {
            id: "bank-sync",
            title: "Synthetic bank sync",
            description: "Native provider acceptance",
            entry: "job.js",
            schedule: { kind: "interval", seconds: 86400 },
            permissions,
          },
        ],
      },
    },
  };
  const guest = `export function run(ctx) {
    const previous=ctx.state.load();
    const url=${JSON.stringify(origin + "/transactions")}+(previous?.cursor?"?cursor="+encodeURIComponent(previous.cursor):"");
    const reply=ctx.network.request({url${custody ? ',credential:"bank"' : ""}});
    const data=JSON.parse(reply.body);
    ctx.state.save({count:(ctx.state.load()?.count??0)+1,cursor:data.cursor,importIds:data.importIds});
  }`;
  const files = Object.entries({
    "manifest.json": JSON.stringify(manifest),
    "job.js": guest,
    "main.mjs":
      'import {Plugin} from "@lapis-notes/api"; export default class extends Plugin {onload(){}}',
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
        example: { pluginId: "example", installedVersion: "1.0.0", files },
      },
    }),
  );
  writeFileSync(join(vault, ".lapis/community-plugins.json"), '["example"]');
  writeFileSync(join(vault, "note.md"), "Native network acceptance\n");
  let owner;
  let service;
  let removeCredential;
  const control = { pluginId: "example", jobId: "bank-sync" };
  async function connect(name) {
    const admissionsPath = join(root, "vault-admissions.jsonl");
    const previousAdmissions = existsSync(admissionsPath)
      ? readFileSync(admissionsPath, "utf8").trim().split("\n").length
      : 0;
    const session = await networkSession(
      name,
      root,
      process.env.LAPIS_DESKTOP_ACCEPTANCE_BINARY,
    );
    context.after(session.cleanup);
    const { browser } = session;
    const ready = () =>
      browser.execute(
        () => !!document.querySelector('[data-notes-ready="true"]'),
      );
    const canOpen = () =>
      browser.execute(() =>
        [...document.querySelectorAll("button")].some(
          (button) =>
            button.getClientRects().length > 0 &&
            button.textContent.includes("Open Vault"),
        ),
      );
    await waitUntil(async () => (await ready()) || (await canOpen()));
    if (await canOpen()) {
      writeFileSync(join(root, "picker.json"), JSON.stringify(vault));
      await browser.execute(() =>
        [...document.querySelectorAll("button")]
          .find(
            (button) =>
              button.getClientRects().length > 0 &&
              button.textContent.includes("Open Vault"),
          )
          .click(),
      );
    }
    try {
      await waitUntil(ready, 15000);
    } catch (error) {
      console.error(
        "Isolated workspace startup:",
        await browser.execute(() => {
          [...document.querySelectorAll("button,summary")]
            .find((element) => element.textContent.trim() === "Error details")
            ?.click();
          return document.body.innerText;
        }),
      );
      throw error;
    }
    const admissions = readFileSync(admissionsPath, "utf8")
      .trim()
      .split("\n")
      .map(JSON.parse);
    assert.equal(
      admissions.length,
      previousAdmissions + 1,
      "One vault admission per workspace startup",
    );
    const admission = admissions.at(-1);
    assert.ok(admission?.sessionId);
    const jobs = (command) =>
      browser.execute(
        (sessionId, command) =>
          globalThis.__TAURI__.core.invoke("vault_background_jobs", {
            sessionId,
            command,
          }),
        admission.sessionId,
        command,
      );
    return { session, jobs };
  }
  const journal = () => {
    const folder = join(root, "profile/plugin-jobs", owner);
    const names = readdirSync(folder).filter((name) => name.endsWith(".json"));
    assert.equal(names.length, 1);
    return readFileSync(join(folder, names[0]), "utf8");
  };
  async function completed(count) {
    const end = Date.now() + 35000;
    while (Date.now() < end) {
      const job = JSON.parse(journal()).jobs[0];
      if (job.state?.count === count && job.runs.at(-1)?.phase === "completed")
        return;
      await delay(100);
    }
    assert.fail("Native provider job did not complete");
  }
  async function waitUntil(predicate, timeout = 10000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      if (await predicate()) return;
      await delay(100);
    }
    assert.fail("Native acceptance condition expired");
  }
  const first = await connect("job-network");
  const initial = await first.jobs({ kind: "list" });
  owner = initial.vaultId;
  if (custody) {
    const digest = (value) => createHash("sha256").update(value).digest("hex");
    const profile = digest(realpathSync(join(root, "profile")));
    const scope = digest(JSON.stringify([owner, "example", "bank-sync"]));
    service = `org.lapismd.desktop.job-secrets.v1.${profile}.background-job:${scope}`;
    removeCredential = () =>
      spawnSync(
        "/usr/bin/security",
        ["delete-generic-password", "-s", service, "-a", "bank"],
        { stdio: "ignore", timeout: 5000 },
      );
    context.after(() => {
      const result = removeCredential();
      assert.ok(
        result.status === 0 || result.status === 44,
        "Remove only the isolated synthetic credential",
      );
    });
  }

  const job = initial.jobs[0];
  assert.ok(job);
  receipt.steps.push("Native workspace and job admission");
  assert.equal(job.configuration, null);
  assert.deepEqual(job.descriptor.permissions.network, permissions.network);
  if (custody) {
    assert.equal(job.credentials[0].configured, false);
    await first.jobs({
      kind: "storeCredential",
      ...control,
      credentialId: "bank",
      value: keys[0],
    });
    assertForeignCredentialReaderRefused(
      process.env.LAPIS_DESKTOP_ACCEPTANCE_BINARY,
      service,
      executableCodeHash,
    );
    receipt.steps.push("Foreign command-line credential reader refused");
  } else {
    assert.equal(job.credentials[0].configured, false);
    assert.match(
      job.credentials[0].unavailableReason,
      /unavailable|unsupported|not available/iu,
    );
    await assert.rejects(
      first.jobs({
        kind: "storeCredential",
        ...control,
        credentialId: "bank",
        value: keys[0],
      }),
      /unavailable|unsupported|not available/iu,
    );
    receipt.steps.push("Unsupported native custody refused credential storage");
  }
  await first.jobs({
    kind: "configure",
    ...control,
    configuration: {
      fingerprint: job.fingerprint,
      schedule: job.descriptor.schedule,
      permissions,
      enabled: true,
      nativeNotifications: false,
    },
  });
  await first.jobs({ kind: "runNow", ...control });
  await waitUntil(() => authorized.length === 1);
  await first.session.browser.execute(() =>
    globalThis.__TAURI__.window.getCurrentWindow().close(),
  );
  await waitUntil(() =>
    first.session.browser
      .execute(() => globalThis.__TAURI__.window.getCurrentWindow().isVisible())
      .then((visible) => !visible),
  );
  release();
  await completed(1);
  assert.deepEqual(authorized, [true]);
  assert.deepEqual(cursors, [null]);
  receipt.steps.push("Accepted HTTP completed after window closure");
  await first.session.close(true);
  const cold = await connect("job-network-cold");
  assert.deepEqual(JSON.parse(journal()).jobs[0].state, {
    count: 1,
    cursor: "fixture-cursor",
    importIds: ["fixture-1"],
  });
  assert.equal((await cold.jobs({ kind: "list" })).runnerId, initial.runnerId);
  if (custody) {
    const status = (await cold.jobs({ kind: "list" })).jobs[0].credentials[0];
    assert.equal(status.configured, true);
    current = keys[1];
    await cold.jobs({
      kind: "storeCredential",
      ...control,
      credentialId: "bank",
      value: keys[1],
    });
  }
  await cold.jobs({ kind: "runNow", ...control });
  await completed(2);
  assert.deepEqual(authorized, [true, true]);
  assert.deepEqual(cursors, [null, "fixture-cursor"]);
  receipt.steps.push(
    custody
      ? "Cold process used rotated native credential"
      : "Cold process resumed native network owner",
  );
  assert.deepEqual(JSON.parse(journal()).jobs[0].state.importIds, [
    "fixture-1",
  ]);
  const snapshot = JSON.stringify(await cold.jobs({ kind: "list" }));
  assert.equal(
    keys.some((key) => journal().includes(key) || snapshot.includes(key)),
    false,
  );
  if (custody) {
    await cold.jobs({
      kind: "storeCredential",
      ...control,
      credentialId: "bank",
      value: null,
    });
    assert.equal(
      (await cold.jobs({ kind: "list" })).jobs[0].credentials[0].configured,
      false,
    );
    await cold.jobs({ kind: "runNow", ...control });
    await waitUntil(
      async () =>
        (await cold.jobs({ kind: "list" })).jobs[0].runs.at(-1)?.phase ===
        "failed",
      35000,
    );
    assert.equal(authorized.length, 2);
    receipt.steps.push("Removed credential failed before HTTP dispatch");
  }
  await cold.jobs({ kind: "pause", ...control });
  if (custody) {
    // Restrict only this disposable item, without locking a user keychain or
    // changing its global search list. The acceptance app is not a trusted reader.
    const added = spawnSync(
      "/usr/bin/security",
      [
        "add-generic-password",
        "-s",
        service,
        "-a",
        "bank",
        "-w",
        keys[0],
        "-T",
        "/usr/bin/security",
      ],
      { stdio: "ignore" },
    );
    assert.equal(added.status, 0, "Create isolated native custody ACL fixture");
    const started = performance.now();
    const locked = (await cold.jobs({ kind: "list" })).jobs[0].credentials[0];
    assert.ok(
      performance.now() - started < 5000,
      "Unattended credential status must return without authentication UI",
    );
    assert.equal(locked.configured, false);
    assert.match(locked.unavailableReason, /unavailable|locked/u);
    assert.equal(
      removeCredential().status,
      0,
      "Remove only the isolated ACL fixture",
    );
    assert.equal(
      (await cold.jobs({ kind: "list" })).jobs[0].credentials[0].configured,
      false,
    );
    receipt.steps.push("Unavailable Keychain ACL returned without interaction");
  }
  await cold.session.close(true);
  receipt.bodyPassed = true;
});
