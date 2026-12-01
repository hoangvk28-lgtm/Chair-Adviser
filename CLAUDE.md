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

### Voice: write as a chair specialist, not as a document reviewer

The byline is a person who fits chairs to bodies for a living and has taken
hundreds apart. Write in that voice. The reader wants a verdict from someone who
knows what a 16.7 inch seat pan does to a six-footer's thighs, not a summary of
what a product page says about itself.

**Never narrate the sourcing.** These phrases are banned from published copy:

> the listing says / the listing does not support / according to the listing /
> published specs / the manufacturer claims / the spec sheet / per the listing /
> the product page / based on buyer feedback

They are how we work, not what we publish. The reader did not ask where we got
the number, and saying it in every paragraph reads as a liability notice.

**Assert the mechanism, attribute only the contested claim.** A specification is
just a fact: write "the seat drops to 17.2 inches" and move on. Attribute only
when you are about to dispute something, and then name the brand, not the
document: "CAPOT says lower back pressure drops 50 percent. There is no test
behind that number, so ignore it and buy the chair for its eight lumbar stops."

**Lead with the consequence, not the figure.** Specifications are evidence for a
judgement, never the judgement itself.

- Weak: "The seat depth is 16.7 inches, the shallowest here."
- Right: "At 16.7 inches the pan ends well behind a tall sitter's knee, so your
  thighs carry their own weight all afternoon. Shorter legs will love it."

**Write the sentence only this guide could contain.** Name the chair, give the
number, say who it fails. "Good lumbar support matters" belongs in no guide.

### Honesty, and where the voice stops

Confidence about mechanics is expertise. Claiming contact with a specific unit
is fabrication. The line is absolute:

- **Never** write "we tested", "we tried", "in our lab", "we measured", "I sat
  in", "after a week in this chair", "on our test rig", or any sentence that
  puts us or the author in a named chair.
- **Do** write with authority about how a mechanism behaves, what a dimension
  means for a body, and how a chair will age. That knowledge is real and needs
  no hedge.
- Say "we evaluated" or "we researched" **once at most**, in `howWeEvaluated`,
  where the reader is explicitly asking about method. Never in product copy.
- Scores are editorial Comfort Scores, never lab measurements.
- Never fabricate a statistic, standard or certification.
- When a brand's claim is unsupported, say so in your own voice and name the
  brand: not "the listing does not support this" but "that figure has no test
  behind it". Then say what to judge the chair on instead.
- Never imply a warranty, certification or capacity we have not seen stated.
  Silence is better than a hedge sentence about documentation.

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

## 4a. AI writer batches

Full procedure in `docs/AGENT-WRITER-PLAYBOOK.md`. Writers read only
`docs/BEST-GUIDE-BRIEF-LEAN.md`, never this file.

- Writers are Sonnet sub-agents. Max ~25 articles per agent; 26-50 = 2 agents in
  parallel; over 50 = waves of 2. Never 3+ at once, and never agents of 5 to 10
  articles. Under about 4 topics, write them in the main session: one agent's
  startup is most of the cost of the round.
- Split by topic cluster, never alphabetically. Sibling topics of one body type
  or one price cap stay with one agent so lineups and sentences stay distinct.
  Separate skip files per agent (skip-a / skip-b).
- The coordinator does dedupe against the published set, the data fetch, the
  prefilter and the per-cluster research BEFORE spawning writers. Writers never
  register, build, commit or push.
- The lean brief must carry per-section word budgets summing to ~10% above the
  floor, and a ~5-tool-calls-per-article budget. ChairAdviser's floor is 4,200
  words and its ceiling is 6,000.
- Resume a stopped writer while its context is under ~150k; otherwise hand the
  rest to a fresh agent with the previous writer's lessons pasted in.
- Report tool calls per article and first-draft words, not just raw tokens:
  cached context re-reads are billed at about a tenth of the price.
- Push only after the owner approves the local preview.

### Stage A, the zero-AI-token data step
```bash
git pull
node scripts/clone/fetch.mjs scripts/clone/topics.json   # Amazon Creators API
node scripts/clone/compact.mjs --all                     # drops accessories via junk.mjs
node scripts/clone/prefilter.mjs 4                        # skips topics with under 4 real chairs
```
Credentials in `.env.local` (gitignored): `AMAZON_CREATORS_CREDENTIAL_ID`,
`AMAZON_CREATORS_SECRET`, `AMAZON_CREATORS_VERSION=3.1`, `AMAZON_PARTNER_TAG`
(the Associates account that issued the credentials) and `SITE_AMAZON_TAG`
(the tag written into published links). The two tags differ on purpose. If
`.compact.json` files already exist for the round, do not re-run Stage A.

Then eyeball per-slug item counts and titles. Skip any topic with fewer than 4
distinct real on-topic chairs, and never pad a lineup with accessories.
`scripts/clone/junk.mjs` is the single filter shared by compact and prefilter:
phrase based only, and test any new term against a real product title first,
because "lumbar support office chair" is a chair and "lumbar support pillow" is
not.

A writer finishes a slug with `node scripts/clone/finish.mjs <slug>`, which
fills the product data, runs `selfcheck.mjs` and builds the guide file.

Before registering, the coordinator runs the check no writer can run on itself:

```bash
node scripts/clone/cross-dupe.mjs scripts/clone/list-b<N>-<W>.txt 45 2
node scripts/clone/near-dupe.mjs  scripts/clone/list-b<N>-<W>.txt 0.9
```

`selfcheck.mjs` only ever reads one guide, so a writer can pass every per-slug
check and still put the same sentence on every page in its list. `cross-dupe`
must reach zero. `near-dupe` catches the same sentence with one noun swapped,
which is what a writer produces if it fixes `cross-dupe` with a script, and it
will not reach zero: two chairs really can both assemble in fifteen minutes, and
a standard's scope is the same standard in every guide. Require the writer to
say which near-duplicates it kept and why.

Send both reports back to the writer. Never hand-rewrite them yourself: the
writer still holds the context for every guide in its list, and a coordinator
rewrite is both dearer and worse.

The coordinator then registers, links, runs typecheck, lint and build, checks
sibling lineups do not share 4 or more of 6 picks, and commits.

---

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
5. Voice gate, zero hits required in `data/guides/*.ts`:
   ```bash
   grep -oiE "the listing|according to the listing|per the listing|published spec|the manufacturer claims|the spec sheet|based on buyer feedback|we tested|we tried|in our lab|we measured|I sat in|on our test rig" data/guides/*.ts
   ```
   One `we evaluated` or `we researched` inside `howWeEvaluated` is allowed.
   Telling the reader what to look for on a product page they are browsing is
   fine. The ban is on narrating where *we* got a number.
6. No secrets staged. `.env.local` is never committed.
