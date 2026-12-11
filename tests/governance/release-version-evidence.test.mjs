import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { versionEvidence } from "../../scripts/release/version-evidence.mjs";

function fixture(
  t,
  intent = "Published preview: [2026.31.6-rc.5](../history/E-JOB-005.md).",
) {
  const root = mkdtempSync(join(tmpdir(), "desktop-version-history-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const part of ["history", "current", "navigation"])
    mkdirSync(join(root, "spec/src", part), { recursive: true });
  const historical =
    "Release `2026.31.6-rc.2` retains candidate qualification in [E-CLI-007](../history/E-CLI-007.md).\n";
  writeFileSync(
    join(root, "spec/src/current/desktop.md"),
    `${intent}\n\n${historical}`,
  );
  writeFileSync(
    join(root, "spec/src/current/governance.md"),
    "[Preview](distribution.md).\n",
  );
  writeFileSync(
    join(root, "spec/src/current/distribution.md"),
    "Current preview intent: awaiting its reviewed version PR.\n",
  );
  writeFileSync(join(root, "spec/src/navigation/history-01.md"), "");
  const prepare = (previousVersion, version) =>
    versionEvidence(
      {
        previousVersion,
        version,
        changesets: ["reviewed-note"],
      },
      root,
    );
  return {
    root,
    historical,
    prepare,
    read: (p) => readFileSync(join(root, p), "utf8"),
    write: (p, contents) => writeFileSync(join(root, p), contents),
  };
}

test("preview version intent preserves earlier qualification and remains pending across releases", (t) => {
  const f = fixture(t);
  f.prepare("2026.31.6-rc.5", "202611.29.0-rc.1");
  assert.ok(f.read("spec/src/current/desktop.md").endsWith(f.historical));
  assert.match(
    f.read("spec/src/current/desktop.md"),
    /Preview intent: \[202611\.29\.0-rc\.1\]\(\.\.\/history\/E-RELEASE-001\.md\) \(pending\)\./,
  );
  assert.match(
    f.read("spec/src/current/desktop.md"),
    /Published preview: \[2026\.31\.6-rc\.5\]/,
  );
  assert.match(
    f.read("spec/src/current/governance.md"),
    /\[202611\.29\.0-rc\.1\]\(distribution\.md\)/,
  );
  assert.match(
    f.read("spec/src/current/distribution.md"),
    /Current preview intent: 202611\.29\.0-rc\.1 \(E-RELEASE-001; pending\)\./,
  );
  f.prepare("202611.29.0-rc.1", "202611.29.0-rc.2");
  assert.ok(f.read("spec/src/current/desktop.md").endsWith(f.historical));
  assert.match(
    f.read("spec/src/current/desktop.md"),
    /\[202611\.29\.0-rc\.2\]\(\.\.\/history\/E-RELEASE-002\.md\) \(pending\)\./,
  );
  for (const id of ["001", "002"]) {
    const receipt = f.read(`spec/src/history/E-RELEASE-${id}.md`);
    assert.match(receipt, /"result": "pending"/);
    assert.match(
      receipt,
      /Full exact-source CI and candidate\/native installation qualification/,
    );
  }
});

test("missing or ambiguous canonical version mapping anchors fail closed", (t) => {
  for (const [path, contents, expected] of [
    [
      "spec/src/current/governance.md",
      "No release mapping.\n",
      /governance version intent anchor/,
    ],
    [
      "spec/src/current/distribution.md",
      "Current preview intent: awaiting its reviewed version PR.\n\nCurrent preview intent: awaiting its reviewed version PR.\n",
      /distribution version intent anchor/,
    ],
  ]) {
    const f = fixture(t);
    f.write(path, contents);
    assert.throws(
      () => f.prepare("2026.31.6-rc.5", "202611.29.0-rc.1"),
      expected,
    );
  }
});

test("the current Distribution governance link retains the pending version mapping", (t) => {
  const f = fixture(t);
  f.write(
    "spec/src/current/governance.md",
    "Notes cohort. [Distribution](distribution.md)\nowns releases; qualification remains required.\n",
  );
  f.prepare("2026.31.6-rc.5", "202612.11.0-rc.1");
  assert.equal(
    f.read("spec/src/current/governance.md"),
    "Notes cohort. [202612.11.0-rc.1](distribution.md)\nowns releases; qualification remains required.\n",
  );
});

test("missing or ambiguous version-intent anchors fail before rewriting qualification", (t) => {
  for (const intent of [
    "No intent anchor",
    "Preview intent: awaiting its reviewed version PR.\n\nPreview intent: awaiting its reviewed version PR.",
    "Published preview: [one](../history/E-ONE.md).\n\nPublished preview: [two](../history/E-TWO.md).",
  ]) {
    const f = fixture(t, intent);
    const before = f.read("spec/src/current/desktop.md");
    assert.throws(
      () => f.prepare("2026.31.6-rc.5", "202611.29.0-rc.1"),
      /version intent anchor/,
    );
    assert.equal(f.read("spec/src/current/desktop.md"), before);
  }
});
