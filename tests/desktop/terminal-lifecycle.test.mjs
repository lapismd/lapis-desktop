import { quarantine } from "./native-quarantine.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  chmodSync,
  renameSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";
import { nativeSession } from "./native-session.mjs";
import { reloadNotes, returnToVaults } from "./workspace-navigation.mjs";
import { nativeFailure } from "./conflict-review.mjs";

function fixture(name, settings = { shell: "/bin/sh", cwd: "" }) {
  const root = mkdtempSync(
    join(process.env.LAPIS_DESKTOP_ACCEPTANCE_ROOT, `${name}-`),
  );
  const vault = join(root, "Terminal café");
  mkdirSync(join(vault, ".lapis"), { recursive: true });
  writeFileSync(join(vault, "Note.md"), "# A note\n");
  writeFileSync(join(vault, ".lapis/terminal.json"), JSON.stringify(settings));
  return { root, vault };
}
async function choose(session, root, vault) {
  writeFileSync(join(root, "picker.json"), JSON.stringify(vault));
  await session.browser.$("button*=Open Vault").click();
  await session.browser.$('[data-notes-ready="true"]').waitForDisplayed();
}
/** Native terminal command over the window's app-core client (LD-TERM-001). */
async function native(session, command, args) {
  return session.browser.execute(
    async (command, args) => {
      try {
        return {
          value: await globalThis.__TAURI__.core.invoke(command, args),
        };
      } catch (error) {
        return { error: String(error) };
      }
    },
    command,
    args,
  );
}
/** Ghostty's input surface takes pasted text as typed input. */
async function send(session, data) {
  await session.browser.execute((data) => {
    const surfaces = [
      ...document.querySelectorAll(
        'div[role="textbox"][aria-label="Terminal input"]',
      ),
    ].filter((node) => node.getClientRects().length > 0);
    const input = surfaces.at(-1);
    input.focus();
    const clipboardData = new DataTransfer();
    clipboardData.setData("text/plain", data);
    input.dispatchEvent(
      new ClipboardEvent("paste", {
        bubbles: true,
        cancelable: true,
        clipboardData,
      }),
    );
  }, data);
}
async function fileContent(session, path) {
  let value;
  await session.browser.waitUntil(
    () => {
      try {
        value = readFileSync(path, "utf8").trim();
        return Boolean(value);
      } catch {
        return false;
      }
    },
    { timeout: 10000, timeoutMsg: "Shell output file must settle: " + path },
  );
  return value;
}
/** The shell's pid, written by the shell itself into the vault. */
async function shellPid(session, vault, name) {
  rmSync(join(vault, name), { force: true });
  await send(session, `printf '%s' $$ > ${name}\r`);
  return Number(await fileContent(session, join(vault, name)));
}
function alive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    assert.equal(error.code, "ESRCH");
    return false;
  }
}
async function stopped(session, pid) {
  await session.browser.waitUntil(() => !alive(pid), {
    timeout: 5000,
    timeoutMsg: "The owned shell must terminate",
  });
}
async function open(session, vault, name = "terminal.pid") {
  await session.browser.$('button[aria-label="Open Terminal"]').click();
  await session.browser
    .$('div[role="textbox"][aria-label="Terminal input"]')
    .waitForExist();
  return shellPid(session, vault, name);
}
/** The session ID the workspace saved for its first Terminal tab. */
async function savedSessionId(session, vault) {
  let id;
  await session.browser.waitUntil(
    () => {
      try {
        id = readFileSync(join(vault, ".lapis/workspace.json"), "utf8").match(
          /"sessionId":"([0-9a-f-]{36})"/u,
        )?.[1];
      } catch {
        id = undefined;
      }
      return Boolean(id);
    },
    { timeout: 10000, timeoutMsg: "The workspace must save the Terminal tab" },
  );
  return id;
}
async function ptySize(session, vault) {
  const path = join(vault, "viewport-size.txt");
  rmSync(path, { force: true });
  await send(session, "stty size > viewport-size.txt\r");
  return fileContent(session, path);
}
async function closeTab(session, title = "Terminal 1") {
  await session.browser.execute((title) => {
    const tab = Array.from(
      document.querySelectorAll('button[role="tab"]'),
    ).find((node) => node.textContent.trim() === title);
    const rect = tab.getBoundingClientRect();
    tab.dispatchEvent(
      new MouseEvent("contextmenu", {
        bubbles: true,
        cancelable: true,
        button: 2,
        clientX: rect.left + 15,
        clientY: rect.top + 10,
      }),
    );
  }, title);
  const close = session.browser.$('[role="menuitem"]=Close');
  await close.waitForDisplayed();
  await close.click();
}
async function toggle(session) {
  await session.browser.$('button[aria-label="Open settings"]').click();
  await session.browser.$("button=Core plugins").click();
  const control = session.browser.$(
    '[data-settings-plugin-id="terminal"] [role="switch"]',
  );
  await control.waitForDisplayed();
  return control;
}
const refused = (result) => typeof result.error === "string";
const notAdmitted = /Terminal is disabled or no vault is admitted/u;

