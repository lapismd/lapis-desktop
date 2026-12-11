import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { parse } from "yaml";
const read = (file) =>
  parse(readFileSync(new URL(`../../${file}`, import.meta.url), "utf8"));

test("every tap PR caller separates upstream readers from the restricted App writer", () => {
  const desktop = read(".github/workflows/release-desktop.yml");
  const cli = read(".github/workflows/release-cli-tap.yml");
  const callers = [
    cli.jobs.update,
    desktop.jobs["tap-update"],
    desktop.jobs["recover-tap"],
  ];
  assert.equal(callers.length, 3);
  for (const job of callers) {
    assert.ok(job, "all three public release/recovery paths must be covered");
    const writer = job.steps.find((step) =>
      step.run?.includes("scripts/open-update-pr.mjs"),
    );
    assert.ok(writer);
    assert.equal(writer.env.GH_TOKEN, "${{ steps.app.outputs.token }}");
    assert.equal(writer.env.UPSTREAM_READ_TOKEN, "${{ github.token }}");
    const app = job.steps.find((step) => step.id === "app");
    assert.equal(app.with.repositories, "homebrew-tap");
    assert.equal(app.with["permission-contents"], "write");
    assert.equal(app.with["permission-pull-requests"], "write");
  }
  const checkout = cli.jobs.update.steps.find(
    (step) => step.with?.repository === "lapismd/homebrew-tap",
  );
  assert.match(checkout.with.ref, /^[a-f0-9]{40}$/u);
  assert.equal(checkout.with.ref, desktop.env.HOMEBREW_TAP_REF);
});
