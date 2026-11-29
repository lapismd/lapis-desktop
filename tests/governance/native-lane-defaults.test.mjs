import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { parse } from "yaml";
import { validationConfig } from "../../scripts/validation/model.mjs";
import {
  macosNativeLanes,
  nativeLaneGate,
  nativeLaneOptIn,
  selectNativeLane,
} from "../../scripts/macos-native-lanes.mjs";

const root = resolve(import.meta.dirname, "../..");
const read = (path) => readFileSync(join(root, path), "utf8");
const { scripts } = JSON.parse(read("package.json"));
const lanes = JSON.parse(read("scripts/validation/lanes.json"));
const ci = read(".github/workflows/ci.yml");
function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory()
      ? walk(path)
      : [relative(root, path).split("\\").join("/")];
  });
}
/** Lane entry points that run without an explicit on-demand request. */
const defaultSurfaces = [
  "scripts/validation/lanes.json",
  "scripts/desktop-tests.mjs",
  "scripts/catalog-tests.mjs",
  "scripts/validation.mjs",
  "scripts/validation/catalog.mjs",
  "vitest.ai.config.mjs",
  "vitest.catalog.config.ts",
  "vitest.workers.config.ts",
  ...walk(resolve(root, ".storybook")),
];
const nativeScripts = macosNativeLanes.map((lane) => lane.script);

test("Docker is the code-level default validation runtime", () => {
  // The Docker worker exports LAPIS_DESKTOP_VALIDATION_RUNTIME=native for its
  // nested in-container dispatch, so the default must be asserted against an
  // explicit empty environment rather than the ambient one.
  assert.equal(
    validationConfig({}, {}).runtime,
    "docker",
    "the code-level default runtime is Docker",
  );
  assert.equal(
    validationConfig({ runtime: "native" }, {}).runtime,
    "native",
    "an explicit ignored local selection still wins",
  );
  assert.equal(
    validationConfig({}, { LAPIS_DESKTOP_VALIDATION_RUNTIME: "native" })
      .runtime,
    "native",
    "the documented environment override still selects the host",
  );
  assert.throws(
    () => validationConfig({ runtime: "host" }, {}),
    /Invalid validation runtime/u,
  );
  assert.match(
    read("scripts/validation/worker.mjs"),
    /LAPIS_DESKTOP_VALIDATION_RUNTIME\s*=\s*"native"/u,
    "only the worker's nested dispatch may pin the native runtime",
  );
  for (const command of Object.values(lanes))
    assert.ok(
      !command.includes("LAPIS_DESKTOP_VALIDATION_RUNTIME"),
      `lane command must not pin a runtime: ${command}`,
    );
});

test("the on-demand inventory covers every lane that bypasses the portable runner", () => {
  for (const lane of macosNativeLanes) {
    assert.ok(scripts[lane.script], `${lane.script} is inventoried but absent`);
    assert.ok(
      lane.needs.length > 0,
      `${lane.name} must state why it is native`,
    );
    if (!lane.delegate)
      assert.ok(
        !scripts[lane.script].includes("validation.mjs"),
        `${lane.script} must stay an explicit native lane`,
      );
    else
      assert.ok(read(lane.delegate).length > 0, `${lane.delegate} is missing`);
  }
  const dispatcher = "test:native:macos";
  assert.equal(
    scripts[dispatcher],
    "node scripts/macos-native-lanes.mjs",
    "the dispatcher is the only documented on-demand entry point",
  );
  const bypassing = Object.entries(scripts).filter(
    ([name, command]) =>
      /^test(?::|$)/.test(name) &&
      !/^test:visual(?::|$)/.test(name) &&
      !command.includes("validation.mjs"),
  );
  assert.deepEqual(
    bypassing.map(([name]) => name).sort(),
    [...nativeScripts, dispatcher].sort(),
    "every test script outside the portable runner must be inventoried",
  );
  assert.equal(
    new Set(nativeScripts).size,
    nativeScripts.length,
    "the inventory must not duplicate a script",
  );
});

test("no default lane collects an on-demand macOS lane", () => {
  for (const surface of defaultSurfaces) {
    if (surface === "scripts/desktop-tests.mjs") continue;
    const source = read(surface);
    for (const name of nativeScripts)
      assert.ok(
        !source.includes(name),
        `${surface} must not collect the on-demand lane ${name}`,
      );
    assert.ok(
      !source.includes("macos-native-lanes"),
      `${surface} must not chain the on-demand dispatcher`,
    );
    assert.ok(
      !source.includes(nativeLaneOptIn),
      `${surface} must not set the on-demand opt-in itself`,
    );
  }
  // The quiet dispatcher documents the separate headed lane in prose, so assert
  // its actual dispatch targets instead of scanning for a name.
  const dispatched = [
    ...read("scripts/desktop-tests.mjs").matchAll(
      /execute\(\s*"pnpm",\s*\[\s*"([^"]+)"/gu,
    ),
  ].map((match) => match[1]);
  assert.deepEqual([...new Set(dispatched)].sort(), ["test", "test:storybook"]);
  assert.ok(!lanes["test:desktop"].includes("--headed"));
  assert.ok(!lanes["test:desktop:headless"].includes("--headed"));
  assert.equal(scripts["ci:headed"], "pnpm test:desktop:headed");
  for (const [name, command] of Object.entries(scripts)) {
    if (
      nativeScripts.includes(name) ||
      name === "test:native:macos" ||
      name === "ci:headed"
    )
      continue;
    for (const native of nativeScripts)
      assert.ok(
        !command.includes(native),
        `default script ${name} must not chain ${native}`,
      );
    assert.ok(
      !command.includes("macos-native-lanes") &&
        !command.includes("desktop-acceptance"),
      `default script ${name} must not chain native acceptance`,
    );
  }
});

