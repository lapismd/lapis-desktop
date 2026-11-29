import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { changesetBin } from "./changesets.mjs";
import { bundleVersionPattern, parsePreviewVersion } from "./contract.mjs";

export function nextPreviewVersion(version, date = new Date()) {
  const current = parsePreviewVersion(version);
  if (!(date instanceof Date) || Number.isNaN(date.getTime()))
    throw Error("A valid UTC version date is required");
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const prefix = `${year}${String(month).padStart(2, "0")}.${day}.0`;
  if (current.format === "calendar") {
    const currentDay = Date.UTC(current.year, current.month - 1, current.day);
    const versionDay = Date.UTC(year, month - 1, day);
    if (versionDay < currentDay)
      throw Error("UTC version date cannot move backwards");
    if (versionDay === currentDay) {
      const rc = current.rc + 1;
      if (!Number.isSafeInteger(rc))
        throw Error("Preview release candidate number is too large");
      return `${prefix}-rc.${rc}`;
    }
  }
  return `${prefix}-rc.1`;
}

export function nextBundleVersion(version) {
  if (!bundleVersionPattern.test(version))
    throw Error("A valid numeric macOS bundle version is required");
  const parts = version.split(".").map(Number);
  parts[2] += 1;
  if (!parts.every(Number.isSafeInteger))
    throw Error("macOS bundle version is too large");
  return parts.join(".");
}
export function releasePlan(root = process.cwd()) {
  if (
    !readdirSync(join(root, ".changeset")).some(
      (f) => f.endsWith(".md") && f !== "README.md",
    )
  )
    return { releases: [], changesets: [] };
  mkdirSync(join(root, ".local/release"), { recursive: true });
  execFileSync(
    process.execPath,
    [changesetBin, "status", "--output=.local/release/changesets-plan.json"],
    { cwd: root, stdio: "inherit" },
  );
  const plan = JSON.parse(
    readFileSync(join(root, ".local/release/changesets-plan.json"), "utf8"),
  );
  if (
    !Array.isArray(plan.releases) ||
    plan.releases.some((r) => r.name !== "@lapismd/lapis-desktop")
  )
    throw Error("Only the Desktop preview package may be versioned");
  return plan;
}
export function versionDesktop(root = process.cwd(), date = new Date()) {
  const read = (p) => readFileSync(join(root, p), "utf8");
  const pkg = JSON.parse(read("package.json")),
    version = nextPreviewVersion(pkg.version, date),
    overlay = JSON.parse(read("src-tauri/tauri.preview.conf.json")),
    bundleVersion = nextBundleVersion(overlay.bundle?.macOS?.bundleVersion);
  for (const [path, pattern] of [
    [
      "src-tauri/Cargo.toml",
      /\[package\]\nname = "lapis-desktop"\nversion = "([^"]+)"/g,
    ],
    [
      "src-tauri/Cargo.lock",
      /\[\[package\]\]\nname = "lapis-desktop"\nversion = "([^"]+)"/g,
    ],
  ]) {
    const matches = [...read(path).matchAll(pattern)];
    if (matches.length !== 1 || matches[0][1] !== pkg.version)
      throw Error("Desktop native version preflight failed");
  }
  if (
    JSON.parse(read("src-tauri/tauri.conf.json")).version !== pkg.version ||
    !bundleVersionPattern.test(overlay.bundle?.macOS?.bundleVersion)
  )
    throw Error("Desktop bundle version preflight failed");
  const plan = releasePlan(root);
  if (!plan.releases.length) throw Error("No Changesets release intent");
  execFileSync(process.execPath, [changesetBin, "version"], {
    cwd: root,
    stdio: "inherit",
  });
  const generated = JSON.parse(read("package.json"));
  const generatedVersion = generated.version;
  if (generatedVersion === pkg.version)
    throw Error("Changesets did not version the Desktop package");
  const json = (p, change) => {
    const v = JSON.parse(read(p));
    change(v);
    writeFileSync(join(root, p), JSON.stringify(v, null, 2) + "\n");
  };
  json("package.json", (v) => (v.version = version));
  json("src-tauri/tauri.conf.json", (v) => (v.version = version));
  json(
    "src-tauri/tauri.preview.conf.json",
    (v) => (v.bundle.macOS.bundleVersion = bundleVersion),
  );
  for (const [p, pattern] of [
    [
      "src-tauri/Cargo.toml",
      /(\[package\]\nname = "lapis-desktop"\nversion = ")[^"]+("|$)/g,
    ],
    [
      "src-tauri/Cargo.lock",
      /(\[\[package\]\]\nname = "lapis-desktop"\nversion = ")[^"]+("|$)/g,
    ],
  ]) {
    const text = read(p);
    if ([...text.matchAll(pattern)].length !== 1)
      throw Error("Desktop native version entry is missing or ambiguous");
    writeFileSync(
      join(root, p),
      text.replace(pattern, (_, prefix, suffix) => prefix + version + suffix),
    );
  }
  const changelog = read("CHANGELOG.md");
  const heading = `## ${generatedVersion}`;
  if (!changelog.includes(heading))
    throw Error("Changesets changelog heading is missing");
  writeFileSync(
    join(root, "CHANGELOG.md"),
    changelog.replace(heading, `## ${version}`),
  );
  return {
    version,
    bundleVersion,
    previousVersion: pkg.version,
    changesets: plan.changesets.map((c) => c.id),
  };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  versionDesktop();
