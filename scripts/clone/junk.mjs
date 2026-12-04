// The single accessory and wrong-category filter, shared by compact.mjs and
// prefilter.mjs. Phrase based only. Test any new term against a real product
// title first: "lumbar support office chair" is a chair, "lumbar support pillow"
// is not.
//
// The filter is CATEGORY AWARE. A dining guide wants the dining chairs an office
// guide must reject, and a seating-accessories guide wants the cushions and mats
// every seating guide must reject. Calling it without a category keeps the
// original office-chairs behaviour, so the 45 published office guides still
// verify against the same pool they were written from.

// Phrases that make an item a chair whatever else the title says. Checked first,
// because "Slipcovered Upholstered Parsons Dining Chairs Set of 6" is a chair and
// "Stretch Slipcovers for Dining Room Chairs" is not, and the two share a word.
const DEFINITELY_A_CHAIR = ["slipcovered", "with slipcover", "removable cover"];

// Wave 12. Same class of bug as the drafting chairs rejected for saying
// "standing desk": a chair that names its own footrest was read as a footrest.
// "OS MOTOR Gaming Chair with Headrest and Footrest for Home Office" matched the
// accessory phrase "footrest for" and was dropped out of a gaming pool. Order is
// what separates the two: a chair names the chair FIRST and its footrest after,
// while an accessory listing opens with the footrest ("Under Desk Footrest for
// Office Chair"). So the guard requires a chair word before the footrest word,
// and it is deliberately not a bare "footrest" exemption.
// First draft of this guard also kept two ComfiLife foot stools, whose titles
// read "Foot Rest for Under Desk ... Under Desk Chair": the chair word was
// there, just after the accessory's own name. So the footrest word must not
// appear BEFORE the chair word. Verified over the whole fetched corpus: the
// pair below recovers 77 real chairs and keeps zero accessories.
const CHAIR_THEN_FOOTREST =
  /\b(gaming|office|desk|computer|task|executive|ergonomic|recliner|reclining|accent|dining|camping|beach|patio|lounge|massage)\s+chairs?\b[^.]{0,80}\bfoot\s?rest\b/;
const FOOTREST_WORD = /\bfoot\s?rest\b/;

function chairNamingItsOwnFootrest(t) {
  const m = CHAIR_THEN_FOOTREST.exec(t);
  if (!m) return false;
  const before = t.slice(0, m.index);
  return !FOOTREST_WORD.test(before);
}

