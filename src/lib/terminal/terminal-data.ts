/** The former external plugin's data, adopted when no current data exists. */
export const LEGACY_TERMINAL_DATA = ".lapis/plugins/terminal/data.json";
/** Settings the retired standalone `rex` plugin saved under its own id. */
export const RETIRED_REX_DATA = ".lapis/rex.json";
/** The settings the retired Rex plugin saved; Terminal now owns them. */
const REX_KEYS = ["rexPlacement", "rexFollowActiveWindow", "rexClaimMode"];

type DataAdapter = {
  exists(path: string): Promise<boolean>;
  read(path: string): Promise<string>;
};
type TerminalData = Record<string, unknown>;

const record = (value: unknown): TerminalData | null =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as TerminalData)
    : null;

async function readJson(adapter: DataAdapter, path: string) {
  if (!(await adapter.exists(path))) return null;
  try {
    return record(JSON.parse(await adapter.read(path)));
  } catch {
    return null;
  }
}

/**
 * The data the shared plugin should load, or `null` when nothing changes.
 * The legacy file seeds missing data; the retired Rex plugin's settings
 * join without overwriting. Both old files stay in place.
 */
export async function migrateTerminalData(
  adapter: DataAdapter,
  current: unknown,
): Promise<TerminalData | null> {
  let data = record(current);
  let changed = false;
  if (current == null) {
    const legacy = await readJson(adapter, LEGACY_TERMINAL_DATA);
    if (legacy) [data, changed] = [{ ...legacy }, true];
  }
  const rex = await readJson(adapter, RETIRED_REX_DATA);
  for (const key of REX_KEYS) {
    if (!rex || !(key in rex) || (data && key in data)) continue;
    data = { ...data, [key]: rex[key] };
    changed = true;
  }
  return changed ? data : null;
}
