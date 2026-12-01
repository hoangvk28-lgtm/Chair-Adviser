# ChairAdviser — CLAUDE.md

@AGENTS.md

Read `README.md` first: it holds the architecture, the guide pipeline and the
Cloudflare deployment steps. This file holds the rules that override defaults.

---

## 0. Communication

- **Always address the user as "Cậu"** in every response, without exception.
  This is the user's signal that CLAUDE.md was actually read this session.
- **Never use em dashes (—) or en dashes (–) anywhere on the live site**: not in
  hero copy, headings, body text, metadata or JSON-LD. Use a period, comma,
  colon, or rewrite. Dashes are fine in code comments and in this file.
- **Every internal `<Link>` from `next/link` must include `prefetch={false}`.**

## 1. This is a static export on Cloudflare Pages

`output: "export"` in `next.config.ts`. Before writing any route code:

- `headers()` / `redirects()` / `rewrites()` in `next.config.ts` do nothing.
  Edit `public/_headers` and `public/_redirects` instead.
- No ISR, no `revalidate`, no API routes, no server actions, no middleware.
- Every dynamic route needs an exhaustive `generateStaticParams()` plus
  `export const dynamicParams = false`.
- Any non-page build-time route (`icon`, `apple-icon`, `opengraph-image`,
  `robots`, `sitemap`) needs `export const dynamic = "force-static"`.
- Verify with `npm run build` and confirm "Compiled successfully" **and**
  "Finished TypeScript" in the output. A wrapping pipe can report exit 0 over a
  crashed build, so grep the text, do not trust the exit code.

## 2. Next.js version

This is Next.js 16.2.6, not the 14/15 you may know. Read the relevant guide in
`node_modules/next/dist/docs/` before writing framework code.

## 3. Adding a guide

Three scripts, in order (see README section 3):

```
node scripts/build-guide.mjs <spec.json>
node scripts/register-dynamic-guide.mjs <slug>
node scripts/register-new-guides.mjs <slug>
```

Never hand-write a guide's rendering JSX, and never hand-edit
`data/dynamic-guides-registry.ts` into a template-literal import.

## 4. Content rules, non-negotiable

### Honesty
- Never write "we tested", "we tried", "in our lab", "we measured". Use "we
  evaluated", "we researched", "based on published specs and buyer feedback".
- Scores are editorial Comfort Scores, never lab measurements.
- Never fabricate a statistic, standard or certification. If a listing does not
  support a claim, say the listing does not support it.

### Amazon compliance
- **No prices anywhere**: no price badge, no price column, no dollar figure in
  prose. The "Check price on Amazon" button covers it. Anchor price talk in
  relative terms ("the most affordable pick here") instead.
  Exception: a slug ending `-under-N` may name the cap `$N`, since the cap is
  the keyword. No other figure, and never a product price.
- **No Amazon star ratings or review counts**, in prose or as structured
  `rating`/`reviews` fields. Qualitative framing is fine, the number is not.
- Affiliate links carry `rel="noopener noreferrer sponsored"` and
  `target="_blank"`, and every page with them shows `<AffiliateDisclosureBar>`.
- Never let raw Amazon feature-bullet text reach published prose. Strip `【...】`
  and `[...]` labels wherever they appear, reject ad-copy openers ("Tired of",
  "Introducing", "Experience"), and never hard-truncate a spec chip mid-word.
  Before shipping a batch, grep `data/guides/*.ts` for literal `【` and `[`:
  zero hits required.

### SEO budgets, check the number, do not eyeball it
- `metaTitle.length + 12 <= 60`.
- `120 <= metaDescription.length <= 160`.
- `guideTitle` always includes `(2026)`.
- All metadata goes through `buildMetadata()` in `lib/seo.ts`. Never build a
  `Metadata` object by hand, and never append "| ChairAdviser" yourself.

### Depth
A sentence that would read fine in any other guide of the same category is not
deep enough. Every section names real chairs from this guide's lineup and real
published numbers.
- `introParagraphs`: category framing only. No model names, no spec numbers.
- `buyingCriteria`: 5 or more, each a real paragraph with a named pick and a
  number, not a definition.
- `howWeEvaluated`: 4 to 5 category-specific methodology entries.
- `howToChoose`: 4 to 6 subsections, every table row ending at a named pick.
- Product `description`: 3 paragraphs split by `\n\n`, 8 to 10 sentences, the
  third paragraph carrying genuinely new information (assembly, upkeep, a named
  sibling comparison), not a restatement.
- `pros`/`cons`: short bullet fragments, roughly 60 to 90 characters, no label
  prefixes, at least one substantive tradeoff in `cons`.
- `faq`: 5 to 7 entries across genuinely different angles, 2 to 4 sentences each.

### Research
Every new guide gets a competitor content-gap pass before the copy is written:
search the main keyword plus "buying guide" / "how to choose" / "vs", find what
top pages get vague or wrong, and encode 2 to 4 of those findings as specific
`buyingCriteria` and `faq` entries. For a batch, research once per cluster and
apply findings selectively. Never expose the research process in the copy, and
never invent a standard or statistic to fill a gap.

### Chair-specific accuracy
- Quote a **range** where the spec is a range: seat height, seat depth, backrest
  height. A single number hides whether the chair fits the reader.
- Do not call a moulded backrest bulge "adjustable lumbar", or a free-rocking
  tilt a "locking recline".
- Say what an "ergonomic" or "4D" label actually covers on that model.
- Do not claim a durability standard (BIFMA and the like) unless the listing
  names the specific standard, and say what it covers if it does.
- Name who a chair does **not** fit. A chair sized for a 6'2" frame is a
  different purchase from one sized for 5'2".

## 5. Slugs, links, redirects
- Slugs are lowercase kebab-case.
- **Never rename a published slug without adding a 301 to `public/_redirects`.**
- Before adding `relatedGuides`, verify every target slug exists.
- Before adding a round of slugs, check them against the published set in
  `data/guides.ts` for near-duplicates: normalise by dropping `best-`, splitting
  digit+unit forms, stripping plurals and stop words, then sorting the words. A
  duplicate topic competes with our own page and wastes the writing budget.

## 6. Schema
Allowed on a guide: `Article`, `BreadcrumbList`, `ItemList` (name and url only).
Forbidden: `FAQPage` on commercial pages, `AggregateRating` from editorial
scores, `Review` claiming hands-on testing, any fake price or rating count.

## 7. Pre-commit gate
1. `npm run typecheck` clean.
2. `npm run lint` clean.
3. `npm run build` shows "Compiled successfully" and "Finished TypeScript".
4. Title has no doubled brand suffix, canonical has no trailing slash.
5. No secrets staged. `.env.local` is never committed.
