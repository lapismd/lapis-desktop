import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { artifactPaths } from "./tasks-installed-assets.mjs";
import { pluginImportMap } from "../../scripts/plugin-host-modules.ts";

// The signed archive the official Lapis plugin registry lists for this version
// (plugin-registry entries/official/contacts.jsonc). Never a source link.
export const registryContacts = {
  version: "0.1.2",
  url: "https://github.com/lapismd/lapis-plugin-contacts/releases/download/%40lapis-notes/lapis-plugin-contacts%400.1.2/contacts-0.1.2.lapis-plugin",
  sha256: "4d59ca0b504ed80769fd09bde53c2baf9c1d05ce85d0253a72711d11013cdae8",
  size: 3212930,
};
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

/**
 * Deploy the unchanged registry bytes as an installed but not enabled plugin.
 * Enabling is left to the host; installation-signature acceptance is separate.
 */
export async function installRegistryContacts(root, vault) {
  const response = await fetch(registryContacts.url, {
    signal: AbortSignal.timeout(60_000),
  });
  assert.equal(response.ok, true, `Registry download: ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.length, registryContacts.size);
  assert.equal(digest(bytes), registryContacts.sha256);
  const archive = join(root, "registry-contacts.lapis-plugin");
  writeFileSync(archive, bytes);
  const target = join(vault, ".lapis/plugins/contacts");
  mkdirSync(target, { recursive: true });
  execFileSync("python3", [
    "-c",
    "import pathlib,sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); assert all(not pathlib.PurePosixPath(n).is_absolute() and '..' not in pathlib.PurePosixPath(n).parts and '\\\\' not in n for n in z.namelist()); z.extractall(sys.argv[2])",
    archive,
    target,
  ]);
  const manifest = JSON.parse(
    readFileSync(join(target, "manifest.json"), "utf8"),
  );
  assert.equal(manifest.id, "contacts");
  assert.equal(manifest.version, registryContacts.version);
  assert.equal(manifest.enabledByDefault, false);
  const workspace = manifest.lapis.runtime.entries.workspace;
  for (const id of workspace.sharedDependencies)
    assert.ok(
      Object.hasOwn(pluginImportMap.imports, id),
      `Unavailable host module ${id}`,
    );
  // Every payload byte must match the signed release record it shipped with.
  const signed = JSON.parse(
    readFileSync(join(target, "release.signed.json"), "utf8"),
  ).signed;
  assert.equal(signed.pluginId, "contacts");
  assert.equal(signed.version, registryContacts.version);
  assert.equal(signed.source.package, "@lapis-notes/lapis-plugin-contacts");
  for (const file of signed.files) {
    const payload = readFileSync(join(target, file.path));
    assert.equal(payload.length, file.size, file.path);
    assert.equal(digest(payload), file.sha256, file.path);
  }
  const files = artifactPaths(target).map((path) => {
    const payload = readFileSync(join(target, path));
    return { path, size: payload.length, sha256: digest(payload) };
  });
  assert.deepEqual(
    files
      .map((file) => file.path)
      .filter((path) => path !== "release.signed.json"),
    signed.files.map((file) => file.path).sort(),
    "Unexpected or missing registry payload file",
  );
  writeFileSync(
    join(vault, ".lapis/installed-plugins.json"),
    JSON.stringify({
      schemaVersion: 1,
      plugins: {
        contacts: {
          pluginId: "contacts",
          installedVersion: registryContacts.version,
          provenance: "development",
          files,
        },
      },
    }),
  );
}
