import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "$111.83 — SOL's 24h low: BTC still heavy near $46K into year-end selling, SOL's 1.7x beta flushes leveraged longs before any real bid returns.";

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside 1-180`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
