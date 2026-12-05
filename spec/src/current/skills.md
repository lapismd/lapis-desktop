# Plugin-contributed agent skills

Skills are installed explicitly into the active vault's `.agents/skills` root.
Desktop uses the shared native service and public plugin package resources. The
[source evidence](../history/E-SKILL-001.md) and
[verification](../verification/skills.md) retain separate acceptance boundaries.

## Requirements

| ID           | Requirement                                                                                                                                                                                                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-SKILL-001 | Desktop MUST expose explicit plugin-skill install and update commands through the owning native service. Main-window admission MUST retain vault identity. Packaged resources MUST come from public plugin exports; local edits, unmanaged directories and interrupted receipts MUST be preserved. |

Released Core intake uses Server v2.4.0 source
`83fca8ddd25b7b7913723e231779862f94f7dbcb`;
[E-SKILL-003](../history/E-SKILL-003.md) records current-main integration and
keeps source, package, native and distribution acceptance separate.

The ordinary Tauri bundle declares `bundled-skills.json` alongside its CLI
resources. Startup reads this immutable resource through the owning native
service; main-window admission supplies the active vault and renderer input
cannot select resource paths or bytes. [E-SKILL-004](../history/E-SKILL-004.md)
retains the full-run spec-first repair and current-main navigation integration.

Desktop's approved loopback content listener MUST use the same packaged skill
sources and vault service as the main window. Discovery and installation through
the CLI and MCP require the corresponding scoped content credential.
