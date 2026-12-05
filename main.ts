// Planet Earth v2.0 Patch Notes — make.fun entry (program/v1).
// Writes one single-line patch note to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v2.0: Earth now spins at 1,670 km/h to save time. Known issue: all time saved is spent in meetings.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate self-check: the sealed scorer requires 1-180 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} fails the 1-180 char gate`);
}
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
