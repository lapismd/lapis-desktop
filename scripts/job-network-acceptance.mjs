import { nativeLaneGate } from "./macos-native-lanes.mjs";
const gate = nativeLaneGate();
if (!gate.ok) throw Error(gate.reason);
if (process.argv.length !== 2)
  throw Error("Native job network acceptance takes no arguments");
await import("../tests/desktop/background-network.test.mjs");
