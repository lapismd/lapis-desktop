import { isDeepStrictEqual } from "node:util";
import { versionIntentRecord } from "./version-intent-record.mjs";
import { parsePreviewVersion, bundleVersionPattern } from "./contract.mjs";

const receiptPattern = /^spec\/src\/history\/(E-RELEASE-\d{3,})\.md$/;

/** A stale generated receipt may be replaced; main's historical bytes stay in the base tree. */
export async function isPriorVersionReceipt(file, freshFiles, request) {
  const id = receiptPattern.exec(file.filename)?.[1];
  if (!id || file.status !== "added" || !/^[a-f0-9]{40}$/.test(file.sha))
    return false;
  if (freshFiles.filter((p) => receiptPattern.test(p)).length !== 1)
    return false;
  const blob = await request(
    `/repos/lapismd/lapis-desktop/git/blobs/${file.sha}`,
  );
  if (
    blob.encoding !== "base64" ||
    typeof blob.content !== "string" ||
    blob.content.length > 65536
  )
    return false;
  const text = Buffer.from(blob.content, "base64").toString("utf8");
  const match =
    /^# Desktop Changesets version intent\n\n```json\n([\s\S]+)\n```\n$/.exec(
      text,
    );
  if (!match) return false;
  try {
    const record = JSON.parse(match[1]);
    parsePreviewVersion(record.versions?.candidate);
    if (
      !bundleVersionPattern.test(record.versions?.macOSBundle) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(record.date) ||
      !/^\d+\.\d+\.\d+$/.test(record.versions?.node)
    )
      return false;
    const expected = versionIntentRecord({
      id,
      files: freshFiles.map((p) =>
        receiptPattern.test(p) ? file.filename : p,
      ),
      version: record.versions.candidate,
      bundleVersion: record.versions.macOSBundle,
      date: record.date,
      node: record.versions.node,
    });
    return isDeepStrictEqual(record, expected);
  } catch {
    return false;
  }
}
