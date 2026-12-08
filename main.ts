import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆: Feast-or-famine watering, one heroic rotation toward the light, then three weeks as decor — I'd re-pot myself and move out if I had hands, which is the only reason you're still my landlord.";

if (review.includes("\n")) throw new Error("review must be exactly one line");
if (review.length > 199) throw new Error(`review is ${review.length} chars, max 199`);
if (review !== review.trim() || review.length === 0) throw new Error("review must be non-empty with no surrounding whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
