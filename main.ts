import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one real upgrade: egg for silk, peanut butter for body,
// chili crisp for heat, scallions for freshness — a restaurant bowl
// from pantry staples, no extra pot, no extra trip.
const line =
  "Crack an egg into the boiling noodles, swirl in a spoon of peanut butter and chili crisp, and top with scallions — suddenly it's a spicy, silky restaurant bowl.";
if (line.length > 180) throw new Error(`line too long: ${line.length}`);

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
