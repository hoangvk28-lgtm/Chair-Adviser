// Coordinator gate, zero AI tokens. A measurement attributed to a specific chair
// must appear in that chair's own fetched data.
//
// Why: batch 2's writers invented plausible figures during padding rounds and
// hedged them with "About", and several landed in `specList`, in `specs` chips
// and even inside product names, where a reader reads them as hard specs. One
// guide also quoted a seat HEIGHT range as though it were a seat depth.
// selfcheck counts words and bans phrases; it cannot tell a real number from an
// invented one.
//
// Two severities, because they need different handling:
//   HARD  the figure sits in a product field (name, specs, specList, pros,
//         cons, bestFor). It is presented as that chair's specification, so an
//         absent figure is fabricated. No judgement needed: fix it.
//   JUDGE the figure sits in editorial prose. Some of these are legitimate
//         category conventions (a 17 to 21 inch seat height range, a 10 to 12
//         inch table clearance) or reader bands ("Under 250 lb" in a "Your
//         weight" column), which describe the reader, not a chair. A writer
//         must look at each one.
//
// It still cannot catch a real number wearing the wrong label. That needs eyes.
//
// Usage: node scripts/clone/numeric-provenance.mjs <listfile>|--all [--hard]
import { readFileSync, existsSync, readdirSync } from "fs";

const args = process.argv.slice(2);
const hardOnly = args.includes("--hard");
const arg = args.find((a) => !a.startsWith("--"));
const slugs = (!arg || arg === "--all")
  ? readdirSync("data/guides").filter((f) => f.endsWith(".ts")).map((f) => f.replace(/\.ts$/, ""))
  : readFileSync(arg, "utf-8").split(/\s+/).filter(Boolean);

const UNIT = String.raw`(?:inch|inches|in\b|lb|lbs|pound|pounds|degree|degrees|cm)`;
const NUM = String.raw`(?:\d+(?:\.\d+)?|\.\d+)`;
const RE = new RegExp(`(${NUM})(?:\\s*(?:-|to|–)\\s*${NUM})?\\s*${UNIT}`, "gi");
// Small integers are stop counts, layers and adjustment axes, never measurements.
const ALLOW = new Set(["1","2","3","4","5","6","7","8","9","10","11","12","2025","2026"]);

let hard = 0, judge = 0, checked = 0;
for (const slug of slugs) {
  const g = `data/guides/${slug}.ts`;
  if (!existsSync(g)) continue;
  // Provenance is the whole fetched payload, not just the compacted view.
  let pool = "";
  for (const f of [`scripts/clone/work/${slug}.input.json`, `scripts/clone/work/${slug}.compact.json`]) {
    if (existsSync(f)) pool += readFileSync(f, "utf-8");
  }
  if (!pool) continue;
  checked++;
  const src = readFileSync(g, "utf-8").replace(/https?:\/\/\S+/g, "").replace(/\/images\/\S+/g, "");
  const prod = src.match(/export const products[\s\S]*?\n\];/)?.[0] || "";
  const prose = src.replace(/export const products[\s\S]*?\n\];/, "");

  // Numeric, not textual. "About 28.9 pounds" against a published 28.88 pounds
  // is honest rounding, and a substring gate calls it fabricated: that false
  // positive nearly sent two writers to rewrite 20 sound guides.
  const poolNums = [...new Set([...pool.matchAll(/(?:\d+(?:\.\d+)?|\.\d+)/g)].map((m) => Number(m[0])))];
  const supported = (n) => {
    const v = Number(n);
    return poolNums.some((p) =>
      p === v ||
      Math.abs(p - v) <= 0.051 ||            // one decimal place of rounding
      Math.round(p) === v ||                  // rounded to a whole number
      Math.round(p * 10) / 10 === v);         // rounded to one decimal
  };

  const find = (text) => {
    const out = new Map();
    for (const m of text.matchAll(RE)) {
      const n = m[1];
      if (ALLOW.has(n) || supported(n)) continue;
      const at = m.index;
      if (!out.has(m[0].trim())) out.set(m[0].trim(), text.slice(Math.max(0, at - 70), at + 40).replace(/\s+/g, " "));
    }
    return out;
  };
  // HARD is only the three fields where a figure can mean nothing but this
  // chair's specification. Everything else in the product block is JUDGE, for
  // the same reason asin-provenance.mjs narrowed: a `description`, `cons` or
  // `bestFor` legitimately carries derived arithmetic ("18.25 inches leaves
  // 10.75 under a 29 inch table"), a category convention (a 29 to 30 inch
  // table, a 36 inch counter) and reader thresholds. Subtracting a published
  // seat height from a standard table height is honest work, not invention.
  const specFields = [...prod.matchAll(/name:\s*"([^"]*)"/g)].map((m) => m[1])
    .concat([...prod.matchAll(/specs:\s*\[([^\]]*)\]/gs)].map((m) => m[1]))
    .concat([...prod.matchAll(/specList:\s*\[([\s\S]*?)\]/g)].map((m) => m[1]))
    .join(" ");
  const h = find(specFields), j = find(prose + prod.replace(specFields, ""));
  if (h.size) {
    hard++;
    console.log(`\nHARD  ${slug}`);
    for (const [fig, ctx] of h) console.log(`   ${fig}   ...${ctx}...`);
  }
  if (j.size && !hardOnly) {
    judge++;
    console.log(`\nJUDGE ${slug}`);
    for (const [fig, ctx] of j) console.log(`   ${fig}   ...${ctx}...`);
  }
}
console.log(`\nchecked ${checked} guides: ${hard} with a fabricated PRODUCT figure, ${judge} with an unsourced prose figure.`);
