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

## 4b. What waves 1 to 5 got wrong

Every rule here was paid for once. Do not relearn them.

### A gate hit is a question, not a verdict

`asin-provenance` once flagged EXCEBET's seat range as fabricated. The listing
printed `18-7/8" to 22"` and the gate could not parse fractions. Acting on the
gate without checking the record cost a true spec and shipped a guide that told
the reader the chair publishes no seat range, which was worse than the original
flag. **Before ordering a writer to delete a figure, open the record and read
it.** Then fix the gate. A false positive that makes a writer delete a fact is
more expensive than a miss, because it converts a gap into a false statement.

Gates have been wrong in these specific ways, all now fixed, all worth
remembering as a class:
- `asin-provenance` could not read fractional specs.
- `selfcheck` scanned `relatedGuides` for prices and failed every guide linked
  to a capped sibling over a cap it does not itself name.
- `numeric-provenance` reports arithmetic on two published figures as unsourced.
  A subtraction such as "2.3 inches lower than the BestOffice" is the comparison
  the reader came for. Only a figure with no record behind it is a real hit, and
  `0 with a fabricated PRODUCT figure` is the line that matters.
- `asin-provenance` could not divide a multi-pack weight. A set of two prints
  ONE weight for the pack, so a single chair is that figure over `unitCount`.
  Wave 7 flagged three guides for "About 14.9 lb each" against a record of
  29.76 lb for two: correct arithmetic, stated as arithmetic in the prose, with
  the published pack figure sitting in `specList` exactly as it should. Three
  true specs would have been deleted. The gate now admits the per-unit weight as
  evidence, and only weight divides: a set of two is not half as tall as one
  chair. Regression over 327 guides and 1,969 products changed exactly those
  three verdicts. `numeric-provenance` raised the same three as `HARD` and
  carries the same fix; after it, 330 guides report 0 fabricated PRODUCT
  figures. **When one provenance gate is wrong about a figure, check whether
  the other one is wrong about it in the same way.**
- Neither provenance gate could read a decimal broken by a space. Amazon
  bullets print them: the Keter Solana's reads `Interior: 50. 4 in. L x 19. 7
  in. W`, so the gate saw 50 and 4 as separate numbers, found no 50.4, and
  called a figure copied straight off the record fabricated. Both gates now join
  a spaced decimal when a unit follows it. Same class as the fraction bug, and
  the same cost had it been acted on.

- `numeric-provenance` had never learned the mixed fractions that
  `asin-provenance` has expanded since the EXCEBET incident. **Keep the two
  gates in step.** When one gains a parsing rule, the other needs it.
- A bullet that runs two sentences together puts a period against the next
  figure: `...swiveling features.360 degree swivel`. The gate read `.360` as the
  decimal 0.36. Fixed by splitting a period that sits between a letter and a
  digit.
- A thousands separator splits the number: a guide writing `1,000 pounds`
  against a record's `1000 lb` was reported as attributing `000 pound` to the
  wrong chair. Fixed by stripping the separator on **both** sides, the record and
  the scanned fields. Fixing only one side does nothing.

Every gate bug so far is one shape: **the record states the figure in a form the
gate cannot parse.** Fractions, pack weights, spaced decimals. Wave 7 raised
five provenance hits across 47 guides and **all five were the gate, none the
writer.**

The last one is the cautionary half. `best-lawn-chairs-for-heavy-people` was
flagged on three heights, and the coordinator checked the two Timber Ridge
records, found 40/19/24 and 37.4/21.5/32 in the `dimensions` field, and told the
writer the figures had been swapped between siblings. They had not. The bullets
print `back height is 26 3/8", chair height is 42 1/2"` and `36 3/5 "H`, and the
writer had quoted them correctly, rounding 26.375 up to 26.4 exactly as required.
The coordinator's own grep had been written to find `24 in`, so it could not see
a fraction either.

Two rules come out of it:
- **A chair's `dimensions` field is the packaging, not the chair.** It routinely
  disagrees with the bullets, and the bullets are the specification. Finding a
  different number there is not evidence of fabrication.
- **Read the record, do not grep it for the shape you expect.** The writer was
  ordered to delete four true figures and only avoided it because it was told to
  re-read the record first and pushed back. Order the re-read, never the
  deletion, and treat a writer's pushback with a record citation as the likelier
  truth.

### A fixer edits the spec JSON, never the generated guide