test(
  "cold Terminal input, viewport resize, hide and renderer reload retain one native shell; restart awaits Start",
  {
    ...quarantine("terminal-cold-reload"),
  },
  async (context) => {
    const { root, vault } = fixture("terminal-reload");
    const session = await nativeSession("terminal-first", root);
    context.after(session.cleanup);
    await choose(session, root, vault);
    const pid = await open(session, vault);
    assert.equal(
      JSON.parse(readFileSync(join(vault, ".lapis/terminal.json"), "utf8"))
        .shell,
      "/bin/sh",
    );
    rmSync(join(vault, "unicode.txt"), { force: true });
    await send(session, "printf 'NATIVE-café-你好' > unicode.txt\r");
    assert.equal(
      await fileContent(session, join(vault, "unicode.txt")),
      "NATIVE-café-你好",
    );
    await session.browser.$('button[aria-label="Close bottom panel"]').click();
    assert.equal(alive(pid), true);
    await session.browser.$('button[aria-label="Open bottom panel"]').click();
    assert.equal(await shellPid(session, vault, "shown.pid"), pid);
    const before = await ptySize(session, vault);
    await session.browser.execute(() =>
      globalThis.__TAURI__.window
        .getCurrentWindow()
        .setSize(new globalThis.__TAURI__.dpi.LogicalSize(840, 620)),
    );
    await session.browser.waitUntil(
      async () => (await ptySize(session, vault)) !== before,
      {
        timeout: 10000,
        timeoutMsg: "Native PTY dimensions must follow the rendered viewport",
      },
    );
    const id = await savedSessionId(session, vault);
    await reloadNotes(session.browser);
    await session.browser.$('[data-notes-ready="true"]').waitForDisplayed();
    assert.equal(await shellPid(session, vault, "after-reload.pid"), pid);
    assert.equal(await savedSessionId(session, vault), id);
    await session.close();
    await stopped(session, pid);
    const restored = await nativeSession("terminal-restarted", root);
    context.after(restored.cleanup);
    await restored.browser.$('[data-notes-ready="true"]').waitForDisplayed();
    await restored.browser.$("button=Start").waitForDisplayed();
    await restored.browser.$("button=Start").click();
    const restartedPid = await shellPid(restored, vault, "restarted.pid");
    assert.notEqual(restartedPid, pid);
    await closeTab(restored);
    await stopped(restored, restartedPid);
    await restored.close();
  },
);

test("explicit terminal disable and vault return release only admitted shells; unsupported targets reject", async (context) => {
  const { root, vault } = fixture("terminal-disable");
  const session = await nativeSession("terminal-disable", root);
  context.after(session.cleanup);
  await choose(session, root, vault);
  const first = await open(session, vault, "first.pid");
  await session.browser.execute(() =>
    document.querySelector('button[aria-label="New Terminal"]')?.click(),
  );
  await session.browser.waitUntil(() =>
    session.browser.execute(() =>
      [...document.querySelectorAll('button[role="tab"]')].some(
        (tab) => tab.textContent.trim() === "Terminal 2",
      ),
    ),
  );
  const second = await shellPid(session, vault, "second.pid");
  assert.notEqual(second, first);
  await closeTab(session, "Terminal 1");
  await stopped(session, first);
  assert.equal(alive(second), true);
  // The renderer cannot choose a start folder (LD-TERM-001).
  const folder = await native(session, "desktop_terminal_command", {
    command: { kind: "create", cwd: "/tmp", cols: 80, rows: 24 },
  });
  assert.match(folder.error ?? "", /start folders come from vault settings/u);
  const control = await toggle(session);
  await control.click();
  await session.browser.waitUntil(
    async () => (await control.getAttribute("aria-checked")) === "false",
  );
  await stopped(session, second);
  const disabled = await native(session, "desktop_terminal_command", {
    command: { kind: "close_all" },
  });
  assert.match(disabled.error ?? "", notAdmitted);
  await control.click();
  await session.browser.keys("Escape");
  await session.browser.$('[aria-label="Open Terminal"]').click();
  const start = session.browser.$("button=Start");
  if (await start.isExisting()) await start.click();
  const reenabled = await shellPid(session, vault, "reenabled.pid");
  await returnToVaults(session.browser);
  await session.browser.$("button*=Open Vault").waitForDisplayed();
  await stopped(session, reenabled);
  const revoked = await native(session, "desktop_terminal_command", {
    command: { kind: "close_all" },
  });
  assert.equal(refused(revoked), true);
  await session.close();
});

