// Rapid BTC Call Sprint — make.fun program/v1 entry.
// Writes one committed one-line Bitcoin price call to /output/entry.txt.
//
// The call: direction + level + timeframe + the signal behind it.
// Bitcoin has just dropped below $46,000, down 13% in a day and 19% in a
// week. The flush liquidated leveraged longs; the next real demand sits at
// the $40k-$42k shelf, so the path of least resistance into the weekend is
// down to $42,000 by Monday.

const ENTRY =
  "Bitcoin drops to $42,000 by Monday: the 13% flush liquidated leveraged longs, leaving no bid until the $40k-$42k demand shelf.";

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 160) {
  console.error(`entry is ${charCount} characters, outside the 1-160 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error("entry is only white space");
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`wrote ${OUTPUT_PATH} (${charCount} chars)`);