`scripts/clone/specs/<slug>.json` is the source of truth, and `finish.mjs`
regenerates `data/guides/<slug>.ts` from it. `selfcheck`, `cross-dupe` and
`near-dupe` all read the spec JSON. A wave 7 editor hand-edited the `.ts` files
first, discovered this after 76 edits, and had to transport them back into the
specs with a one-off script, mangling several on the first attempt and restoring
from backups. Any agent sent to fix a dupe or provenance report must be told, in
the prompt, to edit the spec JSON and then run `finish.mjs`.

### Check the pool's drop reasons, never just the count

A thin pool and an over-filtered pool look identical in the item count. Print
`junkReason` per candidate before you trust a number. Two different failures
have both been caught this way:
- **Lost real chairs.** `fetch.mjs` did not carry `categorySlug`, so every topic
  was filtered as `office-chairs` and accent and slipper chairs were discarded
  as "wrong category". `junk.mjs` rejected `standing desk` as an accessory
  phrase, which also rejects the drafting chairs whose own titles read "Tall
  Office Chair for Standing Desk".
- **Kept things that are not chairs.** Car neck pillows passed because their
  titles say "Gaming Chair Pillow". A lineup once contained a wheel stand with
  no seat on it. **A lineup is never padded with an accessory, whatever the
  guide is about.**

Before spawning, confirm each compact file's `categorySlug` and `cluster` are
the ones you intended, and skim the kept titles of any topic whose count is
unusual in either direction.

### Adding a phrase to junk.mjs has a fixed procedure

1. Prefer the narrowest phrase that does the job. `neck pillow` would one day
   drop a real chair that ships a pillow; `car neck pillow` cannot.
2. Test the candidate against **every title the filter currently keeps**, not
   against a guess. The corpus holds roughly 1,500 kept titles. Required result:
   catches every accessory you are targeting, matches zero real chairs.
3. Diff old against new `junkReason` over the whole corpus and state the number.
   `3,682 candidates, 0 verdicts changed` is what a safe category change looks
   like.

Wave 9 added four phrases this way: `cup holder replacement`, `cushion only`,
`without chair` and `replacement frame`. A home theater pool had kept five Raffel
Systems cup holder modules, whose titles open "Power Recliner ... Theater Cup
Holder", and a papasan pool had kept four cushions and a bare frame sold without
a chair. Note which phrases were rejected as too wide: `with cup holder` is a
real recliner feature and a wave 9 slug is `best-recliner-with-cup-holder`, and
`cushion` alone is a real chair's upholstery. Result: **8,800 candidates, 23
verdicts changed, every one an accessory or a spare part, zero real chairs.**

These two pools are the warning that a junk profile tuned on office and patio
chairs does not cover a new category. Recliners bring powered sub-assemblies,
and a module whose title names the chair it fits reads exactly like the chair.
**When a wave opens a category the filter has not seen, read the kept titles of
every pool in it before spawning, not just the thin ones.** Both of these pools
passed the item-count check comfortably.

A second wave 9 pass added `5 pin`, `5-pin`, `hand control`, `remote
replacement`, `remote only`, `handset`, `reading pillow`, `tv tray` and `pull out
bed`, after a writer reported six replacement remotes, a linear actuator, a bed
pillow and a TV tray surviving in its pools. 8,824 candidates, 17 verdicts
changed, all accessories. Note that **both hyphenations are needed**: `norm()`
collapses whitespace and leaves hyphens alone, so `5 pin` misses `5-Pin`.

**The rejected candidates are the more useful half of that pass.** Each of these
was tested and thrown out because it matched real chairs:
- `tray table` matched **5 real home theater seats**, which all advertise one.
- `sleeper chair` matched a GIANTEX oversized accent chair and a Winzoo chaise
  lounge.
- `chair bed` matched a VINGLI chaise lounge sold as a "Cloud Couch Sleeper Sofa
  Chair Bed".
- `pillow for bed` matched a VINGLI accent armchair and LSSPAID accent chairs,
  whose bullets mention a pillow.
- `with cup holder` is a real recliner feature, and `cushion` alone is a real
  chair's upholstery.

The pattern: **a phrase naming a thing the chair HAS, or a thing it converts
into, always matches real chairs. A phrase naming a connector spec, a pin count,
or "only" and "without" never does.** Reach for the second kind.

### A thin pool usually deserves one retry before a skip

Fresh keywords rescued `best-gaming-chair-with-neck-pillow` from 2 items to 17
and `best-quiet-gaming-chair` from 1 to 9. Stage A costs no AI tokens, so retry
before skipping. Skip when the keyword's SERP is genuinely not seating:
`best-gaming-chair-for-hardwood-floors` returned 24 mats and caster sets against
2 chairs across two keyword attempts. Record every skip with its reason.

### Writers template sentences, and only the coordinator can see it