// Not a chair, however the title is worded. Applied to every seating category
// and deliberately NOT to seating-accessories, where these are the product.
const NOT_A_CHAIR = [
  "seat cushion", "cushion for office chair", "lumbar support pillow", "back support pillow",
  "chair cover", "chair slipcover", "slipcovers for", "seat covers", "seat cover set",
  "chair mat", "floor mat", "caster wheels", "replacement casters",
  "gas cylinder", "gas lift replacement", "footrest for", "foot rest under desk",
  "headrest attachment", "armrest pads", "arm rest cover", "chair glides", "monitor stand",
  "desk pad", "keyboard tray", "standing desk", "desk converter", "anti fatigue mat",
  "wobble stool cushion", "coccyx", "donut pillow", "wedge cushion",
  // Floor protection hardware. A search for a chair that suits hardwood returns
  // pads and sliders before it returns a chair. No real chair title carries these.
  "floor protector", "leg floor protectors", "furniture pads", "felt pads",
  "furniture sliders", "leg caps", "leg covers", "silicone caps",
  // Caster sets. Verified against every kept item in the corpus: these four
  // phrases matched 10 accessory titles and zero real chairs. A chair says
  // "with wheels", never "chair wheels".
  "chair wheels", "chair casters", "set of 5", "universal fit",
  // Spare mechanisms and bases. Verified the same way: these matched 10 parts
  // listings and zero real chairs. A heavy-duty chair says "steel base", never
  // "chair base replacement".
  "base replacement", "chair base", "replacement part", "cylinder replacement",
  // Car neck and headrest pillows. A search for a gaming chair with a neck
  // pillow returns these before it returns a chair, and they slipped through
  // because their titles say "Gaming Chair Pillow" and "Office Chair Neck
  // Pillow". The phrases are deliberately narrow: a plain "neck pillow" or
  // "headrest pillow" would one day drop a real chair whose title lists the
  // pillow it ships with. Each phrase below carries a car or driving word that
  // no chair title does. Verified against every kept title in the corpus: these
  // five matched all 5 pillow listings and zero of the 1,548 real chairs.
  "car neck pillow", "car headrest pillow", "pillow for driving", "car head rest",
  "for driving seat",
  // Sofa bed and folding bed hardware. A search for a recliner at a price cap
  // returns 800mm gas struts, because the listing matches the number. Both
  // phrases are narrow on purpose: a real lift chair can legitimately say "lift
  // mechanism" in its title, so that phrase is NOT used here. Verified against
  // every kept title in the corpus: these two matched all 4 hardware listings
  // and zero of the 3,073 real chairs.
  "folding bed", "gas strut",

  // Wave 12. A coordinator Stage A retry on "patio chair with rubber feet" and
  // "outdoor chair wide flat base no tube feet" pulled in foot caps, tube leg
  // protector caps and a stack chair dolly, because the keyword was about feet.
  // The existing "leg caps" and "silicone caps" did not catch "Feet Caps for
  // 1.23\" Chair Leg" or "Tube Leg Protector Caps". A dolly carries chairs and
  // has no seat. All three name a part or a trolley, never a thing to sit on,
  // which is the shape of phrase this file says to reach for.
  "feet caps", "leg protector", "chair dolly",

  // Wave 9. A home theater pool kept five Raffel Systems cup holder modules,
  // whose titles open "Power Recliner ... Theater Cup Holder", and a papasan
  // pool kept four cushions and a bare frame sold without a chair. Narrowest
  // phrases that do the job: "with cup holder" is a real recliner feature and
  // "cushion" alone is a real chair's upholstery, so neither is usable.
  // Verified over 8,800 fetched candidates: these four match 23 candidates and
  // 12 kept items, every one an accessory or a spare part, and zero real chairs.
  "cup holder replacement", "cushion only", "without chair", "replacement frame",

  // Wave 9, second pass. The recliner category ships a whole trade in spare
  // control modules, and a lift chair pool kept six replacement remotes plus a
  // linear actuator. The connector spec is the giveaway: no real chair title
  // names its pin count. Both hyphenations are needed, because norm() collapses
  // whitespace and leaves hyphens alone.
  "5 pin", "5-pin", "hand control", "remote replacement", "remote only", "handset",
  // A reading-chair pool kept a bed pillow and a TV tray.
  "reading pillow", "tv tray", "pull out bed",
  // Wave 9, third pass. Power recliner pools carry the mains side of the
  // product: 29V transformers, replacement AC cords and wireless battery packs.
  // "power supply" alone catches all six in the corpus, battery packs included.
  "power supply", "power cord",
];

