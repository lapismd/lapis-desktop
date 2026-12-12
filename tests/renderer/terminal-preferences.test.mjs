import { test } from "node:test";
import assert from "node:assert/strict";

test("existing installed disabling remains the bundled default without rewriting unrelated data", async () => {
  const { terminalEnabledByDefault } = await import(
    "../../src/lib/terminal/terminal-preferences.ts"
  );
  const data = new Map();
  const app = {
    vault: {
      adapter: {
        exists: async (path) => data.has(path),
        read: async (path) => data.get(path),
      },
    },
  };
  assert.equal(await terminalEnabledByDefault(app), true);
  data.set(
    ".lapis/installed-plugins.json",
    JSON.stringify({
      plugins: { terminal: { enabled: false }, other: { enabled: true } },
    }),
  );
  const original = [...data];
  assert.equal(await terminalEnabledByDefault(app), false);
  assert.deepEqual([...data], original);
  data.clear();
  data.set(".lapis/app-shell-plugins.json", '{"terminal":false,"other":true}');
  assert.equal(await terminalEnabledByDefault(app), false);
  data.set(".lapis/app-shell-plugins.json", "not-json");
  await assert.rejects(terminalEnabledByDefault(app));
});