`selfcheck` reads one guide, so a writer can pass every per-slug check and still
put one sentence on twenty-two pages. One wave came back with 35 cross-dupe
sentences and 296 near-dupe pairs, of which six template sentences accounted for
most of the count: the Comfort Score disclosure on 17 pages, the BIFMA scope on
12, a tilt-pivot fix on 8.

- **The Comfort Score disclosure is written per guide, around that guide's own
  axes.** It is not boilerplate. Ninety published guides each word it
  differently and a new guide joins them.
- A standard's scope is the same standard everywhere, which the project accepts,
  but anchor each statement of it to the chair in *that* guide that does or does
  not name a number.
- **Never let a writer fix a dupe report with a script.** A script that swaps
  nouns is what produces near-duplicates. Send the report back; the writer still
  holds the context and a coordinator rewrite is dearer and worse.
- The guide appearing in the most pairs is the one that borrowed hardest from
  its siblings. Name it to the writer and have it reread that guide first.

### The portable closer

A sentence that is true, useful, and names no chair and no number fits any guide
and belongs to none. It passes the writer's own `cross-dupe` run and collides
with a page from another wave. Wave 6 shipped four, including "Prices move, so
the cap is a ceiling and not a quote" and "Assembly takes about 15 minutes with
no extra tools". They appear in `howWeEvaluated`, `howToChoose` notes,
`maintenance`, FAQ answers and closing lines. The published-set `cross-dupe` run
is the only thing that catches them, which is why that run is not optional.

### The template frame, the failure the dupe gates are blind to

`cross-dupe` needs two sentences identical. `near-dupe` needs them about 90
percent similar. A writer told never to reuse a sentence satisfies both by
swapping one or two nouns per page. What survives is one sentence **skeleton**
across dozens of pages, every instance unique as a string, and both gates
silent. This is the portable closer's older and larger sibling: the closer is a
sentence that fits any guide, and the frame is a sentence *shape* that does.

`scripts/clone/template-frame.mjs` measures it. It reads the spec JSON rather
than the built `.ts` so field names cannot pollute the count, drops the fields
that hold names and labels, blanks every number and every capitalised word over
two letters, and counts how many guides share each remaining 6-word skeleton.

Wave 10 ran it over the whole published set for the first time and found:

| guides | skeleton |
| --- | --- |
| 196 of 486 | "they are editorial rankings with no laboratory number under them" |
| 68 | "it does not suit a sitter who wants ..." |
| 44 | "cracks at the seat front edge" |
| 44 | "wipes clean with a damp cloth" |
| 21 | "... save money in specific places" |

**The first line is the Comfort Score disclosure**, the one piece of wording this
file calls absolutely non-negotiable and never boilerplate. Two fifths of the
site shared a single frame for it. The second is the excluded-sitter sentence,
which this file requires in every description: the requirement was met and then
satisfied with one shape.

Two lessons, both costly to relearn:
- **A rule that mandates a sentence invites a template for it.** Every time this
  file adds a required sentence, write the variation requirement next to it, or
  the next wave satisfies the rule with one skeleton.
- **Run `template-frame.mjs` before registering, at threshold 4 over the wave's
  own list.** Nothing should exceed 3. Then run it over the whole set to watch
  the backlog, which `cross-dupe` at any threshold will never show you.

**Outstanding backlog**: after wave 10 is fixed, roughly 157 published guides
still share the Comfort Score frame and the other frames above. Clearing that is
its own job, needs a fixer per cluster, and is not part of running a wave.

### Four gates no writer can run on itself

Run all four before registering, and send the reports back to the writer:

```bash
node scripts/clone/cross-dupe.mjs <wave list> 45 2     # must reach zero
node scripts/clone/near-dupe.mjs  <wave list> 0.9      # will not reach zero
node scripts/clone/asin-provenance.mjs <wave list>     # must reach zero
node scripts/clone/numeric-provenance.mjs <wave list>  # 0 fabricated PRODUCT figures
```

Then run `cross-dupe` again over **every published slug**, not just the wave.
Writers cannot see the published set, and that run has twice found a new guide
reusing a sentence from a page shipped months earlier. Build the list with
`ls data/guides/*.ts`.

`lineup-overlap.mjs` reads the specs, so run it **before** registering rather
than discovering a 4-of-6 pair afterwards.

### A pool can be exhausted, and the fix is Stage A, not a swap

When two published guides shared 4 of 6 picks, the obvious fix failed: 16 of the
17 candidates in that topic's pool already sat in another lineup and the 17th
was off topic. A fresh `search.mjs` on three new keywords took the pool to 32
and freed 11 candidates. **Check a candidate against every published spec, not
just against the sibling you are fixing.**

