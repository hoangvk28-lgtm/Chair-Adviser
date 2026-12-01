// Per-category chair illustrations.
//
// These are drawn here rather than sourced as photos on purpose. The free
// photo pools for this niche (Wikimedia Commons, Openverse/Flickr) return
// amateur interiors, trade-show shots and catalogue scans, most of them under
// CC BY or CC BY-SA, which would mean an attribution line under every card and
// a visually inconsistent grid. A drawn set stays on-brand, loads as inline
// SVG with no extra request, and reads at any size.
//
// To swap in real photos later, give the category an `image` in
// data/categories.ts; the card falls back to this art only when there is none.

const ART: Record<string, React.ReactNode> = {
  // ── Mesh task chair, front view ──────────────────────────────────────────
  "office-chairs": (
    <>
      <rect x="72" y="18" width="56" height="50" rx="12" className="fill-[color:var(--color-surface)]" />
      <rect x="72" y="18" width="56" height="50" rx="12" />
      <path d="M78 30h44M78 40h44M78 50h44" strokeOpacity="0.45" />
      <rect x="58" y="66" width="16" height="7" rx="3.5" />
      <rect x="126" y="66" width="16" height="7" rx="3.5" />
      <rect x="62" y="72" width="76" height="14" rx="7" className="fill-[color:var(--color-surface)]" />
      <rect x="62" y="72" width="76" height="14" rx="7" />
      <path d="M100 86v18" />
      <path d="M100 104 66 124M100 104l34 20M100 104 78 130M100 104l22 26M100 104v26" />
      <circle cx="66" cy="126" r="4" />
      <circle cx="134" cy="126" r="4" />
      <circle cx="100" cy="132" r="4" />
    </>
  ),

  // ── Racing-style gaming chair, front view ────────────────────────────────
  "gaming-chairs": (
    <>
      <rect x="83" y="8" width="34" height="13" rx="6.5" />
      <path d="M100 21v5" />
      <rect x="74" y="26" width="52" height="46" rx="11" className="fill-[color:var(--color-surface)]" />
      <rect x="74" y="26" width="52" height="46" rx="11" />
      <path d="M74 34c-7 2-9 8-9 16s2 14 9 16M126 34c7 2 9 8 9 16s-2 14-9 16" />
      <rect x="84" y="50" width="32" height="12" rx="6" strokeOpacity="0.55" />
      <rect x="60" y="70" width="80" height="14" rx="7" className="fill-[color:var(--color-surface)]" />
      <rect x="60" y="70" width="80" height="14" rx="7" />
      <path d="M100 84v18" />
      <path d="M100 102 68 124M100 102l32 22M100 102v28" />
      <circle cx="68" cy="126" r="4" />
      <circle cx="132" cy="126" r="4" />
    </>
  ),

  // ── Recliner, side view, footrest extended ───────────────────────────────
  "recliners-lounge": (
    <>
      <path d="m56 88 15-56a8 8 0 0 1 9-6l12 2a8 8 0 0 1 6 9l-12 53Z" className="fill-[color:var(--color-surface)]" />
      <path d="m56 88 15-56a8 8 0 0 1 9-6l12 2a8 8 0 0 1 6 9l-12 53Z" />
      <path d="m70 44 22 4M66 62l22 4" strokeOpacity="0.45" />
      <rect x="80" y="74" width="48" height="18" rx="8" className="fill-[color:var(--color-surface)]" />
      <rect x="80" y="74" width="48" height="18" rx="8" />
      <path d="M84 64h38a6 6 0 0 1 6 6v4" />
      <rect x="128" y="78" width="32" height="14" rx="7" className="fill-[color:var(--color-surface)]" />
      <rect x="128" y="78" width="32" height="14" rx="7" />
      <path d="M88 92v26M122 92v26" />
      <path d="M82 118h12M116 118h12" />
    </>
  ),

  // ── Wooden dining chair, side-on with spindle back ───────────────────────
  "dining-kitchen": (
    <>
      <path d="M74 20h52a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6H74a6 6 0 0 1-6-6v-4a6 6 0 0 1 6-6Z" className="fill-[color:var(--color-surface)]" />
      <path d="M74 20h52a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6H74a6 6 0 0 1-6-6v-4a6 6 0 0 1 6-6Z" />
      <path d="M80 36v38M100 36v38M120 36v38" />
      <path d="M70 20v56M130 20v56" />
      <rect x="58" y="74" width="84" height="14" rx="5" className="fill-[color:var(--color-surface)]" />
      <rect x="58" y="74" width="84" height="14" rx="5" />
      <path d="M66 88v40M134 88v40M78 88v36M122 88v36" />
      <path d="M66 112h12M122 112h12" strokeOpacity="0.5" />
    </>
  ),

  // ── Patio armchair, front view, woven back ───────────────────────────────
  "outdoor-patio": (
    <>
      <path d="M72 22h56a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H72a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8Z" className="fill-[color:var(--color-surface)]" />
      <path d="M72 22h56a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H72a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8Z" />
      <path d="m70 30 60 38M130 30 70 68M100 24v52" strokeOpacity="0.4" />
      <rect x="50" y="70" width="18" height="8" rx="4" />
      <rect x="132" y="70" width="18" height="8" rx="4" />
      <rect x="54" y="76" width="92" height="15" rx="6" className="fill-[color:var(--color-surface)]" />
      <rect x="54" y="76" width="92" height="15" rx="6" />
      <path d="M62 91 52 126M138 91l10 35M78 91l-6 30M122 91l6 30" />
      <path d="M48 126h10M142 126h10" />
    </>
  ),

  // ── A chair fitted with a seat cushion and a lumbar support ──────────────
  // The chair is ghosted back so the two accessories read as the subject.
  "seating-accessories": (
    <>
      <g strokeOpacity="0.3">
        <rect x="74" y="16" width="52" height="50" rx="6" />
        <path d="M62 66h76M70 78v40M130 78v40M70 118h-6M130 118h6" />
      </g>
      <rect x="80" y="30" width="40" height="24" rx="12" className="fill-[color:var(--color-surface)]" />
      <rect x="80" y="30" width="40" height="24" rx="12" />
      <path d="M100 32v20" strokeOpacity="0.4" />
      <path d="M80 36h-9M120 36h9" strokeOpacity="0.7" />
      <rect x="56" y="62" width="88" height="22" rx="11" className="fill-[color:var(--color-surface)]" />
      <rect x="56" y="62" width="88" height="22" rx="11" />
      <path d="M78 64v18M122 64v18" strokeOpacity="0.4" />
    </>
  ),
};

export function CategoryArt({ slug, className }: { slug: string; className?: string }) {
  const art = ART[slug];
  if (!art) return null;
  return (
    <svg
      viewBox="0 0 200 150"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {art}
    </svg>
  );
}

export const categoryArtSlugs = Object.keys(ART);

/**
 * Panel tint and line colour per category, so the grid reads as one set while
 * each card still has its own identity. All values stay inside the brand
 * palette (greens, slate, warm neutrals).
 */
export const categoryArtTheme: Record<string, { bg: string; ink: string }> = {
  "office-chairs":       { bg: "#E4EFE9", ink: "#2F6F5E" },
  "gaming-chairs":       { bg: "#E5E9ED", ink: "#2A3942" },
  "recliners-lounge":    { bg: "#F3EADC", ink: "#8A6327" },
  "dining-kitchen":      { bg: "#EBEEE7", ink: "#4A6141" },
  "outdoor-patio":       { bg: "#E2EFE4", ink: "#2F7A52" },
  "seating-accessories": { bg: "#EFE9E3", ink: "#7A5B46" },
};

export function categoryArtColors(slug: string) {
  return categoryArtTheme[slug] ?? { bg: "#E9EDE9", ink: "#2F6F5E" };
}
