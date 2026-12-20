import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised take: one sentence, one real upgrade — egg whisked in for
// silk, peanut butter for body, chili crisp for heat, scallions for
// freshness — turning a sad packet into a restaurant bowl.
const MAX_CHARS = 180;

const ingredients: readonly string[] = [
  "an egg",
  "peanut butter",
  "chili crisp",
  "and scallions",
];

function oneSentence(items: readonly string[]): string {
  const text =
    `Whisk ${items.join(", ")} into the hot noodles, ` +
    "and that sad packet becomes a silky, spicy restaurant bowl.";
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1) throw new Error("must be exactly one sentence");
  if (text.length > MAX_CHARS) {
    throw new Error(`line too long: ${text.length} > ${MAX_CHARS}`);
  }
  return text;
}

function emit(text: string): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n");
  console.log(text);
}

emit(oneSentence(ingredients));
