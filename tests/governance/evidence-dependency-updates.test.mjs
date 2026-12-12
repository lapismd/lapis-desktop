import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { evidenceFindings } from "../../scripts/evidence.mjs";
import * as specification from "@lapismd/spec-validator";

const dependencyUpdatesSupported =
  typeof specification.isDependencyUpdate === "function";

function fixture(context) {
  const root = mkdtempSync(join(tmpdir(), "desktop-dependency-evidence-"));
  context.after(() => rmSync(root, { recursive: true, force: true }));
  const jj = (...args) =>
    execFileSync(
      "jj",
      [
        "--no-pager",
        "--config",
        "signing.behavior='drop'",
        "--config",
        "user.name='Evidence fixture'",
        "--config",
        "user.email='fixture@invalid'",
        ...args,
      ],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    );
  const write = (path, content) => writeFileSync(join(root, path), content);
  const manifest = (dependencies = { example: "^1.0.0" }, extra = {}) =>
    write(
      "package.json",
      JSON.stringify({ name: "fixture", dependencies, ...extra }),
    );
  jj("git", "init", "--colocate", ".");
  for (const path of [
    "src",
    "spec/src/current",
    "spec/src/history",
    "spec/evidence",
  ])
    mkdirSync(join(root, path), { recursive: true });
  write("spec/evidence/legacy-validation-receipts.json", "[]\n");
  write(
    "spec/src/current/governance.md",
    "| LD-GOV-004 | Evidence MUST remain accurate. |\n",
  );
  manifest();
  write(
    "pnpm-lock.yaml",
    "lockfileVersion: '9.0'\nimporters:\n  .:\n    dependencies:\n      example:\n        specifier: ^1.0.0\n        version: 1.0.0\n",
  );
  jj("commit", "-m", "Existing dependency graph");
  const findings = (options) => {
    jj("status");
    const previousHead = process.env.LAPIS_DESKTOP_HEAD;
    delete process.env.LAPIS_DESKTOP_HEAD;
    try {
      return evidenceFindings(root, { base: "@-", ...options }).errors;
    } finally {
      if (previousHead === undefined) delete process.env.LAPIS_DESKTOP_HEAD;
      else process.env.LAPIS_DESKTOP_HEAD = previousHead;
    }
  };
  return { root, jj, write, manifest, findings };
}

test("version and lock refreshes need no fresh evidence for any author", (context) => {
  const f = fixture(context);
  f.manifest({ example: "^1.1.0" });
  f.write(
    "pnpm-lock.yaml",
    "lockfileVersion: '9.0'\nimporters:\n  .:\n    dependencies:\n      example:\n        specifier: ^1.1.0\n        version: 1.1.0\n",
  );
  assert.deepEqual(
    f.findings(),
    dependencyUpdatesSupported
      ? []
      : [
          "package.json: no fresh evidence coverage.",
          "pnpm-lock.yaml: no fresh evidence coverage.",
        ],
  );
});

test("new dependency edges and manifest behavior still require evidence", (context) => {
  const f = fixture(context);
  for (const [dependencies, extra] of [
    [{ example: "^1.1.0", added: "^1.0.0" }, {}],
    [{}, {}],
    [{ example: "file:../example" }, {}],
    [{ example: "^1.1.0" }, { scripts: { test: "skip-tests" } }],
  ]) {
    f.manifest(dependencies, extra);
    assert.ok(
      f.findings().includes("package.json: no fresh evidence coverage."),
    );
  }
});

test("a version bump cannot exempt implementation files in the same change", (context) => {
  const f = fixture(context);
  f.manifest({ example: "^1.1.0" });
  f.write("src/behavior.ts", "export const behavior = 'changed';\n");
  assert.deepEqual(f.findings(), [
    ...(dependencyUpdatesSupported
      ? []
      : ["package.json: no fresh evidence coverage."]),
    "src/behavior.ts: no fresh evidence coverage.",
  ]);
});

test("dependency eligibility is checked against every merge parent", (context) => {
  const f = fixture(context);
  const base = f.jj("log", "-r", "@-", "--no-graph", "-T", "commit_id").trim();
  f.manifest({ example: "^1.1.0" });
  f.jj("commit", "-m", "Version bump");
  const left = f.jj("log", "-r", "@-", "--no-graph", "-T", "commit_id").trim();
  f.jj("new", base, "-m", "Independent manifest change");
  f.manifest({ example: "^1.1.0" }, { scripts: { test: "node --test" } });
  f.jj("commit", "-m", "New script");
  const right = f.jj("log", "-r", "@-", "--no-graph", "-T", "commit_id").trim();
  f.jj("new", left, right, "-m", "Merge dependencies and behavior");
  assert.ok(
    f.findings({ base }).includes("package.json: no fresh evidence coverage."),
  );
});
