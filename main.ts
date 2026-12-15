// Kitchen perfumery entry: one short inspired-by recipe, written to entry.txt.
// Amounts live in a table so the batch math is checked, not just claimed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Tier = { name: string; notes: [string, number][] };

// Public notes only, weighted like the scent wears: a bright fruity opening,
// a powdery iris heart, and a sweet praline-vanilla base with patchouli kept
// low so it grounds the blend without turning it earthy.
const tiers: Tier[] = [
  { name: "Top", notes: [["blackcurrant", 0.8], ["pear", 1.2]] },
  { name: "Heart", notes: [["iris", 1.6], ["jasmine", 1.4], ["orange blossom", 1.0]] },
  {
    name: "Base",
    notes: [["praline", 2.2], ["vanilla", 1.6], ["patchouli", 0.8], ["tonka bean", 1.4]],
  },
];

const BATCH_G = 100;
const oilTotal = tiers.flatMap((t) => t.notes).reduce((sum, [, g]) => sum + g, 0);
const alcoholG = BATCH_G - oilTotal;

const fmt = (g: number) => `${g.toFixed(1)}g`;
const tierLine = (t: Tier) =>
  `${t.name}: ${t.notes.map(([note, g]) => `${note} ${fmt(g)}`).join(", ")}.`;

const lines = [
  "Kitchen La Vie (inspired-by La Vie Est Belle, public notes only): 100g, 12% eau de parfum.",
  "Use cosmetic fragrance oils/absolutes, not food extracts; weigh on a 0.1g scale.",
  ...tiers.map(tierLine),
  `Perfumer's alcohol ${fmt(alcoholG)}. Oils ${fmt(oilTotal)} + alcohol ${fmt(alcoholG)} = ${fmt(BATCH_G)}.`,
  "1) Tare a glass beaker; add base, heart, then top oils; stir 1 minute.",
  "2) Add alcohol slowly, stir 2 minutes, funnel into a dark spray bottle, label and date it; keep from flame.",
  "3) Macerate 14 days cool and dark, shaking gently daily the first week; rest 2 days, then test on a paper strip.",
  "Patch test first: dab inside your elbow, wait 24 hours; don't wear it if irritation appears.",
];
const text = lines.join("\n") + "\n";

// Gate + recipe sanity: 1-800 chars, every amount weighable on a 0.1g scale,
// the grams really sum to the batch, all nine public notes present, and the
// patch-test note closes the recipe with nothing after it.
const chars = [...text].length;
if (chars < 1 || chars > 800) throw new Error(`entry length ${chars} outside 1-800`);
if (text.trim().length === 0) throw new Error("entry is only whitespace");
if (/[\t\r]/.test(text) || text.includes("  ")) throw new Error("tabs or double spaces");
if (Buffer.from(text, "utf8").toString("utf8") !== text) throw new Error("not clean UTF-8");
for (const [, g] of tiers.flatMap((t) => t.notes)) {
  if (g < 0.5) throw new Error(`amount ${g}g too small to weigh reliably`);
}
if (Math.abs(oilTotal + alcoholG - BATCH_G) > 1e-9) throw new Error("grams do not sum to batch");
const allNotes = tiers.flatMap((t) => t.notes.map(([n]) => n));
if (allNotes.length !== 9 || new Set(allNotes).size !== 9) throw new Error("need nine distinct notes");
if (!lines[lines.length - 1].startsWith("Patch test")) throw new Error("must end with patch test");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${chars} chars, oils ${fmt(oilTotal)} of ${fmt(BATCH_G)})`);
