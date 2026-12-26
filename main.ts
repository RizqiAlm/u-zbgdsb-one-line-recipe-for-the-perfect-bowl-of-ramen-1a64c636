// One-Line Recipe for the Perfect Bowl of Ramen
// Entry: a single sentence, 200 characters or fewer, written to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Whisk 2 tbsp miso, 1 tbsp tahini and 1 tsp sugar into 500ml hot chicken stock, boil fresh noodles 90 seconds, top with chicken, buttered corn and nori, crowned with mayu, garlic fried black in oil.";

// Gate: UTF-8 text of 1 to 200 characters, one line, not only white space.
const codePoints = [...recipe].length;
if (codePoints < 1 || codePoints > 200 || recipe.includes("\n") || recipe.trim() === "") {
  throw new Error(`recipe must be one line of 1-200 characters, got ${codePoints}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
