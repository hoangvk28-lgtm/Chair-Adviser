// Wave 12 topic plan. The original 514-topic pool from plan-500.mjs is spent, so
// this is a fresh keyword round, hand-curated per cluster for the same reason
// plan-500.mjs gives: a cross-product invents searches nobody makes.
// Usage: node scripts/clone/plan-w12.mjs [--write]
import { readFileSync, writeFileSync, existsSync, readdirSync } from "fs";

const T = [];
const add = (category, cluster, rows) => {
  for (const [slug, kw, ...q] of rows) T.push({ slug, category, cluster, mainKeyword: kw, queries: [kw, ...q], status: "unassigned" });
};

// ── STOOLS: heights, sets, materials ──────────────────────────────────────
add("dining-kitchen", "stools-sizing", [
  ["best-26-inch-counter-stools", "26 inch counter stools", "26 inch bar stools set"],
  ["best-30-inch-bar-stools", "30 inch bar stools", "30 inch swivel bar stool"],
  ["best-34-inch-bar-stools", "34 inch bar stools", "extra tall bar stools 34"],
  ["best-36-inch-bar-stools", "36 inch bar stools", "spectator height bar stool"],
  ["best-bar-stools-set-of-2", "bar stools set of 2", "2 piece bar stool set"],
  ["best-bar-stools-set-of-4", "bar stools set of 4", "4 piece counter stool set"],
  ["best-counter-stools-set-of-2", "counter stools set of 2", "counter height stools 2 pack"],
  ["best-bar-stools-under-50", "bar stools under 50", "cheap bar stool single"],
  ["best-bar-stools-with-arms", "bar stools with arms", "bar stool with armrests swivel"],
  ["best-counter-stools-with-backs", "counter stools with backs", "counter height stool back support"],
  ["best-bar-stools-for-kitchen-island", "bar stools for kitchen island", "kitchen island counter stool"],
  ["best-bar-stools-for-seniors", "bar stools for seniors", "easy to get out of bar stool"],
  ["best-narrow-bar-stools", "narrow bar stools", "slim bar stool small kitchen"],
  ["best-black-bar-stools", "black bar stools", "matte black bar stool set"],
  ["best-white-bar-stools", "white bar stools", "white counter stool modern"],
  ["best-velvet-bar-stools", "velvet bar stools", "velvet counter stool gold legs"],
]);

// ── DINING: styles, colors, sets ───────────────────────────────────────────
add("dining-kitchen", "dining-style", [
  ["best-swivel-dining-chairs", "swivel dining chairs", "swivel dining chair set"],
  ["best-dining-chairs-set-of-8", "dining chairs set of 8", "8 piece dining chair set"],
  ["best-cane-dining-chairs", "cane dining chairs", "rattan cane back dining chair"],
  ["best-navy-dining-chairs", "navy dining chairs", "navy blue upholstered dining chair"],
  ["best-brown-dining-chairs", "brown dining chairs", "brown leather dining chair set"],
  ["best-gold-dining-chairs", "gold dining chairs", "gold leg dining chair set"],
  ["best-rustic-dining-chairs", "rustic dining chairs", "reclaimed wood dining chair"],
  ["best-coastal-dining-chairs", "coastal dining chairs", "woven seagrass dining chair"],
  ["best-dining-chairs-for-apartments", "dining chairs for apartments", "apartment dining chair compact"],
  ["best-dining-chairs-with-cushioned-seats", "dining chairs with cushioned seats", "padded seat dining chair"],
  ["best-easy-to-clean-dining-chairs", "easy to clean dining chairs", "wipeable dining chair family"],
  ["best-dining-chairs-for-toddlers", "dining chairs for toddlers", "toddler dining chair booster"],
  ["best-banquet-chairs", "banquet chairs", "stackable banquet chair padded"],
  ["best-folding-chairs-for-events", "folding chairs for events", "padded folding chair set"],
  ["best-church-chairs", "church chairs", "stackable church sanctuary chair"],
  ["best-classroom-chairs", "classroom chairs", "stackable student classroom chair"],
]);

