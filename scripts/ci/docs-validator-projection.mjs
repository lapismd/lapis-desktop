import { isDeepStrictEqual as equal } from "node:util";
const sdk = "@lapismd/spec-validator";
const reject = () => {
  throw Error(
    "Docs validator projection requires the exact locked SDK and unchanged published closure",
  );
};
export function projectDocsValidator({
  manifest,
  lock,
  toolsManifest,
  toolsLock,
}) {
  const version = manifest.devDependencies?.[sdk];
  const row = lock.importers?.["."]?.devDependencies?.[sdk];
  const previous = toolsManifest.dependencies?.[sdk];
  const before = `${sdk}@${previous}`;
  const after = `${sdk}@${version}`;
  const definition = lock.packages?.[after];
  const snapshot = lock.snapshots?.[after];
  const oldSnapshot = toolsLock.snapshots?.[before];
  if (
    !/^0\.2\.\d+$/.test(version ?? "") ||
    row?.specifier !== version ||
    row?.version !== version ||
    !/^0\.2\.\d+$/.test(previous ?? "") ||
    toolsLock.importers?.["."]?.dependencies?.[sdk]?.specifier !== previous ||
    toolsLock.importers?.["."]?.dependencies?.[sdk]?.version !== previous ||
    !/^sha512-[A-Za-z0-9+/]{86}==$/.test(
      definition?.resolution?.integrity ?? "",
    ) ||
    !oldSnapshot ||
    !equal(snapshot, oldSnapshot) ||
    !equal(Object.keys(snapshot.dependencies ?? {}).sort(), [
      "jiti",
      "typescript",
    ]) ||
    !equal(Object.keys(definition.resolution).sort(), ["integrity"]) ||
    ["tarball", "directory"].some((key) =>
      Object.hasOwn(definition.resolution, key),
    )
  )
    reject();
  for (const [name, selected] of Object.entries(snapshot.dependencies)) {
    const key = `${name}@${selected}`;
    if (
      !equal(lock.packages?.[key], toolsLock.packages?.[key]) ||
      !equal(lock.snapshots?.[key], toolsLock.snapshots?.[key]) ||
      !lock.packages?.[key] ||
      !equal(lock.snapshots?.[key], {})
    )
      reject();
  }
  if (
    Object.keys(lock.packages).filter((key) => key.startsWith(`${sdk}@`))
      .length !== 1 ||
    Object.keys(toolsLock.packages).filter((key) => key.startsWith(`${sdk}@`))
      .length !== 1
  )
    reject();
  const projectedManifest = structuredClone(toolsManifest);
  const projectedLock = structuredClone(toolsLock);
  projectedManifest.dependencies[sdk] = version;
  projectedLock.importers["."].dependencies[sdk] = {
    specifier: version,
    version,
  };
  delete projectedLock.packages[before];
  delete projectedLock.snapshots[before];
  projectedLock.packages[after] = structuredClone(definition);
  projectedLock.snapshots[after] = structuredClone(snapshot);
  return { manifest: projectedManifest, lock: projectedLock };
}
