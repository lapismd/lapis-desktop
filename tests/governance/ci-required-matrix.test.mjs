import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { parse } from "yaml";

const linux = parse(readFileSync(".github/workflows/ci.yml", "utf8")).jobs
  .linux;
const admitted = (selected, result = "success") =>
  Function(
    "needs",
    "always",
    `return ${linux.if}`,
  )({ changes: { result, outputs: { linux: String(selected) } } }, () => true);

test("docs-only PRs instantiate both required Linux target contexts", () => {
  assert.equal(
    admitted(false),
    true,
    "job gating must not suppress matrix expansion",
  );
  assert.deepEqual(
    linux.strategy.matrix.include.map(
      ({ target }) => `Native Linux (${target})`,
    ),
    [
      "Native Linux (x86_64-unknown-linux-gnu)",
      "Native Linux (aarch64-unknown-linux-gnu)",
    ],
  );
  const report = linux.steps.find(
    ({ name }) => name === "Record unselected required Linux context",
  );
  assert.equal(report.if, "needs.changes.outputs.linux != 'true'");
  assert.match(report.run, /no native build or test was executed/u);
});

test("selected native work and failed-planner fencing remain unchanged", () => {
  assert.equal(admitted(true), true);
  assert.equal(admitted(false, "failure"), false);
  assert.equal(admitted(true, "failure"), false);
  assert.equal(
    linux.steps.find(({ name }) => name === "Build the Linux release binary")
      .if,
    "needs.changes.outputs.linux_build == 'true'",
  );
  assert.match(
    linux.steps.find(
      ({ name }) => name === "Run portable Rust service tests on Linux x86_64",
    ).if,
    /needs.changes.outputs.rust == 'true'/u,
  );
});