// A chair, but from a different category than the guide. One list per category,
// kept deliberately short: a term is only here when it names a product the
// guide can never legitimately rank.
const WRONG_CATEGORY = {
  // Unchanged from the single list the published office guides were built with.
  "office-chairs": [
    "dining chair", "bar stool", "folding chair", "camping chair", "beach chair",
    "patio chair", "outdoor chair", "accent chair", "recliner sofa", "massage chair",
    "kids chair", "toddler", "high chair", "wheelchair", "shower chair", "salon chair",
    "car seat", "stadium seat", "kneeling stool",
  ],
  // Office and ergonomic task chairs stay: the gaming-crossover topics rank them.
  "gaming-chairs": [
    "dining chair", "bar stool", "folding chair", "camping chair", "beach chair",
    "patio chair", "outdoor chair", "accent chair", "recliner sofa", "massage chair",
    "kids chair", "toddler", "high chair", "wheelchair", "shower chair", "salon chair",
    "car seat", "stadium seat",
  ],
  // Bar and counter stools stay: the stools cluster lives in this category.
  "dining-kitchen": [
    "office chair", "desk chair", "gaming chair", "computer chair", "task chair",
    "camping chair", "beach chair", "lawn chair", "recliner sofa", "recliner chair",
    "wheelchair", "shower chair", "salon chair", "car seat", "stadium seat",
    "baby high chair", "infant", "booster seat", "kneeling chair", "massage chair",
  ],
  // Patio dining chairs and outdoor recliners stay.
  "outdoor-patio": [
    "office chair", "desk chair", "gaming chair", "computer chair", "task chair",
    "wheelchair", "shower chair", "salon chair", "car seat", "high chair",
    "toddler", "infant", "kneeling chair",
  ],
  // Massage chairs and lift chairs stay: this category ranks them.
  "recliners-lounge": [
    "office chair", "desk chair", "gaming chair", "computer chair", "task chair",
    "dining chair", "bar stool", "camping chair", "beach chair", "lawn chair",
    "patio chair", "outdoor chair", "wheelchair", "shower chair", "salon chair",
    "car seat", "stadium seat", "high chair", "toddler", "infant", "kneeling chair",
  ],
  // The accessory IS the product here, so nothing is filtered by phrase.
  "seating-accessories": [],
  // A FILTER PROFILE, not a site category: an office chair guide whose topic is
  // the standing desk the chair serves. Same rejects as office-chairs, minus
  // "kneeling stool", because a leaning and perching stool is the product here.
  // Set it as junkProfile and leave categorySlug on office-chairs.
  "standing-desk-chairs": [
    "dining chair", "bar stool", "folding chair", "camping chair", "beach chair",
    "patio chair", "outdoor chair", "accent chair", "recliner sofa", "massage chair",
    "kids chair", "toddler", "high chair", "wheelchair", "shower chair", "salon chair",
    "car seat", "stadium seat",
  ],
};

// Phrases from NOT_A_CHAIR that one profile must not apply, because there the
// phrase names what the chair is for rather than naming an accessory. Verified
// against the fetched corpus: "standing desk" matched 16 real drafting chairs
// and perching stools in this topic's pool and zero accessories. The desk
// itself still goes, through the desk-only phrases below.
const ACCESSORY_EXEMPT = {
  "standing-desk-chairs": ["standing desk"],
};

// Desks and desk hardware, rejected only in the profile that stops rejecting
// "standing desk". No real chair title carries one of these.
const A_DESK_NOT_A_CHAIR = [
  "standing desk converter", "desk riser", "desk frame", "desktop workstation",
  "electric standing desk", "adjustable height desk", "sit stand desk",
  "l shaped desk", "desk with drawers", "desk top", "tabletop",
];

const norm = (s) => String(s || "").toLowerCase().replace(/\s+/g, " ");

export function junkReason(item, categorySlug = "office-chairs") {
  const cat = WRONG_CATEGORY[categorySlug] ? categorySlug : "office-chairs";
  const t = norm(item.title);
  if (!t) return "no title";
  const definitelyChair = DEFINITELY_A_CHAIR.some((p) => t.includes(p))
    || chairNamingItsOwnFootrest(t);
  const exempt = ACCESSORY_EXEMPT[cat] || [];
  if (cat !== "seating-accessories" && !definitelyChair) {
    for (const p of NOT_A_CHAIR) {
      if (exempt.includes(p)) continue;
      if (t.includes(p)) return `accessory: ${p}`;
    }
    if (exempt.includes("standing desk")) {
      for (const p of A_DESK_NOT_A_CHAIR) if (t.includes(p)) return `desk, not a chair: ${p}`;
    }
    if (item.productGroup && /pillow|cushion|home improvement/i.test(item.productGroup)) {
      return `product group: ${item.productGroup}`;
    }
  }
  for (const p of WRONG_CATEGORY[cat]) if (t.includes(p)) return `wrong category: ${p}`;
  if (!item.imageUrl) return "no image";
  return null;
}

export const isChair = (item, categorySlug) => junkReason(item, categorySlug) === null;
