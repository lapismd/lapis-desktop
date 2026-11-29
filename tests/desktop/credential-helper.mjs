// macOS-only assertions, called inside the explicit native bank acceptance lane.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

export function credentialExecutableIdentity(binary) {
  const identity = spawnSync(
    "/usr/bin/codesign",
    ["--display", "--verbose=4", "--arch", "arm64", binary],
    { encoding: "utf8" },
  );
  assert.equal(identity.status, 0);
  const hash = /^CDHash=([a-f0-9]{40})$/mu.exec(identity.stderr)?.[1];
  assert.ok(hash, "Verified executable code identity");
  return hash;
}

export function assertForeignCredentialReaderRefused(binary, service, hash) {
  for (const request of [
    [service, "bank"],
    [service, "bank", hash],
  ]) {
    const foreign = spawnSync(binary, ["--background-credential-read"], {
      input: JSON.stringify(request),
      timeout: 5000,
    });
    assert.equal(foreign.status, 0, "Foreign helper request returned");
    // Never include a returned credential in assertion output.
    assert.equal(foreign.stdout[0], 3, "Foreign parent must be refused");
    assert.equal(
      foreign.stdout.length,
      1,
      "Refusal contains no credential bytes",
    );
  }
}
