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
};

export const dynamicGuideSlugs: string[] = Object.keys(dynamicGuideLoaders);
