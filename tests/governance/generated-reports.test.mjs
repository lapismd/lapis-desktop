import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

test("generated CI reports preserve source identity while authored release inputs remain tracked", () => {
  const root = mkdtempSync(join(tmpdir(), "lapis-generated-report-source-"));
  const jj = (...args) =>
    execFileSync(
      "jj",
      [
        "--no-pager",
        "--config",
        'user.name="Validation"',
        "--config",
        'user.email="validation@localhost"',
        "--config",
        'signing.behavior="drop"',
        ...args,
      ],
      { cwd: root, encoding: "utf8" },
    ).trim();
  const head = () => jj("log", "-r", "@", "--no-graph", "-T", "commit_id");
  try {
    jj("git", "init", "--colocate", root);
    writeFileSync(
      join(root, ".gitignore"),
      readFileSync(new URL("../../.gitignore", import.meta.url)),
    );
    writeFileSync(join(root, "source.txt"), "immutable source\n");
    const before = head();
    mkdirSync(join(root, ".release/ci-results"), { recursive: true });
    writeFileSync(
      join(root, ".release/ci-results/native.json"),
      '{"passed":true}\n',
    );
    assert.equal(
      head(),
      before,
      "Generated reports must not replace the captured source",
    );
    assert.ok(!jj("file", "list").includes(".release/ci-results/native.json"));
    writeFileSync(
      join(root, ".release/authored-input.json"),
      '{"reviewed":true}\n',
    );
    assert.notEqual(
      head(),
      before,
      "Authored release inputs must retain source guards",
    );
    assert.ok(jj("file", "list").includes(".release/authored-input.json"));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
