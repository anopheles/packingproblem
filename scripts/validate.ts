// Re-checks every packing in the dataset: right count, no overlaps, inside the box.
import { readFileSync } from "node:fs";
import { validate } from "../src/geometry.ts";
import { creditInGerman, joinBroken } from "../src/credits.ts";
import type { Dataset } from "../src/types.ts";

const data: Dataset = JSON.parse(readFileSync("src/data/packings.json", "utf8"));
let bad = 0;
for (const e of data.entries)
  for (const v of e.variants) {
    const issues = validate({ n: e.n, s: v.s, proven: false, credit: "", squares: v.squares });
    if (issues.length) {
      bad++;
      console.error(`n=${e.n} ${v.file ?? "grid"}: ${issues.map((i) => i.detail).join("; ")}`);
    }
  }
console.log(`${data.entries.length} packings checked, ${bad} with problems`);

// Not an error: the site shows these in English until src/credits.ts covers them.
const untranslated = new Set(data.entries.flatMap((e) => joinBroken(e.credit)).filter((c) => creditInGerman(c) === null));
console.log(`${untranslated.size} catalog credits without a German translation`);
for (const c of untranslated) console.log(`  ${c}`);
process.exit(bad ? 1 : 0);
