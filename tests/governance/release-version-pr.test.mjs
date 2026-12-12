import { isPriorVersionReceipt } from "../../scripts/release/version-branch-receipt.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openVersionPR } from "../../scripts/release/version-pr.mjs";
const source = "a".repeat(40);
function fixture({ moved = false, unrelated = false } = {}) {
  const calls = [];
  const request = async (path, options = {}) => {
    calls.push({ path, ...options });
    if (path.endsWith("/git/ref/heads/main"))
      return { object: { sha: moved ? "c".repeat(40) : source } };
    if (path.includes("/git/ref/heads/changeset-release/"))
      return unrelated ? { object: { sha: "b".repeat(40) } } : null;
    if (path.includes("/compare/"))
      return { files: [{ filename: "src/unrelated.ts" }] };
    if (path.endsWith(`/git/commits/${source}`))
      return { tree: { sha: "base-tree" } };
    if (path.endsWith("/git/trees")) return { sha: "new-tree" };
    if (path.endsWith("/git/commits")) return { sha: "b".repeat(40) };
    if (path.endsWith("/git/refs")) return {};
    if (path.includes("/pulls?")) return [];
    if (path.endsWith("/pulls"))
      return { html_url: "https://example.invalid/pr" };
    throw Error(`Unexpected request ${path}`);
  };
  return { request, calls };
}
test("version PR binds generated file contents and consumed notes to exact main", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "desktop-version-pr-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(join(root, "package.json"), '{"version":"202611.29.0-rc.1"}\n');
  const f = fixture();
  await openVersionPR(
    source,
    ["package.json", ".changeset/note.md"],
    "202611.29.0-rc.1",
    f.request,
    root,
  );
  const tree = f.calls.find((c) => c.path.endsWith("/git/trees")).body;
  assert.equal(tree.base_tree, "base-tree");
  assert.equal(tree.tree[1].sha, null);
  assert.equal(JSON.parse(tree.tree[0].content).version, "202611.29.0-rc.1");
  assert.deepEqual(
    f.calls.find((c) => c.path.endsWith("/git/commits")).body.parents,
    [source],
  );
});
test("moved main and unrelated existing version branch cannot be overwritten", async () => {
  for (const options of [{ moved: true }, { unrelated: true }]) {
    const f = fixture(options);
    await assert.rejects(
      openVersionPR(source, ["package.json"], "202611.29.0-rc.1", f.request),
    );
    assert.equal(
      f.calls.filter((c) => c.method === "POST" || c.method === "PATCH").length,
      0,
    );
  }
});

test("refreshes a generated version receipt after main independently consumes its number", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "desktop-version-collision-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const old = JSON.parse(
    readFileSync(
      new URL("./fixtures/version-intent-receipt.json", import.meta.url),
    ),
  );
  const fresh = old.files.map((p) =>
    p.replace("E-RELEASE-038", "E-RELEASE-039"),
  );
  const f = fixture();
  const request = async (path, options) => {
    if (path.includes("/git/ref/heads/changeset-release/"))
      return { object: { sha: "b".repeat(40) } };
    if (path.includes("/compare/"))
      return {
        files: [
          {
            filename: "spec/src/history/E-RELEASE-038.md",
            status: "added",
            sha: "d".repeat(40),
          },
        ],
      };
    if (path.endsWith("/git/blobs/" + "d".repeat(40)))
      return {
        encoding: "base64",
        content: Buffer.from(
          "# Desktop Changesets version intent\n\n```json\n" +
            JSON.stringify(old, null, 2) +
            "\n```\n",
        ).toString("base64"),
      };
    if (path.includes("/git/refs/heads/")) {
      f.calls.push({ path, ...options });
      return {};
    }
    return f.request(path, options);
  };
  await openVersionPR(source, fresh, "202612.12.0-rc.1", request, root);
  const tree = f.calls.find((c) => c.path.endsWith("/git/trees")).body;
  assert.equal(tree.base_tree, "base-tree");
  assert(
    !tree.tree.some((p) => p.path === "spec/src/history/E-RELEASE-038.md"),
  );
});

test("only exact generated prior receipts qualify for refresh", async () => {
  const record = JSON.parse(
    readFileSync(
      new URL("./fixtures/version-intent-receipt.json", import.meta.url),
    ),
  );
  const fresh = record.files.map((p) =>
    p.replace("E-RELEASE-038", "E-RELEASE-039"),
  );
  const file = {
    filename: "spec/src/history/E-RELEASE-038.md",
    status: "added",
    sha: "d".repeat(40),
  };
  const check = (r, f = file) =>
    isPriorVersionReceipt(f, fresh, async () => ({
      encoding: "base64",
      content: Buffer.from(
        "# Desktop Changesets version intent\n\n```json\n" +
          JSON.stringify(r) +
          "\n```\n",
      ).toString("base64"),
    }));
  for (const alter of [
    (r) => {
      r.contractReview += " manual edits";
    },
    (r) => {
      r.files.push("src/unrelated.ts");
    },
    (r) => {
      r.runs[0].result = "fail";
    },
    (r) => {
      r.result = "pass";
    },
    (r) => {
      r.versions.candidate = "invalid";
    },
  ]) {
    const changed = structuredClone(record);
    alter(changed);
    assert.equal(await check(changed), false);
  }
  assert.equal(await check(record, { ...file, status: "modified" }), false);
  assert.equal(
    await check(record, {
      ...file,
      filename: "spec/src/history/E-OTHER-038.md",
    }),
    false,
  );
});
