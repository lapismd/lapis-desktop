import { test } from "node:test";
import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { nativeSession } from "./native-session.mjs";
import { inspect, setEnabled } from "./distribution-driver.mjs";
import {
  installRegistryContacts,
  registryContacts,
} from "./contacts-installed-artifact.mjs";

const name = "Ada Lovelace";
const organisation = "Analytical Engines";
const contactPath = "contacts/ada-lovelace.md";

async function assertEnabled(browser) {
  let installed;
  await browser.waitUntil(
    async () => {
      installed = await inspect(browser, "contacts");
      return installed.registered && installed.enabled;
    },
    { timeout: 10000, timeoutMsg: "Expected installed Contacts enabled" },
  );
  assert.equal(installed.sharedApi, true);
  assert.equal(installed.record?.installedVersion, registryContacts.version);
  assert.equal(installed.diagnostics.selectedRuntimeHost, "tauri-desktop");
  return installed;
}

async function openContacts(browser) {
  const open = browser.$('button[aria-label="Open Contacts"]');
  await open.waitForDisplayed({ timeout: 10000 });
  await open.click();
  await browser
    .$("aria/All contacts")
    .waitForDisplayed({ timeout: 10000, timeoutMsg: "Contacts view" });
}

test("registry-installed Contacts is enabled by the host, saves a contact and reopens it after a cold restart", async (context) => {
  const root = mkdtempSync(
    join(process.env.LAPIS_DESKTOP_ACCEPTANCE_ROOT, "contacts-installed-"),
  );
  const vault = join(root, "Installed Contacts café 笔记");
  mkdirSync(vault);
  writeFileSync(join(vault, "Welcome.md"), "# Installed Contacts\n");
  await installRegistryContacts(root, vault);
  writeFileSync(join(root, "picker.json"), JSON.stringify(vault));
  const first = await nativeSession("contacts-installed", root);
  context.after(first.cleanup);
  const browser = first.browser;
  await browser.$("button*=Open Vault").click();
  await browser.$('[data-notes-ready="true"]').waitForDisplayed();

  // Installed but disabled: the host, not the fixture, enables it.
  const before = await inspect(browser, "contacts");
  assert.equal(before.enabled, false, JSON.stringify(before));
  assert.equal(before.record?.installedVersion, registryContacts.version);
  await setEnabled(browser, "contacts", true);
  await assertEnabled(browser);
  const community = join(vault, ".lapis/community-plugins.json");
  await browser.waitUntil(
    () =>
      existsSync(community) &&
      JSON.parse(readFileSync(community, "utf8")).includes("contacts"),
    { timeout: 10000, timeoutMsg: "Expected persisted Contacts enablement" },
  );

  await openContacts(browser);
  await browser.$('[data-ui-part="toolbar"] button=New contact').click();
  const form = browser.$('form[aria-label="New contact"]');
  await form.waitForDisplayed();
  await form.$('input[name="name"]').setValue(name);
  const expand = form.$("aria/Expand Organisations");
  if (await expand.isExisting()) await expand.click();
  await form.$("aria/Add organisation").click();
  await form.$("aria/Organisation").setValue(organisation);
  await form.$('button[type="submit"]').click();
  await browser
    .$(`h2=${name}`)
    .waitForDisplayed({ timeout: 10000, timeoutMsg: "Saved profile" });

  const file = join(vault, contactPath);
  await browser.waitUntil(
    () => existsSync(file) && readFileSync(file, "utf8").includes(organisation),
    { timeout: 10000, timeoutMsg: `Expected saved ${contactPath}` },
  );
  const saved = readFileSync(file, "utf8");
  assert.match(saved, /^---\n/);
  assert.match(saved, new RegExp(`\\b${name}\\b`));
  assert.match(saved, new RegExp(`\\b${organisation}\\b`));
  await first.close();
  assert.equal(first.isRunning(), false);

  const cold = await nativeSession("contacts-installed-cold", root);
  context.after(cold.cleanup);
  const reopened = cold.browser;
  await reopened.$('[data-notes-ready="true"]').waitForDisplayed();
  await assertEnabled(reopened);
  await openContacts(reopened);
  const row = reopened.$(
    `//*[(self::button or @role="button") and starts-with(normalize-space(@aria-label), "Open ${name}")]`,
  );
  await row.waitForDisplayed({ timeout: 10000 });
  await row.click();
  await reopened.$(`h2=${name}`).waitForDisplayed({ timeout: 10000 });
  await reopened.$(`dd*=${organisation}`).waitForDisplayed();
  assert.equal(readFileSync(file, "utf8"), saved);
  await cold.close();
  assert.equal(cold.isRunning(), false);
});
