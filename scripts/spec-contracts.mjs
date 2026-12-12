// One chapter list keeps spec-first, document roles and evidence coverage aligned.
const chapters = [
  "desktop",
  "mobile-layout",
  "tasks",
  "lapis-sync",
  "background",
  "files",
  "navigation",
  "integration",
  "windows",
  "plugins",
  "plugin-oauth",
  "rex",
  "terminal",
  "skills",
  "ai",
  "ai-queue",
  "ai-presentation",
  "repository",
  "repository-navigation",
  "vault-backup",
  "governance",
  "ci",
  "distribution",
  "local-dependencies",
  "migration",
];
export function canonicalContractPattern(prefix = "") {
  return `^${prefix}(?:current/(?:${chapters.join("|")})|backlog/markdown-review-contract)\\.md$`;
}
export const canonicalContractPath = new RegExp(
  canonicalContractPattern("spec/src/"),
  "u",
);
