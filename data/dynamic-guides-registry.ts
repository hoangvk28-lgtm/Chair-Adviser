// ─── Registry of guides served via app/(site)/guide/[slug]/page.tsx ──────────
// Every slug listed here has a rich data/guides/<slug>.ts file (the same
// shape used by the static per-slug pipeline) but does NOT get its own
// literal app/(site)/guide/<slug>/page.tsx route generated. Instead
// [slug]/page.tsx looks up the slug in dynamicGuideLoaders and renders it via
// <RichGuidePage>. This keeps new guides at full content depth (products[],
// buyingCriteria[], howWeEvaluated[], howToChoose[]) without adding a new
// compiled route per guide, which is what was driving up build time as the
// site grew past ~900 static routes.
//
// IMPORTANT: each entry MUST be a literal, statically-analyzable import()
// call (e.g. () => import("./guides/exact-slug")) — never a template-literal
// expression built from a variable. An expression-based dynamic import
// (import(`./guides/${slug}`)) forces the bundler to treat the entire
// data/guides/ directory (900+ files) as a glob of candidates, which was
// measured to exhaust the build's heap (~2GB) during `next build`'s
// TypeScript pass. Explicit per-slug entries avoid that entirely.
//
// Appended to by scripts/register-dynamic-guide.mjs — do not hand-edit,
// other than the comment above if the mechanism changes.
export const dynamicGuideLoaders: Record<string, () => Promise<Record<string, unknown>>> = {
  "big-and-tall-office-chair-sizing-guide": () => import("./guides/big-and-tall-office-chair-sizing-guide"),
  "chair-mat-vs-soft-casters": () => import("./guides/chair-mat-vs-soft-casters"),
  "gaming-chair-vs-office-chair": () => import("./guides/gaming-chair-vs-office-chair"),
  "how-long-do-office-chairs-last": () => import("./guides/how-long-do-office-chairs-last"),
  "how-to-adjust-office-chair": () => import("./guides/how-to-adjust-office-chair"),
  "how-to-clean-office-chair": () => import("./guides/how-to-clean-office-chair"),
  "how-to-fix-sinking-office-chair": () => import("./guides/how-to-fix-sinking-office-chair"),
  "how-to-fix-wobbly-office-chair": () => import("./guides/how-to-fix-wobbly-office-chair"),
  "how-to-replace-office-chair-casters": () => import("./guides/how-to-replace-office-chair-casters"),
  "how-to-replace-office-chair-gas-cylinder": () => import("./guides/how-to-replace-office-chair-gas-cylinder"),
  "how-to-sit-properly-office-chair": () => import("./guides/how-to-sit-properly-office-chair"),
  "mesh-vs-leather-office-chair": () => import("./guides/mesh-vs-leather-office-chair"),
  "office-chair-armrests-guide": () => import("./guides/office-chair-armrests-guide"),
  "office-chair-base-types-guide": () => import("./guides/office-chair-base-types-guide"),
  "office-chair-casters-guide": () => import("./guides/office-chair-casters-guide"),
  "office-chair-dimensions-guide": () => import("./guides/office-chair-dimensions-guide"),
  "office-chair-forward-tilt-guide": () => import("./guides/office-chair-forward-tilt-guide"),
  "office-chair-gas-cylinder-sizes-classes": () => import("./guides/office-chair-gas-cylinder-sizes-classes"),
  "office-chair-headrest-guide": () => import("./guides/office-chair-headrest-guide"),
  "office-chair-lumbar-support-guide": () => import("./guides/office-chair-lumbar-support-guide"),
  "office-chair-recline-tilt-tension-guide": () => import("./guides/office-chair-recline-tilt-tension-guide"),
  "office-chair-seat-cushion-foam-guide": () => import("./guides/office-chair-seat-cushion-foam-guide"),
  "office-chair-seat-depth-guide": () => import("./guides/office-chair-seat-depth-guide"),
  "office-chair-seat-height-guide": () => import("./guides/office-chair-seat-height-guide"),
  "office-chair-tilt-mechanisms": () => import("./guides/office-chair-tilt-mechanisms"),
  "office-chair-weight-capacity-explained": () => import("./guides/office-chair-weight-capacity-explained"),
  "petite-office-chair-sizing-guide": () => import("./guides/petite-office-chair-sizing-guide"),
  "protect-hardwood-floors-office-chair": () => import("./guides/protect-hardwood-floors-office-chair"),
  "waterfall-seat-edge-office-chair": () => import("./guides/waterfall-seat-edge-office-chair"),
  "why-office-chair-squeaks": () => import("./guides/why-office-chair-squeaks"),
  "best-ergonomic-office-chair-for-back-pain": () => import("./guides/best-ergonomic-office-chair-for-back-pain"),
  "best-mesh-office-chair": () => import("./guides/best-mesh-office-chair"),
  "best-ergonomic-office-chair-for-lower-back-pain": () => import("./guides/best-ergonomic-office-chair-for-lower-back-pain"),
  "best-office-chair-for-sciatica": () => import("./guides/best-office-chair-for-sciatica"),
  "best-office-chair-for-herniated-disc": () => import("./guides/best-office-chair-for-herniated-disc"),
  "best-office-chair-for-neck-pain": () => import("./guides/best-office-chair-for-neck-pain"),
  "best-office-chair-for-shoulder-pain": () => import("./guides/best-office-chair-for-shoulder-pain"),
  "best-office-chair-for-hip-pain": () => import("./guides/best-office-chair-for-hip-pain"),
  "best-office-chair-for-tailbone-pain": () => import("./guides/best-office-chair-for-tailbone-pain"),
  "best-office-chair-for-scoliosis": () => import("./guides/best-office-chair-for-scoliosis"),
  "best-office-chair-for-posture": () => import("./guides/best-office-chair-for-posture"),
  "best-office-chair-after-back-surgery": () => import("./guides/best-office-chair-after-back-surgery"),
  "best-office-chair-for-pregnancy": () => import("./guides/best-office-chair-for-pregnancy"),
  "best-office-chair-for-arthritis": () => import("./guides/best-office-chair-for-arthritis"),
  "best-kneeling-chair": () => import("./guides/best-kneeling-chair"),
  "best-saddle-chair": () => import("./guides/best-saddle-chair"),
  "best-active-sitting-chair": () => import("./guides/best-active-sitting-chair"),
  "best-ball-chair": () => import("./guides/best-ball-chair"),
  "best-ergonomic-stool": () => import("./guides/best-ergonomic-stool"),
  "best-office-chair-for-si-joint-pain": () => import("./guides/best-office-chair-for-si-joint-pain"),
  "best-office-chair-for-spinal-stenosis": () => import("./guides/best-office-chair-for-spinal-stenosis"),
  "best-office-chair-for-degenerative-disc-disease": () => import("./guides/best-office-chair-for-degenerative-disc-disease"),
  "best-office-chair-for-fibromyalgia": () => import("./guides/best-office-chair-for-fibromyalgia"),
  "best-office-chair-for-piriformis-syndrome": () => import("./guides/best-office-chair-for-piriformis-syndrome"),
  "best-office-chair-for-leg-circulation": () => import("./guides/best-office-chair-for-leg-circulation"),
  "best-office-chair-for-tall-people": () => import("./guides/best-office-chair-for-tall-people"),
  "best-office-chair-for-short-people": () => import("./guides/best-office-chair-for-short-people"),
  "best-petite-office-chair": () => import("./guides/best-petite-office-chair"),
  "best-big-and-tall-office-chair": () => import("./guides/best-big-and-tall-office-chair"),
  "best-office-chair-for-heavy-people": () => import("./guides/best-office-chair-for-heavy-people"),
  "best-office-chair-500-lb-capacity": () => import("./guides/best-office-chair-500-lb-capacity"),
  "best-office-chair-400-lb-capacity": () => import("./guides/best-office-chair-400-lb-capacity"),
  "best-office-chair-for-long-legs": () => import("./guides/best-office-chair-for-long-legs"),
  "best-office-chair-for-short-torso": () => import("./guides/best-office-chair-for-short-torso"),
  "best-wide-seat-office-chair": () => import("./guides/best-wide-seat-office-chair"),
  "best-office-chair-for-women": () => import("./guides/best-office-chair-for-women"),
  "best-office-chair-for-6-foot-plus": () => import("./guides/best-office-chair-for-6-foot-plus"),
  "best-narrow-office-chair": () => import("./guides/best-narrow-office-chair"),
  "best-office-chair-for-teens": () => import("./guides/best-office-chair-for-teens"),
  "best-office-chair-for-5-foot-tall": () => import("./guides/best-office-chair-for-5-foot-tall"),
  "best-office-chair-with-low-seat-height": () => import("./guides/best-office-chair-with-low-seat-height"),
  "best-office-chair-for-300-lbs": () => import("./guides/best-office-chair-for-300-lbs"),
  "best-office-chair-for-plus-size": () => import("./guides/best-office-chair-for-plus-size"),
  "best-shallow-seat-office-chair": () => import("./guides/best-shallow-seat-office-chair"),
  "best-office-chair-for-wide-hips": () => import("./guides/best-office-chair-for-wide-hips"),
  "best-ergonomic-office-chair-for-tall-and-heavy": () => import("./guides/best-ergonomic-office-chair-for-tall-and-heavy"),
  "best-office-chair-for-cross-legged-sitting": () => import("./guides/best-office-chair-for-cross-legged-sitting"),
};

export const dynamicGuideSlugs: string[] = Object.keys(dynamicGuideLoaders);
