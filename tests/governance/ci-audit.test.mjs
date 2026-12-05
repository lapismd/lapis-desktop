import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { auditFindings } from "../../scripts/ci-audit.mjs";

const advisory = {
  github_advisory_id: "GHSA-example",
  module_name: "deepmerge",
  severity: "low",
  findings: [{ version: "4.3.1", paths: [".>build>deepmerge"] }],
};
const policy = {
  exceptions: [
    {
      advisory: "GHSA-example",
      package: "deepmerge",
      version: "4.3.1",
      path: ".>build>deepmerge",
      status: "approved",
      expires: "2026-11-30",
    },
  ],
};
const report = (advisories) => ({
  advisories,
  metadata: { vulnerabilities: { low: Object.keys(advisories).length } },
});
const assess = (
  entry = advisory,
  prod = report({}),
  rules = policy,
  date = "2026-10-30",
) => auditFindings(report({ one: entry }), prod, rules, date);

test("only the exact approved development finding is accepted through its expiry", () => {
  assert.deepEqual(assess(), []);
  assert.deepEqual(assess(advisory, report({}), policy, "2026-11-30"), []);
  assert.ok(assess(advisory, report({}), policy, "2026-12-01").length);
  assert.ok(
    assess(advisory, report({}), {
      exceptions: [{ ...policy.exceptions[0], status: "proposed" }],
    }).length,
  );
});

test("production, new paths, changed versions and new advisories remain blocking", () => {
  assert.ok(
    assess(advisory, report({ one: advisory })).some((line) =>
      line.startsWith("Production"),
    ),
  );
  for (const change of [
    { github_advisory_id: "GHSA-new" },
    { module_name: "other" },
    { severity: "high" },
    { findings: [{ version: "4.3.2", paths: [".>build>deepmerge"] }] },
    {
      findings: [
        {
          version: "4.3.1",
          paths: [".>build>deepmerge", ".>runtime>deepmerge"],
        },
      ],
    },
  ])
    assert.ok(assess({ ...advisory, ...change }).length);
});

test("a dated moderate development exception accepts only its exact findings", () => {
  const glob = {
    github_advisory_id: "GHSA-glob",
    module_name: "glob",
    severity: "moderate",
    findings: [{ version: "10.5.0", paths: [".>tool>glob"] }],
  };
  const rules = {
    exceptions: [
      {
        advisory: "GHSA-glob",
        package: "glob",
        severity: "moderate",
        version: "10.5.0",
        path: ".>tool>glob",
        status: "approved",
        expires: "2026-11-30",
      },
    ],
  };
  assert.deepEqual(assess(glob, report({}), rules), []);
  assert.ok(assess({ ...glob, severity: "high" }, report({}), rules).length);
  assert.ok(
    assess(
      {
        ...glob,
        findings: [
          ...glob.findings,
          { version: "10.5.0", paths: [".>app>glob"] },
        ],
      },
      report({}),
      rules,
    ).length,
  );
});

test("incomplete reports and obsolete exceptions fail closed", () => {
  assert.ok(auditFindings({ error: "network" }, report({}), policy).length);
  assert.ok(
    auditFindings(report({}), report({}), policy).some((line) =>
      line.includes("stale"),
    ),
  );
});

test("current minimatch policy matches only the advisory's retained findings", () => {
  const config = JSON.parse(
    readFileSync("config/dependency-audit.json", "utf8"),
  );
  const rules = {
    exceptions: config.exceptions.filter(
      ({ advisory }) => advisory === "GHSA-g3hv-75wg-m249",
    ),
  };
  const minimatch = {
    github_advisory_id: "GHSA-g3hv-75wg-m249",
    module_name: "minimatch",
    severity: "moderate",
    findings: [
      {
        version: "10.2.6",
        paths: [".>webdriverio>archiver>readdir-glob>minimatch"],
      },
    ],
  };
  assert.deepEqual(assess(minimatch, report({}), rules), []);
  assert.ok(
    assess(
      {
        ...minimatch,
        findings: [
          ...minimatch.findings,
          {
            version: "9.0.9",
            paths: [".>@wdio/cli>@wdio/config>glob>minimatch"],
          },
        ],
      },
      report({}),
      rules,
    ).length,
  );
  assert.ok(
    assess(
      {
        ...minimatch,
        findings: [
          ...minimatch.findings,
          {
            version: "3.1.5",
            paths: [".>@wdio/cli>create-wdio>recursive-readdir>minimatch"],
          },
        ],
      },
      report({}),
      rules,
    ).length,
  );
});

test("new minimatch policy matches only the same development paths", () => {
  const config = JSON.parse(
    readFileSync("config/dependency-audit.json", "utf8"),
  );
  const rules = {
    exceptions: config.exceptions.filter(
      ({ advisory }) => advisory === "GHSA-c859-jr93-m5j4",
    ),
  };
  const minimatch = {
    github_advisory_id: "GHSA-c859-jr93-m5j4",
    module_name: "minimatch",
    severity: "moderate",
    findings: [
      {
        version: "10.2.6",
        paths: [".>webdriverio>archiver>readdir-glob>minimatch"],
      },
    ],
  };
  assert.deepEqual(assess(minimatch, report({}), rules, "2026-12-31"), []);
  assert.ok(assess(minimatch, report({}), rules, "2027-01-01").length);
  assert.ok(
    assess(
      {
        ...minimatch,
        findings: [
          ...minimatch.findings,
          {
            version: "10.2.6",
            paths: [".>runtime>minimatch"],
          },
        ],
      },
      report({}),
      rules,
      "2026-12-02",
    ).length,
  );
});
