// ETH tomorrow: sharpest price call — bounce to $1,420, invalid below $1,276.
// Gate: /output/entry.txt must be UTF-8, 1-600 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH bounces to $1,420 tomorrow. The $600M liquidation cascade has already flushed leveraged longs, so forced selling is spent while the $1,276–$1,284 support cluster and the $1,312 pivot held through the selloff, leaving shorts crowded into a thin book. With the Fed decision imminent, any pause in hawkish tone reprices rate-cut odds and pulls sidelined spot bids back in. Target $1,420, the near-term resistance top. Wrong if ETH closes below $1,276: that breaks the support cluster and the pivot, and opens $1,245.";

if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`ENTRY length ${ENTRY.length} is outside the 1-600 character gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