// ── ACCENT AND LOUNGE SEATING ──────────────────────────────────────────────
add("recliners-lounge", "accent-seating", [
  ["best-accent-chairs-set-of-2", "accent chairs set of 2", "pair of accent chairs living room"],
  ["best-accent-chair-with-ottoman", "accent chair with ottoman", "accent chair and ottoman set"],
  ["best-gray-accent-chair", "gray accent chair", "grey upholstered accent chair"],
  ["best-blue-accent-chair", "blue accent chair", "navy accent chair living room"],
  ["best-green-accent-chair", "green accent chair", "emerald velvet accent chair"],
  ["best-white-accent-chair", "white accent chair", "cream accent chair modern"],
  ["best-small-accent-chair", "small accent chair", "small space accent chair narrow"],
  ["best-oversized-accent-chair", "oversized accent chair", "extra wide accent chair"],
  ["best-cane-accent-chair", "cane accent chair", "rattan accent chair boho"],
  ["best-mid-century-accent-chair", "mid century accent chair", "mid century modern lounge chair"],
  ["best-accent-chair-for-bedroom", "accent chair for bedroom", "bedroom corner chair small"],
  ["best-accent-chairs-for-elderly", "accent chairs for elderly", "high seat accent chair firm"],
  ["best-bean-bag-chair-for-adults", "bean bag chair for adults", "large bean bag chair adult"],
  ["best-giant-bean-bag-chair", "giant bean bag chair", "7 ft bean bag lounger"],
  ["best-floor-chair-with-back", "floor chair with back", "adjustable floor chair back support"],
  ["best-futon-chair", "futon chair", "convertible futon chair sleeper"],
]);

// ── RECLINERS, THE SECOND PASS ─────────────────────────────────────────────
add("recliners-lounge", "recliner-extra", [
  ["best-reclining-loveseat", "reclining loveseat", "double recliner loveseat"],
  ["best-recliners-set-of-2", "recliners set of 2", "matching recliner pair living room"],
  ["best-glider-recliner", "glider recliner", "gliding recliner chair nursery"],
  ["best-swivel-glider-recliner", "swivel glider recliner", "swivel gliding recliner chair"],
  ["best-small-lift-recliner", "small lift recliner", "petite lift chair recliner"],
  ["best-recliner-for-knee-replacement", "recliner for knee replacement", "recliner after knee surgery leg"],
  ["best-recliner-for-shoulder-surgery", "recliner for shoulder surgery", "recliner sleeping after shoulder"],
  ["best-recliner-for-swollen-legs", "recliner for swollen legs", "leg elevation recliner edema"],
  ["best-recliner-for-copd", "recliner for copd", "upright recliner breathing support"],
  ["best-recliner-for-dementia-patients", "recliner for dementia patients", "safe recliner elderly simple controls"],
  ["best-recliner-with-power-headrest", "recliner with power headrest", "power recliner adjustable headrest"],
  ["best-recliner-with-usb-and-cup-holder", "recliner with usb and cup holder", "recliner console cup holder usb"],
  ["best-fabric-rocker-recliner", "fabric rocker recliner", "upholstered rocking recliner"],
  ["best-recliner-for-narrow-doorways", "recliner for narrow doorways", "recliner that fits through 30 inch door"],
  ["best-two-tone-recliner", "two tone recliner", "contrast stitch recliner chair"],
  ["best-recliner-for-tall-men", "recliner for tall men", "extra tall back recliner 6 foot 4"],
]);

// ── OUTDOOR, PORTABLE ──────────────────────────────────────────────────────
add("outdoor-patio", "outdoor-portable", [
  ["best-camping-chair-with-footrest", "camping chair with footrest", "reclining camp chair footrest"],
  ["best-camping-chair-with-canopy", "camping chair with canopy", "camp chair with shade canopy"],
  ["best-rocking-camping-chair", "rocking camping chair", "camp rocker chair outdoor"],
  ["best-heavy-duty-camping-chair", "heavy duty camping chair", "camping chair 500 lb capacity"],
  ["best-double-camping-chair", "double camping chair", "two person camp loveseat chair"],
  ["best-low-profile-camping-chair", "low profile camping chair", "low seat camping chair concert"],
  ["best-backpack-beach-chair", "backpack beach chair", "beach chair with backpack straps"],
  ["best-high-seat-beach-chair", "high seat beach chair", "beach chair high seat easy stand"],
  ["best-beach-chair-for-seniors", "beach chair for seniors", "easy up beach chair elderly"],
  ["best-oversized-beach-chair", "oversized beach chair", "extra wide beach chair heavy duty"],
  ["best-stadium-seats-with-backs", "stadium seats with backs", "bleacher seat with back support"],
  ["best-folding-stool", "folding stool", "portable folding stool compact"],
  ["best-fishing-chair", "fishing chair", "fishing chair with rod holder"],
  ["best-tailgate-chairs", "tailgate chairs", "tailgating chair cooler"],
  ["best-kids-camping-chair", "kids camping chair", "toddler camp chair outdoor"],
  ["best-folding-wagon-seat", "folding wagon with seats", "wagon bench seat outdoor"],
]);

