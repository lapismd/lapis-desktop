export function versionIntentRecord({
  id,
  files,
  version,
  bundleVersion,
  date = new Date().toISOString().slice(0, 10),
  node = process.versions.node,
}) {
  return {
    id,
    date,
    revision: "enclosing-change",
    result: "pending",
    requirements: ["LD-GOV-002", "LD-REL-001", "LD-REL-004"],
    files,
    contractReview:
      "Changesets consumes reviewed Desktop release notes and advances the UTC calendar preview: a new date starts rc.1 and the same date increments rc.N. Package, Cargo, lock and Tauri public versions stay synchronized, mapped governance and distribution chapters carry the same pending intent, and the numeric Apple bundle version advances independently; no npm package or stable cutover is authorized.",
    acceptanceReview:
      "Version preparation is not release acceptance. Full exact-source CI, candidate packaging, native Linux Homebrew qualification and immutable-publication verification must pass after this PR merges.",
    runs: [
      {
        name: "Changesets preview version preparation",
        command: "node scripts/release/version-pr.mjs",
        result: "pass",
        failures: 0,
      },
    ],
    versions: {
      node,
      changesets: "3.0.3",
      candidate: version,
      macOSBundle: bundleVersion,
    },
    remaining: [
      "Full exact-source CI and candidate/native installation qualification",
      "Verified GitHub publication and generated Homebrew update",
    ],
  };
}
