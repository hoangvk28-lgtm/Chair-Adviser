// The single accessory filter, shared by compact.mjs and prefilter.mjs.
// Phrase-based only. Test any new term against a real product title first:
// "lumbar support office chair" is a chair, "lumbar support pillow" is not.

// Things that are not chairs, however the title is worded.
const NOT_A_CHAIR = [
  "seat cushion", "cushion for office chair", "lumbar support pillow", "back support pillow",
  "chair cover", "slipcover", "chair mat", "floor mat", "caster wheels", "replacement casters",
  "gas cylinder", "gas lift replacement", "footrest for", "foot rest under desk",
  "headrest attachment", "armrest pads", "arm rest cover", "chair glides", "monitor stand",
  "desk pad", "keyboard tray", "standing desk", "desk converter", "anti fatigue mat",
  "wobble stool cushion", "coccyx", "donut pillow", "wedge cushion",
];

// Chair, but a different category from an office chair guide.
const WRONG_CATEGORY = [
  "dining chair", "bar stool", "folding chair", "camping chair", "beach chair",
  "patio chair", "outdoor chair", "accent chair", "recliner sofa", "massage chair",
  "kids chair", "toddler", "high chair", "wheelchair", "shower chair", "salon chair",
  "car seat", "stadium seat", "kneeling stool",
];

const norm = (s) => String(s || "").toLowerCase().replace(/\s+/g, " ");

export function junkReason(item) {
  const t = norm(item.title);
  if (!t) return "no title";
  for (const p of NOT_A_CHAIR) if (t.includes(p)) return `accessory: ${p}`;
  for (const p of WRONG_CATEGORY) if (t.includes(p)) return `wrong category: ${p}`;
  if (item.productGroup && /pillow|cushion|home improvement/i.test(item.productGroup)) {
    return `product group: ${item.productGroup}`;
  }
  if (!item.imageUrl) return "no image";
  return null;
}

export const isChair = (item) => junkReason(item) === null;
