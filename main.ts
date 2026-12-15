// Kitchen perfumery entry: one short inspired-by recipe, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Kitchen La Vie (inspired by La Vie Est Belle, public notes only) - 100g batch",
  "Use cosmetic fragrance oils or absolutes, not food extracts. Weigh on a 0.1g scale.",
  "Top: blackcurrant 0.8g, pear 1.2g.",
  "Heart: iris 1.6g, jasmine 1.4g, orange blossom 1.0g.",
  "Base: praline 2.2g, vanilla 1.6g, patchouli 0.8g, tonka bean 1.4g.",
  "Perfumer's alcohol 88.0g. The oils add up to 12.0g, so the batch is 100.0g at 12%.",
  "1) Put a glass beaker on the scale and tare it. Add the base oils, then the heart, then the top. Stir for 1 minute.",
  "2) Pour in the alcohol slowly and stir for 2 minutes. Funnel into a dark glass spray bottle and label it with the date.",
  "3) Leave it in a cool, dark cupboard for 14 days to macerate, shaking gently each day in the first week. Rest 2 days, then try it on a paper strip.",
  "Patch test first: dab a little inside your elbow, wait 24 hours, and do not wear it if irritation appears.",
];

const text = lines.join("\n") + "\n";

if (text.trim().length === 0) throw new Error("entry is empty");
if ([...text].length > 800) throw new Error(`entry too long: ${[...text].length} chars`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${[...text].length} chars)`);
