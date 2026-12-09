import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 180;

const entry =
  "$111.83 — SOL's 24h low: BTC still heavy near $46K into year-end selling, SOL's 1.7x beta flushes leveraged longs before any real bid returns.";

if (entry.length < 1 || entry.length > MAX_CHARS) {
  throw new Error(`entry length ${entry.length} outside 1-${MAX_CHARS}`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");

const readBack = readFileSync(out, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: output is not byte-identical");
}
