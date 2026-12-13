import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parse, stringify } from "yaml";

const sdk = "@lapismd/spec-validator";
test("cold docs setup uses the selected application SDK instead of the frozen bootstrap pin", (t) => {
  const root = mkdtempSync(join(tmpdir(), "desktop-docs-sdk-"));
  const tools = mkdtempSync(join(tmpdir(), "desktop-docs-sdk-tools-"));
  t.after(() => {
    rmSync(root, { recursive: true, force: true });
    rmSync(tools, { recursive: true, force: true });
  });
  mkdirSync(join(root, ".github"));
  cpSync(".github/ci-docs", join(root, ".github/ci-docs"), { recursive: true });
  // Retain a real older-bootstrap transition independently of the current pin.
  const bootstrapPath = join(root, ".github/ci-docs");
  const bootstrapManifest = JSON.parse(
    readFileSync(join(bootstrapPath, "package.json"), "utf8"),
  );
  const bootstrapLock = parse(
    readFileSync(join(bootstrapPath, "pnpm-lock.yaml"), "utf8"),
  );
  const current = `${sdk}@${bootstrapManifest.dependencies[sdk]}`;
  bootstrapManifest.dependencies[sdk] = "0.2.1";
  bootstrapLock.importers["."].dependencies[sdk] = {
    specifier: "0.2.1",
    version: "0.2.1",
  };
  const definition = structuredClone(bootstrapLock.packages[current]);
  const snapshot = structuredClone(bootstrapLock.snapshots[current]);
  delete bootstrapLock.packages[current];
  delete bootstrapLock.snapshots[current];
  definition.resolution.integrity =
    "sha512-aHLByppZkay1axSm8KvCwOJz0si8aDyZBXDGWW+d2VQw+66f1KLimw2rEMjYIpLdoSG9+yN5Kd1MKlAJw7xUVw==";
  bootstrapLock.packages[`${sdk}@0.2.1`] = definition;
  bootstrapLock.snapshots[`${sdk}@0.2.1`] = snapshot;
  writeFileSync(
    join(bootstrapPath, "package.json"),
    JSON.stringify(bootstrapManifest),
  );
  writeFileSync(
    join(bootstrapPath, "pnpm-lock.yaml"),
    stringify(bootstrapLock),
  );
  const lock = structuredClone(bootstrapLock);
  lock.importers["."] = {
    devDependencies: { [sdk]: { specifier: "0.2.2", version: "0.2.2" } },
  };
  lock.packages[`${sdk}@0.2.2`] = {
    ...lock.packages[`${sdk}@0.2.1`],
    resolution: {
      integrity:
        "sha512-j0GAMNwIFsVbcgL3rIqQC/dfr1Lhn90gFmJKbVlWreDKeBoT8UyllPk9eq7ELRWDfDBOiGxytY7XlvAPR5PTVg==",
    },
  };
  lock.snapshots[`${sdk}@0.2.2`] = lock.snapshots[`${sdk}@0.2.1`];
  delete lock.packages[`${sdk}@0.2.1`];
  delete lock.snapshots[`${sdk}@0.2.1`];
  writeFileSync(
    join(root, "package.json"),
    JSON.stringify({ private: true, devDependencies: { [sdk]: "0.2.2" } }),
  );
  writeFileSync(join(root, "pnpm-lock.yaml"), stringify(lock));
  execFileSync(process.execPath, [resolve("scripts/ci/docs-setup.mjs")], {
    cwd: root,
    env: { ...process.env, RUNNER_TEMP: tools },
    stdio: "pipe",
  });
  assert.equal(
    JSON.parse(readFileSync(join(root, "node_modules", sdk, "package.json")))
      .version,
    "0.2.2",
  );
  assert.equal(
    JSON.parse(readFileSync(join(root, ".github/ci-docs/package.json")))
      .dependencies[sdk],
    "0.2.1",
  );
});

import { projectDocsValidator } from "../../scripts/ci/docs-validator-projection.mjs";
const projectionFixture = () => ({
  manifest: JSON.parse(readFileSync("package.json", "utf8")),
  lock: parse(readFileSync("pnpm-lock.yaml", "utf8")),
  toolsManifest: JSON.parse(
    readFileSync(".github/ci-docs/package.json", "utf8"),
  ),
  toolsLock: parse(readFileSync(".github/ci-docs/pnpm-lock.yaml", "utf8")),
});
test("docs projection preserves its frozen tools and every source input", () => {
  const input = projectionFixture();
  const before = structuredClone(input);
  const output = projectDocsValidator(input);
  assert.deepEqual(input, before);
  assert.equal(
    output.manifest.dependencies[sdk],
    input.manifest.devDependencies[sdk],
  );
  for (const [name, version] of Object.entries(
    input.toolsManifest.dependencies,
  )) {
    if (name !== sdk) assert.equal(output.manifest.dependencies[name], version);
  }
  for (const [key, definition] of Object.entries(input.toolsLock.packages)) {
    if (!key.startsWith(`${sdk}@`))
      assert.deepEqual(output.lock.packages[key], definition);
  }
  const selected = `${sdk}@${input.manifest.devDependencies[sdk]}`;
  assert.deepEqual(
    output.lock.packages[selected],
    input.lock.packages[selected],
  );
});
for (const [name, mutate] of [
  ["missing SDK", (d) => delete d.manifest.devDependencies[sdk]],
  [
    "non-registry version",
    (d) => (d.manifest.devDependencies[sdk] = "file:../sdk"),
  ],
  [
    "mismatched importer",
    (d) => (d.lock.importers["."].devDependencies[sdk].version = "0.2.99"),
  ],
  [
    "invalid integrity",
    (d) =>
      (d.lock.packages[
        `${sdk}@${d.manifest.devDependencies[sdk]}`
      ].resolution.integrity = "invalid"),
  ],
  [
    "changed closure",
    (d) =>
      (d.lock.snapshots[
        `${sdk}@${d.manifest.devDependencies[sdk]}`
      ].dependencies.jiti = "99.0.0"),
  ],
  [
    "changed transitive metadata",
    (d) => (d.lock.packages["jiti@2.7.0"].resolution.integrity = "changed"),
  ],
])
  test(`docs projection rejects ${name}`, () => {
    const input = projectionFixture();
    mutate(input);
    assert.throws(() => projectDocsValidator(input), /exact locked SDK/);
  });