Where one chair legitimately appears in several guides, each guide must give its
own reason for ranking it, because each guide ranks it on a different axis.

### Audit topic families yourself, semantically

`wave.mjs` family() strips only a price cap and a cheap/budget prefix, so it
splits families it cannot see. It put `best-big-and-tall-gaming-chair` with one
writer and `-for-300-lbs`, `-for-heavy-people`, `-for-tall-people` and
`-for-6-5-tall` with the other, and separated `best-mesh-gaming-chair` from its
two capped siblings. Read both lists before spawning and move slugs until every
family sits with one writer. A split family produces two lineups arguing the
same thing in the same words.

Within one writer's list, give each sibling an axis it owns and say so in the
brief: height for tall, height and width together for big-and-tall, capacity and
frame for 300 lbs, leg length for short, whole-frame scale for petite.

### Dedupe against the published set catches what word overlap misses

Normalising and sorting words finds `best-white-gaming-chair` against the
published `best-white-gaming-chairs`. It does not find
`best-gaming-chair-with-massage` against `best-vibrating-gaming-chair`, which is
the same topic in different words. **Read the published slug list for the
category by eye as well.** Where the owner elects to keep a close pair, brief
the writer on the exact angle each page owns and state what the published
sibling already argues, so the new page cannot repeat it.

### Word budget: the gate counts lower than you do

Writers keep drafting descriptions at 11 to 14 sentences against a cap of 10,
trimming with a script, falling through the 4,200 floor and padding back. That
cycle cost about three `finish.mjs` rounds per article across two waves and was
the largest avoidable cost of wave 5.

- Tell writers **9 sentences** per description, not 10. The gate counts every
  period followed by whitespace.
- The gate's word count runs roughly 600 below a naive count. Aim near 5,300
  naive words to land safely inside 4,200 to 6,000.
- **Never trim by dropping the shortest sentences.** That pass deleted the "who
  this chair does not fit" sentence from several picks, and a `cons` bullet does
  not discharge that requirement. Wave 8 proved the cost twice over: the writer
  that admitted using a script to drop sentences left **35 of its 155 products**
  with no excluded-sitter sentence, against **1 of 144** for the writer that
  trimmed by hand. That ratio is how you detect a script after the fact, and no
  gate reports it. **Audit it yourself before registering.** Match on a broad set
  of shapes, not one: "does not suit", "wrong chair for", "should choose the",
  "a poor choice for", "sitters over about six foot two will find", "hard to
  leave for stiff hips". A narrow pattern first reported 120 of 299 products
  missing the sentence, and reading the flagged descriptions showed almost all of
  them had it in words the pattern did not cover. Acting on that first number
  would have ordered 120 sound sentences rewritten. Trim by replacing the least specific sentence,
  the one that would read fine in any guide.
- A guide that lands within about 30 words of either limit is brittle: the next
  edit breaks its own gate. Flag it rather than leave it at the edge.

### Figures: round up or keep the decimal

Writers truncate downward, turning a recorded 104.72 pounds into "104 Pounds"
and 21.61 into "21 Pounds". Both understate the product and both trip
`asin-provenance`. Quote the decimal or round up. The habit is systemic rather
than occasional: one wave carried seven of them across 21 guides, so when you
find one, have the writer scan every product's own fields against its record
weight instead of fixing only the ones the gate named.

### The provenance gates only see numbers

`asin-provenance` and `numeric-provenance` compare figures. A claim with no
digit in it is invisible to both, so a standard, a certification, a material or
a mechanism can be lifted from a sibling chair's record and ship unflagged. One
wave attributed "BIFMA certified" to a chair whose record says no such thing,
carried in alongside a capacity figure the gate did catch.

`asin-provenance` also scans only `name`, the `specs` chips and `specList`, and
deliberately not the `description`. That carve-out is correct, because a
description legitimately names other chairs, but it leaves a real blind spot: **a
figure attributed to a named sibling inside a description is checked by nothing.**
Wave 8 shipped "the MAXYOYO's 350 pound rating" where that MAXYOYO prints no
capacity at all, and the writer found it by hand after being sent back for an
unrelated fix. When a writer compares two chairs by number in prose, the
comparison chair's figure needs the same check as the subject's.

So when a gate flags one figure on a product, treat the whole product entry as
suspect and have the writer re-read that chair's record end to end. And when
auditing by hand, check the non-numeric claims: a named standard, a named
certifying body, the upholstery type, and whether a recline is described as
locking. Those are the claims a reader acts on and no script defends them.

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
