import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Cat Hotel Review: One Line, No Mercy.
// A cat rates its human the way a guest rates a hotel: the bed is a warm
// laptop, room service runs at 6 a.m., and the staff's manners are the joke.
const review =
  "Five stars for the warm laptop bed and 6 a.m. room service; " +
  "one star because the staff apologizes to the furniture, never to me.";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

// The gate counts characters, not UTF-16 code units: count code points,
// and refuse a line with leading/trailing whitespace the gate would count.
const chars = [...review];
if (review !== review.trim() || chars.length < 1 || chars.length > 159) {
  throw new Error(`review is ${chars.length} characters, gate wants 1-159`);
}
writeFileSync(join(outDir, "entry.txt"), review, { encoding: "utf8" });
console.log(`wrote ${chars.length} characters to ${join(outDir, "entry.txt")}`);