// ── PATIO, SETS AND MATERIALS ──────────────────────────────────────────────
add("outdoor-patio", "patio-sets", [
  ["best-patio-chairs-set-of-4", "patio chairs set of 4", "4 piece outdoor chair set"],
  ["best-patio-chairs-set-of-2", "patio chairs set of 2", "2 pack patio chair"],
  ["best-outdoor-dining-chairs-set-of-4", "outdoor dining chairs set of 4", "patio dining chair 4 pack"],
  ["best-aluminum-patio-chairs", "aluminum patio chairs", "cast aluminum patio chair set"],
  ["best-steel-patio-chairs", "steel patio chairs", "powder coated steel outdoor chair"],
  ["best-acacia-wood-patio-chairs", "acacia wood patio chairs", "acacia outdoor chair set"],
  ["best-outdoor-club-chairs", "outdoor club chairs", "deep seating patio club chair"],
  ["best-outdoor-swivel-bar-stools", "outdoor swivel bar stools", "patio swivel bar stool set"],
  ["best-patio-chairs-for-shade", "patio chairs for shade", "patio chair with canopy shade"],
  ["best-outdoor-chairs-for-decks", "outdoor chairs for decks", "deck chair set small"],
  ["best-balcony-bistro-set", "balcony bistro set", "2 chair balcony table set"],
  ["best-outdoor-dining-chairs-for-heavy-people", "outdoor dining chairs for heavy people", "heavy duty patio dining chair"],
  ["best-stackable-outdoor-dining-chairs", "stackable outdoor dining chairs", "stacking patio dining chair set"],
  ["best-patio-chairs-that-dont-rust", "rust proof patio chairs", "rust resistant outdoor chair"],
  ["best-patio-chairs-for-concrete-patio", "patio chairs for concrete patio", "outdoor chair concrete floor feet"],
  ["best-outdoor-rocking-chairs-set-of-2", "outdoor rocking chairs set of 2", "porch rocker set of 2"],
]);

// ── OFFICE, THE NICHES LEFT ────────────────────────────────────────────────
add("office-chairs", "office-niche", [
  ["best-office-chair-for-wide-shoulders", "office chair for wide shoulders", "broad shoulder office chair back width"],
  ["best-office-chair-for-nurses", "office chair for nurses", "clinic chair easy clean wipeable"],
  ["best-office-chair-for-dentists", "dental operator stool", "dentist chair stool back support"],
  ["best-office-chair-for-architects", "office chair for architects", "drafting chair architect desk"],
  ["best-office-chair-for-editors", "office chair for video editors", "editing chair long sessions desk"],
  ["best-office-chair-for-receptionists", "office chair for receptionists", "front desk task chair swivel"],
  ["best-office-chair-for-adhd", "office chair for adhd", "fidget friendly active office chair"],
  ["best-wobble-stool", "wobble stool", "wobble stool active sitting desk"],
  ["best-leaning-stool", "leaning stool", "perch stool standing desk lean"],
  ["best-sit-stand-stool", "sit stand stool", "height adjustable standing desk stool"],
  ["best-rolling-shop-stool", "rolling shop stool", "garage stool with wheels seat"],
  ["best-salon-stool", "salon stool", "hydraulic salon stool with back"],
  ["best-lab-stool", "lab stool", "laboratory stool adjustable height"],
  ["best-vanity-stool", "vanity stool", "makeup vanity stool chair"],
  ["best-red-office-chair", "red office chair", "red mesh desk chair"],
  ["best-blue-office-chair", "blue office chair", "navy blue task chair"],
]);

// ── GAMING, THE SECOND PASS ────────────────────────────────────────────────
add("gaming-chairs", "gaming-extra", [
  ["best-gaming-chair-under-600", "gaming chair under 600", "premium gaming chair 600"],
  ["best-gaming-chair-with-cup-holder", "gaming chair with cup holder", "gaming chair cup holder armrest"],
  ["best-gaming-chair-for-sciatica", "gaming chair for sciatica", "gaming chair sciatica seat cushion"],
  ["best-gaming-chair-for-neck-pain", "gaming chair for neck pain", "gaming chair neck support headrest"],
  ["best-gaming-chair-for-posture", "gaming chair for posture", "posture gaming chair lumbar"],
  ["best-gaming-chair-for-apartments", "quiet compact gaming chair", "small apartment gaming chair"],
  ["best-gaming-chair-for-wide-hips", "gaming chair for wide hips", "wide seat gaming chair hips"],
  ["best-gaming-chair-for-sweaty-backs", "breathable gaming chair", "gaming chair hot room ventilated"],
  ["best-ergonomic-gaming-chair-under-300", "ergonomic gaming chair under 300", "ergonomic gaming chair budget"],
  ["best-mesh-gaming-chair-under-150", "mesh gaming chair under 150", "cheap mesh gaming chair"],
  ["best-red-gaming-chair", "red gaming chair", "red and black gaming chair"],
  ["best-blue-gaming-chair", "blue gaming chair", "blue gaming chair racing"],
  ["best-green-gaming-chair", "green gaming chair", "green gaming chair racing style"],
  ["best-purple-gaming-chair", "purple gaming chair", "purple gaming chair rgb"],
  ["best-black-gaming-chair", "black gaming chair", "all black gaming chair"],
  ["best-gaming-chair-for-two-monitors", "gaming chair for dual monitors", "gaming chair high back dual monitor"],
]);