test(
  "cancelled close retains the shell until guarded note persistence succeeds",
  {
    ...quarantine("terminal-cancel-close"),
  },
  async (context) => {
    const { root, vault } = fixture("terminal-cancel");
    const session = await nativeSession("terminal-cancel", root);
    context.after(session.cleanup);
    context.after(() => chmodSync(vault, 0o755));
    await choose(session, root, vault);
    const pid = await open(session, vault);
    await session.browser.$('[data-path="Note.md"]').click();
    const editor = session.browser.$('.cm-content[contenteditable="true"]');
    await editor.waitForDisplayed();
    chmodSync(vault, 0o555);
    await editor.click();
    await editor.addValue("unsaved-terminal-close");
    await session.requestClose();
    await session.browser.$(nativeFailure).waitForDisplayed();
    assert.equal(alive(pid), true);
    assert.equal(session.isRunning(), true);
    chmodSync(vault, 0o755);
    await session.close();
  },
);

test(
  "switching vaults revokes old handles and starts only inside the newly admitted root",
  {
    ...quarantine("terminal-vault-switch"),
  },
  async (context) => {
    const { root, vault } = fixture("terminal-isolation");
    const other = join(root, "Second vault");
    mkdirSync(join(other, ".lapis"), { recursive: true });
    writeFileSync(
      join(other, ".lapis/terminal.json"),
      '{"shell":"/bin/sh","cwd":""}',
    );
    const session = await nativeSession("terminal-isolation", root);
    context.after(session.cleanup);
    await choose(session, root, vault);
    const first = await open(session, vault);
    const stale = await savedSessionId(session, vault);
    await returnToVaults(session.browser);
    await session.browser.$("button*=Open Vault").waitForDisplayed();
    await stopped(session, first);
    await choose(session, root, other);
    const second = await open(session, other);
    assert.notEqual(first, second);
    await send(session, "pwd > admitted-root.txt\r");
    await session.browser.waitUntil(async () => {
      try {
        return (
          readFileSync(join(other, "admitted-root.txt"), "utf8").trim() ===
          other
        );
      } catch {
        return false;
      }
    });
    const write = await native(session, "desktop_terminal_command", {
      command: { kind: "write", session_id: stale, data: "touch wrong-root\r" },
    });
    assert.equal(refused(write), true);
    await session.close();
  },
);

test(
  "revoked physical vault admission stops its shell and permits a guarded cleanup retry",
  {
    ...quarantine("terminal-revoked-vault"),
  },
  async (context) => {
    const { root, vault } = fixture("terminal-revoked");
    writeFileSync(
      join(vault, ".lapis/app.json"),
      JSON.stringify({
        pluginData: { terminal: { shell: "/bin/sh", cwd: "" } },
      }),
    );
    const session = await nativeSession("terminal-revoked", root);
    context.after(session.cleanup);
    await choose(session, root, vault);
    const pid = await open(session, vault);
    const id = await savedSessionId(session, vault);
    const original = `${vault}-original`;
    renameSync(vault, original);
    mkdirSync(vault);
    try {
      const write = await native(session, "desktop_terminal_command", {
        command: { kind: "write", session_id: id, data: "must-not-run\r" },
      });
      assert.equal(refused(write), true);
      await session.browser.waitUntil(
        () => {
          try {
            process.kill(pid, 0);
            return false;
          } catch {
            return true;
          }
        },
        {
          timeout: 5000,
          timeoutMsg: "Revocation must terminate the owned shell",
        },
      );
    } finally {
      rmSync(vault, { recursive: true });
      renameSync(original, vault);
    }
    await session.requestClose();
    await session.browser.$(nativeFailure).waitForDisplayed();
    await session.close();
  },
);
