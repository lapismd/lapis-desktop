import { defineConfig, tableRequirements } from "@lapismd/spec-validator";
import { canonicalContractPattern } from "./scripts/spec-contracts.mjs";

export default defineConfig(
  tableRequirements({
    name: "lapis-desktop",
    idPattern: "^LD-[A-Z]+-\\d{3}$",
    tableSection: "Requirements",
    ruleIds: {
      governance: "LD-GOV-001",
      summary: "LD-GOV-001",
      fileLimits: "LD-GOV-001",
      verification: "LD-GOV-001",
      book: "LD-GOV-001",
      bookIgnore: "LD-GOV-001",
      specFirst: "LD-GOV-002",
      internal: "LD-GOV-001",
      qmd: "LD-GOV-001",
    },
    validators: {
      governance: {
        acceptance: false,
        normative: true,
        references: true,
        changeMap: false,
      },
      summary: { fragments: true },
      fileLimits: { maxLines: 400, maxBytes: 32768 },
      book: true,
      qmd: {
        collection: "lapis-desktop-current",
        configPath: ".qmd/index.yml",
        defaultScope: "current",
        scopes: {
          current: {
            collection: "lapis-desktop-current",
            path: "spec/src/current",
          },
          backlog: {
            collection: "lapis-desktop-backlog",
            path: "spec/src/backlog",
          },
        },
      },
      verification: {
        files: ["^verification(?:/.*)?\\.md$"],
        mode: "table",
        idMode: "single",
        headers: {
          ids: ["ID"],
          status: ["Status"],
          evidence: ["Evidence"],
          required: [],
        },
        statuses: ["Implemented", "Planned", "Partial"],
        statusMatch: "exact",
        rowMultiplicity: "exactly-one",
        rejectOrphans: true,
        requireEvidence: true,
      },
      specFirst: {
        dependencyUpdates: true,
        mode: "mapped",
        canonicalPattern: canonicalContractPattern("spec/src/"),
        protected: [
          "^(?:\\.storybook/|catalog/(?!plugins/ai/|support/ai/)|(?:vite|vitest)\\.catalog\\.config\\.ts$)",
          "^(?:src/|src-tauri/|public/|docs/|tests/|scripts/|patches/|\\.github/|index\\.html$|.*\\.(?:json|toml|yaml|mjs|ts|js)$|AGENTS\\.md$|README\\.md$|LICENSE\\.md$|\\.gitignore$|\\.prettierignore$|\\.node-version$)",
        ],
        ignore: ["(^|/)(?:target|dist|node_modules|gen)/", "^spec/book/"],
        rules: [
          {
            pattern:
              "^tests/fixtures/desktop-(?:audit-(?:full|production)\\.json$|validator-intake\\.json\\.gz$)",
            chapters: [
              "spec/src/current/governance.md",
              "spec/src/current/local-dependencies.md",
            ],
          },
          {
            pattern:
              "^(?:\\.ci/|scripts/ci/|tests/governance/ci-selection|\\.github/workflows/ci\\.yml$)",
            chapters: ["spec/src/current/ci.md"],
          },
          {
            pattern:
              "^(?:\\.changeset/config\\.json$|scripts/release(?:/|-tools/)|tests/governance/release-|\\.github/workflows/(?:release-(?:desktop|auto|cli-tap)|version-desktop)\\.yml$|src-tauri/tauri\\.preview\\.conf\\.json$)",
            chapters: ["spec/src/current/distribution.md"],
          },
          {
            pattern:
              "^(?:src-tauri/src/(?:sync/|host/sync/)|src-tauri/tests/(?:sync_.*\\.rs$|fixtures/sync-custody\\.rs$)|src/lib/native/sync/|tests/desktop/sync-.*\\.test\\.mjs$)",
            chapters: ["spec/src/current/lapis-sync.md"],
          },
          {
            pattern:
              "^(?:src/lib/native/tasks/|src-tauri/src/(?:vault/tasks\\.rs$|host/vault/tasks\\.rs$)|src-tauri/tests/core_tasks_service\\.rs$|tests/(?:renderer/(?:native-tasks\\.test\\.mjs$|tasks-)|desktop/tasks-))",
            chapters: ["spec/src/current/tasks.md"],
          },
          {
            pattern:
              "^(?:src/lib/desktop/background-work\\.ts$|tests/(?:workers/|renderer/background-work\\.test\\.mjs$)|vitest\\.workers\\.config\\.ts$|catalog/(?:plugins|support)/background/)",
            chapters: ["spec/src/current/background.md"],
          },
          {
            pattern:
              "^(?:src-tauri/src/(?:repository/|host/repository/)|src-tauri/tests/repository_.*\\.rs$|src/lib/native/repository/|src/components/repository/|tests/(?:desktop|renderer)/repository-)",
            chapters: ["spec/src/current/repository.md"],
          },
          {
            pattern:
              "^(?:config/ai/|src/(?:lib/ai/|components/ai/|lib/native/ai/)|src-tauri/(?:src/(?:ai/|host/ai/)|tests/ai_.*\\.rs$)|tests/(?:ai/|renderer/ai-|fixtures/ai/|desktop/(?:ai-|acp-))|catalog/(?:plugins/ai/|support/ai/)|vitest\\.ai\\.config\\.mjs$)",
            chapters: ["spec/src/current/ai.md"],
          },
          {
            pattern:
              "^(?:\\.storybook/|catalog/|(?:vite|vitest)\\.catalog\\.config\\.ts$)",
            chapters: ["spec/src/current/plugins.md"],
          },
          {
            pattern:
              "^(?:src-tauri/tests/workspace_windows\\.rs$|src-tauri/src/(?:windows/|host/windows/|acceptance/popouts\\.rs$)|src/lib/(?:desktop/(?:popup-|workspace-popouts)|native/workspace-windows)|tests/renderer/(?:popout-|notes-dispose)|tests/desktop/(?:popout-|PopoutProof))",
            chapters: ["spec/src/current/windows.md"],
          },
          {
            pattern:
              "^(?:src-tauri/src/(?:oauth/|host/oauth\\.rs$)|src/lib/native/plugin-oauth\\.ts$|tests/native/plugin-oauth\\.test\\.ts$)",
            chapters: ["spec/src/current/plugin-oauth.md"],
          },
          {
            pattern:
              "^(?:src-tauri/src/(?:terminal/|host/terminal/)|src-tauri/tests/terminal_.*\\.rs$|src/components/terminal/|src/lib/terminal/(?:terminal-|NOTICE)|src/lib/native/native-terminal\\.ts$|tests/renderer/terminal-)",
            chapters: ["spec/src/current/terminal.md"],
          },
          {
            pattern:
              "^(?:src-tauri/src/(?:rex/|host/rex\\.rs$)|src/lib/terminal/rex-|tests/renderer/rex-)",
            chapters: ["spec/src/current/rex.md"],
          },
          {
            pattern:
              "^(?:src-tauri/src/(?:host/integration/|integration/|acceptance/integration\\.rs$)|src/lib/(?:desktop|native|notes)/.*integration|tests/(?:desktop|renderer)/integration-)",
            chapters: ["spec/src/current/integration.md"],
          },
          {
            pattern:
              "^(?:src/lib/notes/notes-plugins\\.ts|tests/(?:desktop/navigation-|renderer/notes-profile))",
            chapters: ["spec/src/current/navigation.md"],
          },
          {
            pattern:
              "^(?:src-tauri/src/(?:host/vault/|acceptance/actions\\.rs$|watch/|vault/(?:(?:action_targets|mutations|creates|staged|writes|resources)\\.rs|system_actions/))|src-tauri/tests/(?:system_action_targets|macos_system_actions|vault_(?:mutations|watch|creates)|watch_registry)\\.rs|src/lib/native/(?:native-bridge|file-watch|vault-client|vault-path)\\.ts|src/lib/notes/(?:notes-leave|notes-startup|notes-dispose)\\.ts|src/components/views/NotesWorkspace\\.svelte|tests/renderer/notes-leave\\.test\\.mjs|tests/desktop/system-file-actions\\.test\\.mjs|tests/renderer/native-system-actions\\.test\\.mjs|tests/(?:desktop/file-|renderer/native-file-))",
            chapters: ["spec/src/current/files.md"],
          },
          {
            pattern:
              "^(?:src/|src-tauri/|public/|tests/desktop/|tests/renderer/|index\\.html$|vite\\.config\\.ts$|svelte\\.config\\.js$)",
            chapters: ["spec/src/current/desktop.md"],
          },
          {
            pattern: "^spec/(?:evidence/|migration-inventory\\.json$)",
            chapters: ["spec/src/current/migration.md"],
          },
          {
            pattern:
              "^(?:config/dependency-audit\\.json$|scripts/|patches/|docs/|spec/book\\.toml$|tests/governance/|\\.github/|AGENTS\\.md$|README\\.md$|LICENSE\\.md$|[^/]+\\.(?:json|toml|yaml|mjs)$|\\.gitignore$|\\.prettierignore$|\\.node-version$)",
            chapters: ["spec/src/current/governance.md"],
          },
        ],
      },
    },
    plugins: ["scripts/spec-plugin.mjs"],
    documentRoles: [
      {
        pattern: canonicalContractPattern(),
        role: "contract",
      },
      { pattern: "^verification(?:/.*)?\\.md$", role: "verification" },
      { pattern: "^history/(?!index)", role: "history" },
      { pattern: "^navigation/", role: "navigation" },
      { pattern: "(?:index|SUMMARY)\\.md$", role: "navigation" },
    ],
    check: {
      build: true,
      first: true,
      lanes: [
        {
          name: "canonical-dependency-intake",
          command: "node",
          args: ["scripts/dependency-automation/check-canonical-intake.mjs"],
        },
        {
          name: "rust-format",
          command: "cargo",
          args: [
            "fmt",
            "--manifest-path",
            "src-tauri/Cargo.toml",
            "--",
            "--check",
          ],
        },
      ],
    },
  }),
);