// ── CUSHIONS AND SUPPORT ───────────────────────────────────────────────────
add("seating-accessories", "cushions-support", [
  ["best-donut-cushion", "donut cushion", "donut pillow tailbone relief"],
  ["best-memory-foam-seat-cushion", "memory foam seat cushion", "memory foam chair pad office"],
  ["best-seat-cushion-for-truck-drivers", "seat cushion for truck drivers", "truck driver seat cushion long haul"],
  ["best-lumbar-support-for-car-seat", "lumbar support for car seat", "car lumbar cushion back support"],
  ["best-seat-cushion-for-wheelchair", "wheelchair seat cushion", "wheelchair cushion pressure relief"],
  ["best-chair-pads-for-kitchen-chairs", "chair pads for kitchen chairs", "kitchen chair cushion set of 4"],
  ["best-rocking-chair-pads", "rocking chair pads", "rocking chair cushion set seat back"],
  ["best-bench-cushion", "bench cushion indoor", "dining bench cushion long"],
  ["best-stool-cushion", "stool cushion round", "round stool seat cushion pad"],
  ["best-headrest-for-office-chair", "headrest for office chair", "universal office chair headrest"],
  ["best-rollerblade-caster-wheels", "rollerblade caster wheels", "office chair wheels hardwood rubber"],
  ["best-office-chair-armrest-extender", "armrest extender office chair", "chair arm extension pad"],
  ["best-footrest-for-tall-people", "under desk footrest for tall", "tall footrest desk adjustable height"],
  ["best-anti-slip-chair-pads", "non slip chair pads", "chair cushion with ties non slip"],
  ["best-seat-riser-cushion-for-elderly", "seat riser cushion for elderly", "high seat cushion help standing"],
  ["best-knee-pillow-for-sitting", "coccyx wedge cushion", "wedge seat cushion tailbone car"],
]);