test("the dispatcher refuses without an explicit on-demand request", () => {
  assert.equal(nativeLaneGate({}).ok, false);
  assert.match(nativeLaneGate({}).reason, /LAPIS_DESKTOP_NATIVE_LANE=1/u);
  assert.equal(
    nativeLaneGate({ [nativeLaneOptIn]: "1" }, "linux", "x64").ok,
    false,
  );
  assert.match(
    nativeLaneGate({ [nativeLaneOptIn]: "1" }, "linux", "x64").reason,
    /macOS ARM64/u,
  );
  assert.equal(
    nativeLaneGate({ [nativeLaneOptIn]: "true" }, "darwin", "arm64").ok,
    false,
    "only the literal opt-in value unlocks a native lane",
  );
  assert.equal(
    nativeLaneGate({ [nativeLaneOptIn]: "1" }, "darwin", "arm64").ok,
    true,
  );
  assert.throws(() => selectNativeLane([]), /Name one on-demand lane/u);
  assert.throws(
    () => selectNativeLane(["--", "pnpm"]),
    /not an inventoried macOS native lane/u,
  );
  assert.equal(
    selectNativeLane(["--", "headed"]).lane.script,
    "test:desktop:headed",
  );
  assert.deepEqual(selectNativeLane(["api", "--", "extra"]).passthrough, [
    "extra",
  ]);
});

test("hosted CI keeps tests on Linux and excludes on-demand macOS lanes", () => {
  assert.equal(
    scripts["ci:quality"],
    "node scripts/ci/run-selected.mjs quality",
  );
  assert.equal(scripts["ci:unit"], "node scripts/ci/run-selected.mjs unit");
  const runner = readFileSync("scripts/ci/run-selected.mjs", "utf8");
  assert.match(runner, /GITHUB_ACTIONS === "true"/);
  assert.match(runner, /kind === "unit" \? "test" : "check"/);
  assert.match(scripts["ci:governance"], /^pnpm spec:check && /u);
  assert.match(scripts["ci:governance"], /pnpm spec:first --base /u);
  assert.match(
    scripts["ci:bundle"],
    /^pnpm desktop:bundle --debug && pnpm check:bundle$/u,
  );
  for (const task of [
    "ci:quality",
    "ci:unit",
    "ci:storybook-static",
    "ci:storybook-interaction",
    "ci:bundle",
  ])
    assert.equal(
      ci.match(new RegExp(`run-turbo\\.mjs ${task}\\b`, "g"))?.length,
      1,
      `CI runs ${task} in its own job`,
    );
  assert.doesNotMatch(ci, /macos-native-lanes\.mjs/u);
  assert.doesNotMatch(ci, /run-turbo\.mjs ci:headed\b/u);
  assert.match(ci, /node scripts\/ci\/docs\.mjs/);
  assert.doesNotMatch(ci, /jj@0\.45\.1/u);
  assert.doesNotMatch(ci, /install-tools\.mjs --ci/u);
  assert.match(ci, /\.\/\.github\/actions\/setup-ci-tools/u);
  assert.match(ci, /LAPIS_DESKTOP_VALIDATION_RUNTIME: native/u);
  const workflow = parse(read(".github/workflows/ci.yml"));
  assert.equal(workflow.jobs.quality["runs-on"], "ubuntu-24.04");
  assert.equal(workflow.jobs.unit["runs-on"], "ubuntu-24.04");
  assert.equal(workflow.jobs.bundle["runs-on"], "macos-15");
  const selectors = [
    ...walk(resolve(root, "scripts")),
    ".github/workflows/ci.yml",
    ".github/workflows/publish-storybook-pages.yml",
    "package.json",
  ].filter(
    (path) =>
      /\.(?:mjs|ts|js|json|yml)$/u.test(path) &&
      /LAPIS_DESKTOP_VALIDATION_RUNTIME[^\n]{0,24}native/u.test(read(path)),
  );
  assert.deepEqual(
    selectors.sort(),
    [
      ".github/workflows/ci.yml",
      ".github/workflows/publish-storybook-pages.yml",
      // This CI-only dispatcher observes the preselected runtime and otherwise uses full Docker commands.
      "scripts/ci/run-selected.mjs",
      "scripts/local-macos-build.mjs",
      "scripts/macos-native-lanes.mjs",
      "scripts/validation.mjs",
      // The worker re-selects the runtime for its nested in-container dispatch.
      "scripts/validation/worker.mjs",
    ].sort(),
    "only the runner mechanism, the on-demand dispatcher and hosted CI may select native",
  );
});

test("native bank acceptance refuses missing opt-in before argument handling", async () => {
  const { spawnSync } = await import("node:child_process");
  const { fileURLToPath } = await import("node:url");
  const entry = fileURLToPath(
    new URL("../../scripts/job-network-acceptance.mjs", import.meta.url),
  );
  const result = spawnSync(process.execPath, [entry, "--must-not-run"], {
    env: { ...process.env, LAPIS_DESKTOP_NATIVE_LANE: "0" },
    encoding: "utf8",
    timeout: 10000,
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /explicit LAPIS_DESKTOP_NATIVE_LANE=1/u);
  assert.doesNotMatch(result.stderr, /takes no arguments/u);
});
