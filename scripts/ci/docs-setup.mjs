import { existsSync } from "node:fs";
import { cp, mkdir, symlink, readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { createRequire } from "node:module";
import { projectDocsValidator } from "./docs-validator-projection.mjs";
if (!process.env.RUNNER_TEMP || existsSync("node_modules"))
  throw Error(
    "Docs setup requires a fresh checkout and runner temporary directory",
  );
const directory = join(process.env.RUNNER_TEMP, "lapis-desktop-docs-tools");
await mkdir(directory, { recursive: true });
for (const name of ["package.json", "pnpm-lock.yaml"])
  await cp(join(".github/ci-docs", name), join(directory, name));
execFileSync("pnpm", ["install", "--frozen-lockfile", "--ignore-scripts"], {
  cwd: directory,
  stdio: "inherit",
});
// Bootstrap only the reviewed public parser, then freeze the selected SDK from
// the application lock. No private application dependency is installed.
const { parse, stringify } = createRequire(join(directory, "package.json"))(
  "yaml",
);
const read = (file) => readFile(file, "utf8");
const projected = projectDocsValidator({
  manifest: JSON.parse(await read("package.json")),
  lock: parse(await read("pnpm-lock.yaml")),
  toolsManifest: JSON.parse(await read(join(directory, "package.json"))),
  toolsLock: parse(await read(join(directory, "pnpm-lock.yaml"))),
});
await writeFile(
  join(directory, "package.json"),
  JSON.stringify(projected.manifest, null, 2) + "\n",
);
await writeFile(join(directory, "pnpm-lock.yaml"), stringify(projected.lock));
execFileSync(
  "pnpm",
  ["install", "--frozen-lockfile", "--ignore-scripts", "--ignore-pnpmfile"],
  {
    cwd: directory,
    stdio: "inherit",
  },
);
await symlink(join(directory, "node_modules"), "node_modules", "dir");