// ── The semantic pass the normaliser cannot do ─────────────────────────────
// CLAUDE.md section 4b: "Normalising and sorting words finds best-white-gaming-
// chair against best-white-gaming-chairs. It does not find best-gaming-chair-
// with-massage against best-vibrating-gaming-chair." Every entry below survived
// the normaliser and was dropped by eye against the published slug list.
const MANUAL_DROP = {
  "best-knee-pillow-for-sitting": "published best-wedge-cushion-for-sitting and best-coccyx-cushion already own it",
  "best-footrest-for-tall-people": "published best-under-desk-footrest, whose pool wave 11 already spent",
  "best-stool-cushion": "published best-bar-stool-cushions",
  "best-rocking-chair-pads": "published best-rocking-chair-cushions",
  "best-chair-pads-for-kitchen-chairs": "published best-dining-chair-cushions",
  "best-headrest-for-office-chair": "published best-office-chair-headrest-attachment",
  "best-office-chair-for-architects": "published best-drafting-chair is the same lineup",
  "best-office-chair-for-receptionists": "published best-reception-chairs",
  "best-office-chair-for-editors": "thin keyword, and published best-office-chair-for-long-hours argues it",
  "best-sit-stand-stool": "published best-standing-desk-chairs, plus the new best-leaning-stool",
  "best-gaming-chair-for-apartments": "published best-gaming-chair-for-small-rooms and best-quiet-gaming-chair",
  "best-gaming-chair-for-sweaty-backs": "published best-cooling-gaming-chair",
  "best-gaming-chair-under-600": "squeezed between published under-500 and under-700",
  "best-outdoor-swivel-bar-stools": "published best-outdoor-bar-stools and best-swivel-bar-stools",
  "best-patio-chairs-that-dont-rust": "published best-weather-resistant-patio-chairs",
  "best-stackable-outdoor-dining-chairs": "published best-stackable-patio-chairs",
  "best-balcony-bistro-set": "published best-bistro-chairs and best-patio-chairs-for-small-balcony",
  "best-outdoor-dining-chairs-for-heavy-people": "published best-patio-chairs-for-heavy-people",
  "best-steel-patio-chairs": "published best-metal-patio-chairs",
  "best-outdoor-club-chairs": "published best-club-chair and best-outdoor-lounge-chairs",
  "best-outdoor-chairs-for-decks": "published best-deck-chairs",
  "best-high-seat-beach-chair": "the new best-beach-chair-for-seniors is the same lineup, kept instead",
  "best-folding-wagon-seat": "a wagon is not a chair, and a lineup is never padded with one",
  "best-recliner-for-tall-men": "published best-recliner-for-tall-people and -for-tall-women",
  "best-recliner-with-usb-and-cup-holder": "published best-recliner-with-usb-ports and best-recliner-with-cup-holder",
  "best-two-tone-recliner": "a colourway, not a search",
  "best-swivel-glider-recliner": "published best-swivel-rocker-recliner, plus the new best-glider-recliner",
  "best-recliner-for-narrow-doorways": "published best-wall-hugger-recliner is exactly this",
  "best-recliner-for-shoulder-surgery": "published best-recliner-for-after-surgery, and the new knee page owns the leg axis",
  "best-recliner-for-dementia-patients": "a page we cannot write without implying a safety claim about a vulnerable sitter",
  "best-dining-chairs-for-toddlers": "published best-dining-chairs-for-kids",
  "best-dining-chairs-for-apartments": "published best-dining-chairs-for-small-spaces",
  "best-dining-chairs-with-cushioned-seats": "published best-upholstered-dining-chairs",
  "best-folding-chairs-for-events": "published best-stacking-chairs, plus the new best-banquet-chairs",
  "best-cane-dining-chairs": "published best-rattan-dining-chairs",
  "best-rustic-dining-chairs": "published best-farmhouse-dining-chairs",
  "best-giant-bean-bag-chair": "the new best-bean-bag-chair-for-adults is the same lineup",
  "best-30-inch-bar-stools": "published best-29-inch-bar-stools, the same stool",
  "best-bar-stools-for-kitchen-island": "published best-kitchen-island-stools",
  "best-counter-stools-with-backs": "published best-bar-stools-with-backs",
};

// ── Dedupe against the published set, by CLAUDE.md section 5's normaliser ──
const STOP = new Set(["best","for","with","the","a","and","of","to","in","set","piece","pack"]);
const norm = (s) => s
  .replace(/^best-/, "")
  .replace(/(\d+)-?(inch|in|lb|lbs|ft)\b/g, "$1 $2")
  .split(/[-\s]+/)
  .map((w) => w.replace(/(ies)$/, "y").replace(/s$/, ""))
  .filter((w) => w && !STOP.has(w))
  .sort()
  .join(" ");

const published = readdirSync("data/guides").filter((f) => f.endsWith(".ts")).map((f) => f.replace(/\.ts$/, ""));
const pubNorm = new Map(published.map((s) => [norm(s), s]));
const idx = JSON.parse(readFileSync("scripts/clone/source-index.json", "utf-8"));
const idxSlugs = new Set(idx.map((r) => r.slug));

const clashes = [];
const seenNorm = new Map();
const keep = [];
for (const t of T) {
  const n = norm(t.slug);
  if (MANUAL_DROP[t.slug]) { clashes.push([t.slug, `by eye: ${MANUAL_DROP[t.slug]}`]); continue; }
  if (idxSlugs.has(t.slug)) { clashes.push([t.slug, `already in source-index`]); continue; }
  if (existsSync(`data/guides/${t.slug}.ts`)) { clashes.push([t.slug, "already published"]); continue; }
  if (pubNorm.has(n)) { clashes.push([t.slug, `normalises onto published ${pubNorm.get(n)}`]); continue; }
  if (seenNorm.has(n)) { clashes.push([t.slug, `normalises onto new ${seenNorm.get(n)}`]); continue; }
  seenNorm.set(n, t.slug);
  keep.push(t);
}

console.log(`${T.length} candidates, ${keep.length} survive dedupe, ${clashes.length} dropped`);
for (const [s, why] of clashes) console.log(`  DROP ${s}: ${why}`);
const byCluster = {};
for (const t of keep) byCluster[t.cluster] = (byCluster[t.cluster] || 0) + 1;
console.log(byCluster);

if (process.argv.includes("--write")) {
  writeFileSync("scripts/clone/source-index.json", JSON.stringify([...idx, ...keep], null, 1));
  console.log(`\nAppended ${keep.length} topics to source-index.json`);
}
