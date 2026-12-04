# Wave state, handoff note

Written 2026-12-02, 5:27 PM Asia/Bangkok. Read this first when resuming.

To resume, say: **"đọc docs/WAVE-STATE.md và tiếp tục"**.

> **Never quote this file's push state back to anybody.** It has been wrong
> twice, and on 2026-12-04 a session repeated it to the owner instead of
> checking. The push state lives in git and nowhere else:
>
> ```bash
> git fetch origin && git log --oneline @{u}..HEAD   # empty means nothing to push
> ```
>
> Everything below is a record of what happened, not a statement about what is
> live now. Treat every line as stale until git says otherwise.

## Where things stand

Last verified 2026-12-04 by `git fetch` plus `git log @{u}..HEAD`.

| | |
| --- | --- |
| Published and committed | 491 `best-` roundups, 91 informational, 582 guides total |
| Push state | `HEAD` and `origin/main` both at `eaba924`. **Nothing is unpushed.** Waves 5 to 11 and the affiliate-tag change are all live. |
| Affiliate tag | `chairadviser-amz-20` is live, in all 3,023 link occurrences. The only `chairadviser-20` left in the tree is a comment in `lib/brand.ts` explaining the change. |
| Wave 12 | **committed locally, not pushed.** 100 guides, 682 total. Awaiting the owner's preview. |
| Pool | refilled on 2026-12-04 by `scripts/clone/plan-w12.mjs`. |

### The history of this table being wrong, because the pattern repeats
1. It claimed waves 5 and 6 were unpushed when they were not.
2. It then claimed waves 5 to 10 were unpushed, corrected to four commits.
3. On 2026-12-04 all four of those were already pushed by a peer session, and a
   session read this file, told the owner that revenue-affecting work was still
   sitting unpushed, and was corrected by the owner.

Each time the file was written truthfully and then the world moved. A peer
session commits to this repo, so **any claim here about what is pushed has a
shelf life of hours.** That is why the command above sits before the table.

Final site size when waves 6 to 11 land: **494 `best-` roundups**.

## Wave 6, the immediate job

46 topics, lists `scripts/clone/list-w6-A.txt` (21) and `-B.txt` (25).

- **Writer A** returned with `cross-dupe` at 67 shared sentences and `near-dupe`
  at 115 pairs, and admitted it stopped before the x2 tail. It has been sent the
  reports and is working. Reports are at `scratchpad/w6A-cross.txt` and
  `scratchpad/w6A-near.txt`. Its provenance was clean: 0 on 126 products.
  The six guides carrying most of the 67 are back-pain-under-300 (15),
  leather-under-500 (15), mesh-under-300 (12), leather-under-200 (12),
  mesh-under-150 (9), leather-under-300 (9).
- **Writer B** had not reported when this note was written. 25 use-case slugs.

When both come back clean, the registration sequence is:

```bash
cat scripts/clone/list-w6-A.txt scripts/clone/list-w6-B.txt > scripts/clone/list-w6-all.txt
for s in $(cat scripts/clone/list-w6-all.txt); do node scripts/clone/selfcheck.mjs $s; done
node scripts/clone/cross-dupe.mjs scripts/clone/list-w6-all.txt 45 2        # must be 0
node scripts/clone/near-dupe.mjs  scripts/clone/list-w6-all.txt 0.9
node scripts/clone/asin-provenance.mjs    scripts/clone/list-w6-all.txt     # must be 0
node scripts/clone/numeric-provenance.mjs scripts/clone/list-w6-all.txt     # 0 fabricated PRODUCT
for s in $(cat scripts/clone/list-w6-all.txt); do
  node scripts/register-dynamic-guide.mjs $s; node scripts/register-new-guides.mjs $s; done
node scripts/clone/relink.mjs scripts/clone/list-w6-all.txt     # ONLY this list, never all guides
node scripts/clone/lineup-overlap.mjs
ls data/guides/*.ts | sed 's|data/guides/||;s|\.ts$||' > /tmp/all.txt
node scripts/clone/cross-dupe.mjs /tmp/all.txt 45 2             # the published-set run
npm run typecheck && npm run lint && npm run build
node scripts/clone/page-compliance.mjs
```

**Never run `relink.mjs` over every guide.** Doing that once replaced the
hand-chosen related links on 282 published guides with a mechanical colour list,
and it had to be reverted from HEAD. Pass only the wave's own list.

## Waves 7 to 11, prepared and audited

`node scripts/clone/wave-audit.mjs 7 8 9 10 11` reports **0 problems**: no
dedupe collision at 0.85 against anything on disk or in another wave, and no
family split across writers.

| Wave | A | B | Total | Category |
| --- | --- | --- | --- | --- |
| 7 | 20 | 27 | 47 | office-chairs tail + outdoor-patio |
| 8 | 23 | 27 | 50 | outdoor-patio + recliners-lounge |
| 9 | 19 | 27 | 46 | recliners-lounge |
| 10 | 24 | 27 | 51 | recliners-lounge + seating-accessories |
| 11 | 5 | 0 | 5 | seating-accessories |

**Wave 11 is 5 topics.** The playbook says under about 4 topics should be written
in the main session because one agent's startup is most of the cost of a round.
Decide then: either write those 5 in the main session or fold them into wave 10.

Three topics were dropped before Stage A, recorded in `source-index.json` with a
`skipReason`: `best-slipper-chair`, `best-recliner-for-back-pain` and
`best-recliner-for-sleeping`. All three are singular forms of guides batch 11
already published under the legacy plural slug. **Unlike the office caps, these
were NOT renamed:** there is no cross-category convention pulling toward the
singular here and the published plural reads naturally, so keeping what is
published avoided a redirect hop and a re-registration. Reversible if the owner
prefers the other direction.

## Research files

Written and ready: `budget-caps.md`, `use-case.md` (has a wave 6 section below
the batch 2 section), `gaming-fit.md`, `gaming-platform.md`, `patio-core.md`,
`patio-budget.md`, plus the three `legacy-*.md` files.

**All eight files for waves 7 to 11 are now written**: `patio-core.md`,
`patio-budget.md`, `patio-use.md`, `lounge-seating.md`, `recliner-core.md`,
`recliner-budget.md`, `recliner-fit.md`, `accessories.md`. No research remains
before spawning any wave 7 to 11 writer.

Key findings kept here as well, in case a file is lost:

- **Recliners.** Power needs an outlet within a few feet and is heavier than
  manual because of motor, transformer and reinforced frame. Fewer electrical
  parts does NOT make every manual chair more durable. A power recliner
  positions; a power lift chair assists standing. Standard recliners need
  roughly 12 to 18 inches behind, wall-huggers as little as 3 to 6, lift chairs
  13 to 28, and 30 to 36 inches in front for the footrest. A chair 38 inches
  deep upright can be 66 to 70 inches long fully reclined, which is the figure
  buyers never check. Heavy-duty lift models reach 500 lb. No source addressed
  upholstery wear, so do not invent one.
- **Accessories.** Foam density is the one real spec: about 4 lb/ft3 is the
  threshold for a lumbar pillow and the best predictor of whether it still works
  in a year, and higher density trades initial plushness for life. Memory foam
  contours and traps heat; gel-infused is the alternative. Seat cushions at 3 to
  4 lb density last 2 to 3 years, washable-cover models longer. Fit test: the
  pillow must fill the gap without pushing you forward. Nothing was found on
  footrests or caster replacement, so those need their own search.
- **Accessories category is in scope.** `data/categories.ts` has
  `seating-accessories` and `junk.mjs` has a profile for it that filters
  nothing, because the accessory IS the product there. These guides need
  `categorySlug: "seating-accessories"` or the filter will reject every pick.
  The batch 11 decision to skip accessory topics was about restoring legacy
  URLs, not about the category.

## Pipeline gotchas that have already bitten, with fixes in place

- `fetch.mjs` and `fetch-list.mjs` now carry `categorySlug`, `cluster` and
  `junkProfile`. Both were missing fields and silently filtered every topic as
  `office-chairs`.
- Drafting chair topics need `junkProfile: "standing-desk-chairs"`, because
  those chairs title themselves "for Standing Desk" and the office profile
  rejects that phrase as an accessory. Wave 6's three drafting slugs went from
  4, 4 and 10 real items to 14, 17 and 17 once the profile was set. **Check any
  outdoor or accessory topic whose pool looks thin for the same class of bug by
  printing `junkReason` per candidate.**
- `relink.mjs` title regex and escaping were fixed for titles containing an inch
  mark. `asin-provenance.mjs` now expands mixed fractions. `selfcheck.mjs` no
  longer scans `relatedGuides` for price figures.

## Standing instructions from the owner

- Address the user as "Cậu".
- Run continuously without stopping to ask; the owner authorised autonomous
  operation for waves 7 to 15, and the pool ends at wave 11.
- Push only after the owner approves a local preview. Wave 5 is committed and
  unpushed.
- Outstanding question the owner has not answered: whether `NEXT_PUBLIC_GA_ID`
  in `.env.local` and on Cloudflare Pages shares a GA4 property with their
  Machinefanatic site. Clarity was already separated.
- Lessons from waves 1 to 5 are in CLAUDE.md section 4b, with the writer-facing
  half in `docs/BEST-GUIDE-BRIEF-LEAN.md`, because writers never read CLAUDE.md.

## Accessories: one thing that will break the wave if missed

The 32 `accessories` slugs invert the site's usual rule. Everywhere else an
accessory is the thing to reject; there the accessory IS the product. Those
guides must carry `categorySlug: "seating-accessories"`, whose filter rejects
nothing by phrase, because every phrase on the reject list names the product
being ranked. If a pool for a cushion or mat topic comes back near zero, that is
the cause.

## Spawn prompt pattern that has worked

Each writer prompt that produced clean output contained, in this order: read the
lean brief and ONLY that; the list file path; what the coordinator already did
(Stage A, research, prefilter) with an explicit do-not-repeat; the cluster to
research-file mapping with "read once, skip the web research and the competitor
scan"; the one constraint or rung each guide owns, named per slug; the pairs that
will converge and how to split them; then the rules that fail builds, with the
wave 5 and 6 failures named concretely (9 sentences not 10, never trim with a
script, never reuse a sentence, round up never truncate, the gates only see
digits, a pick must be something a person sits on); then do-not-register; then
the report format.

Writers that were told WHICH guide borrowed hardest from its siblings fixed the
dupe tail in one round. Writer A of wave 6 needed two rounds because the first
report did not name them.

## Updates, 5:45 PM

- **Wave 6 is written and gated clean**: 46 guides, selfcheck 0 fails, cross-dupe
  0, near-dupe 5, provenance 0 on 276 products, voice and dash and bracket 0.
  Registered and relinked, `data/guides.ts` at 382 total and 292 best.
  NOT yet committed, because `lineup-overlap` then found two pairs sharing 4 of 6
  picks and writer B is fixing them:
  - `best-computer-chair` vs the published `best-gaming-chair`
  - `best-executive-office-chair-under-500` vs `best-budget-big-and-tall-office-chair`
  Both pools were exhausted, so the executive pool was widened with a fresh
  `search.mjs` on two keywords and now holds 29 items with 9 free and under cap.
- **Two more junk.mjs phrases added**, same procedure as before: `folding bed`
  and `gas strut`. A recliner price-cap search returned 800 mm sofa-bed gas
  struts because the listing matched the number, and the filter kept them. The
  phrase `lift mechanism` was deliberately NOT used, because a real power lift
  chair can say it. Verified: caught all 4 hardware listings and 0 of the 3,073
  real chairs; regression over 8,409 candidates changed exactly those 4 verdicts.
- **`best-recliner-under-800` rescued** from 3 real items to 23 with three fresh
  keywords. Worth watching for the same number-matching problem on any other
  price-cap slug whose cap could read as a millimetre or an inch figure.
- **Waves 7, 8, 9 Stage A complete and pool-checked.** Thin but usable:
  `best-folding-adirondack-chairs` 6 items, `best-fire-pit-chairs` 7. Everything
  else is 8 or more. Wave 7 clusters: A has budget-caps, patio-budget, use-case;
  B has patio-budget and patio-core. All research files exist, so wave 7 can be
  spawned the moment wave 6 is committed.
- Stage A for wave 10 was at 43/51 at 5:45 PM, then wave 11's 5 topics remain.

## Updates, 6:00 PM

- **Wave 6 committed as `73f779c`.** 46 guides, site now 292 best roundups and
  382 guides. Waves 5 and 6 were committed locally and unpushed WHEN THIS LINE
  WAS WRITTEN. Both are long since pushed.
- **Wave 7 writers spawned**, lists `list-w7-A.txt` (20) and `-B.txt` (27).
  A covers use-case, patio-budget and two budget-caps; B covers patio-core and
  patio-budget. Outdoor is a new category for the site.
- **New failure mode recorded in CLAUDE.md 4b and the brief: the portable
  closer.** A sentence that is true, useful, and names no chair and no number
  fits any guide and belongs to none. It passes the writer's own cross-dupe run
  and collides with a page from another wave. Wave 6 shipped four, two of them
  against committed wave 5 guides; the writers then found eleven more at lower
  thresholds. **Only the published-set cross-dupe run catches these, so that run
  is mandatory before every commit.**
- Both wave 6 writers, when told to scan for the pattern themselves, ran the
  site-wide check at 22 to 30 characters and cleared it. Worth asking wave 7 to
  do the same unprompted; the prompts now include the instruction.

## Remaining sequence after wave 7

For each of waves 8, 9, 10:

1. Spawn two writers from `list-w<N>-A.txt` and `-B.txt`, using the prompt
   pattern above and the cluster to research-file mapping.
2. When both report: selfcheck, cross-dupe on the wave list, near-dupe,
   asin-provenance, numeric-provenance.
3. Register, then `relink.mjs` with ONLY that wave's list, then
   `lineup-overlap.mjs`, which needs registration to be meaningful.
4. `cross-dupe` over every slug on disk. Expect portable closers here.
5. typecheck, lint, build, page-compliance, then commit.

Wave 11 is 5 topics in `accessories`. Write them in the main session or fold
them into wave 10.

When wave 11 lands the pool is empty and the site has 494 best roundups. Going
further needs new keyword research to refill `source-index.json`, which is a
different job from running a wave.


## Updates, 2026-12-03 (session chairadviser-5d)

Wave 7 was found half written: both writers of the previous session died mid
list. Writer A finished 18 of 20, writer B 17 of 27. 35 guide files on disk,
unregistered and uncommitted, 12 slugs missing.

- All 35 pass `selfcheck` with zero fails.
- `cross-dupe` 8 shared sentences, `near-dupe` 204 pairs at 0.9, and the tail is
  entirely writer A's ten price-cap guides: each capped pair wrote itself twice.
  The portable closer "Prices move, so the cap is a reference line and not a
  quote" is on six pages, with a wave 6 variant already published.
- `asin-provenance` flagged 3 guides. **All three were gate bugs, not writer
  errors**: a multi-pack prints one weight for the pack, so "About 14.9 lb each"
  against a record of 29.76 lb for two is correct arithmetic, and the prose
  already stated it as arithmetic with the pack figure in `specList`. The gate
  now divides by `unitCount` for weight only. Recorded in CLAUDE.md 4b.
  Regression: 327 guides, 1,969 products, exactly 3 verdicts changed.
- Two agents are running: one writing the 12 remaining slugs, one rewriting the
  dupe tail across 15 guides. Lists are `scratchpad/w7-todo.txt` and
  `scratchpad/w7-fix.txt` in this session's scratchpad.

### Stage A retries done this session, zero AI tokens
- `best-folding-adirondack-chairs` 6 items to 18, two fresh keywords. It was
  below the five-pick floor once near-identical KINGYES entries are discounted.
- `best-fire-pit-chairs` 7 items to 20, two fresh keywords.
- Every topic in waves 8 to 11 now holds 8 or more real items.

### Wave 8 lists rebalanced by hand
`wave.mjs` family() split two families it cannot see, exactly as CLAUDE.md
warns. Originals kept as `list-w8-A.orig.txt` and `-B.orig.txt`.
- The `best-patio-chairs-for-X` fit family was spread across both writers:
  tall-people and with-ottoman with A, small-balcony, heavy-people,
  windy-areas, with-cushions, weather-resistant and outdoor-chairs-for-seniors
  with B. The whole patio-chairs family now sits with A.
- The glider family was split: `best-patio-glider-chairs` with A and
  `best-glider-chair` with B. Both now with B.
- Compensating moves to B: porch, sunroom, tanning, which are venue topics
  closer to B's portable outdoor set than to the patio-chairs family.
- New split is A 26 (patio-chairs mega family, patio-dining, materials, caps,
  fit, zero-gravity) and B 24 (accent and indoor lounge family with its five
  caps, plus beach, camping, deck, porch, bistro, poolside, fire pit, sunroom,
  tanning). Same 50 topics, verified set-identical to the originals.

### Cross-wave briefs wave 8 writers will need
Wave 7 publishes the capped or outdoor sibling of four wave 8 parents, and
writers cannot see the published set:
- `best-camping-chairs` and `best-beach-chairs` (w8 B) against wave 7's
  `-under-50` and `-under-100` pages.
- `best-egg-chair` (w8 B) against wave 7's `best-hanging-egg-chair-outdoor`,
  `-under-300` and `-under-500`.
- `best-chaise-lounge-chair` (w8 B) against wave 7's `best-chaise-lounge-outdoor`
  and `best-outdoor-chaise-lounge-with-wheels`.
- `best-zero-gravity-chairs` and `-under-100` (w8 A) against wave 7's
  `best-zero-gravity-chair-under-150`, `-under-200` and
  `best-oversized-zero-gravity-chair`.
State what each published sibling already argues, or the new page repeats it.


## Wave 7 is committed. 47 guides, 429 best roundups.

Written 2026-12-03. Wave 7 was resumed from a half-written state and closed in
this session: 18 + 17 guides inherited from two dead writers, 12 written fresh,
and the cross-guide tail cleared by two fixer agents.

Final gate state over the 47:

| Gate | Result |
| --- | --- |
| `selfcheck` | 47 pass |
| `cross-dupe` 45 and 25, wave list | 0 and 0 |
| `cross-dupe` 45, all 429 slugs | 0 |
| `cross-dupe` 30, all 429 slugs | 321 blocks, **0 involving wave 7** |
| `near-dupe` 0.9 | 2 pairs, both defended |
| `asin-provenance` | 0 on 279 products |
| `numeric-provenance` | 0 fabricated PRODUCT figures |
| `lineup-overlap` | 0 pairs sharing 4+ picks, 339 guides |
| voice grep, all guides | 0 |
| dashes, brackets | 0 |
| SEO budgets | 0 violations, tightest metaTitle 57 of 60 |
| `relatedGuides` targets | 0 broken, 0 self-links |
| typecheck, lint | clean |
| build | "Compiled successfully" and "Finished TypeScript" both present |
| `page-compliance` | 436 pages, 0 issues |

`data/guides.ts` went 383 to 430 and `relink.mjs` was run on the wave list only,
which modified zero tracked guide files. Word counts run 4,281 to 5,051.

**The 321 `cross-dupe` blocks at threshold 30 are a real backlog among pages
published in earlier waves.** None involves wave 7. Clearing it is its own job
and needs the writers who hold those guides, or a fixer per cluster.

### All five provenance hits this wave were the gate, none the writer

Three gate bugs were found and fixed, all the same shape: the record states the
figure in a form the gate cannot parse.
- Multi-pack weight divided by `unitCount` (both gates).
- Decimal broken by a space, as Amazon bullets print it (both gates).
- Mixed fractions in `numeric-provenance`, which `asin-provenance` had expanded
  since the EXCEBET incident and this gate had never learned.

The last one is recorded in CLAUDE.md 4b as a coordinator failure, not a writer
one. The coordinator read the `dimensions` field, found 40/19/24 where the guide
said 42.5/26.4, and told the writer three figures had been swapped between two
Timber Ridge siblings. The bullets print `back height is 26 3/8", chair height
is 42 1/2"`. The writer had quoted them correctly and rounded up as required. It
pushed back with the record and was right. **A chair's `dimensions` field is the
packaging, not the chair.**

### Wave 8 is ready to spawn

Lists are rebalanced by hand (see the previous section), A 26 and B 24, every
topic 8+ real items, every research file written. The cross-wave briefs wave 8
writers need are listed in the previous section and must go into the prompts,
since wave 7 publishes the capped or outdoor sibling of four wave 8 parents.

Two prompt additions earned this wave:
- Tell a fixer agent to **edit the spec JSON and run `finish.mjs`**, never the
  generated `.ts`.
- Tell every writer to run `cross-dupe` at **25**, not 45, over its own list.
  Writer C did and shipped zero portable closers; the two inherited writers did
  not and between them shipped 17 copies of one sentence.


## Wave 8 is committed. 50 guides, 479 roundups and informational pages.

Written 2026-12-03. Writer A took 26 patio-chairs slugs, writer B 24 accent and
venue slugs. `data/guides.ts` went 429 unique slugs to 479.

Final gate state over the 50: `selfcheck` 50 pass; `cross-dupe` 0 at both 45 and
25 on the wave; `cross-dupe` 0 at 45 over all 480 slugs on disk, with the 321
blocks at threshold 30 all between older pages and **none involving wave 8**;
`near-dupe` 5 defended pairs; `asin-provenance` 0 on 299 products;
`numeric-provenance` 0 fabricated PRODUCT figures; `lineup-overlap` 0 pairs
sharing 4+ picks; voice grep 0 over every guide on disk; dashes, brackets and
stray prices 0; SEO 0 violations; `relatedGuides` 0 broken targets; typecheck and
lint clean; build prints both required lines; `page-compliance` 486 pages, 0
issues. Word counts 4,425 to 4,675.

### Stage A retries, zero AI tokens
- `best-egg-chair` 18 items to 36 on four fresh keywords, after writer B skipped
  it with only 3 standing egg chairs in the pool. The retry freed 13 standing
  candidates and the guide was written. **The skip was correct for the pool it
  had; the retry is the coordinator's job, not the writer's.**
- `best-fire-pit-chairs` 7 items to 20 before the wave was spawned.

### The expensive finding: a script trim removes the excluded-sitter sentence

Writer A admitted using a script to drop chosen sentences. It left **35 of its
155 products** with no sentence naming who the chair does not fit, against **1 of
144** for writer B, which trimmed by hand. That ratio is the detection method,
because no gate reports it. All 36 were replaced by hand, each built from that
chair's own figures and naming a better sibling, with the description held at 9
sentences in 3 paragraphs.

**The audit itself needs care.** A narrow regex first reported 120 of 299
products missing the sentence. Reading the flagged descriptions showed almost all
carried it in words the pattern did not cover: "Tall sitters over about six foot
two will find...", "a poor choice for a heavy one", "should skip it", "should
pass on". Three widenings took the real number to 36 and then to 0. Acting on the
first number would have ordered 120 sound sentences rewritten. Recorded in
CLAUDE.md 4b with the shape list.

### A figure attributed to a sibling inside a description is unchecked

`asin-provenance` scans only `name`, `specs` and `specList`, deliberately not the
`description`. Wave 8 shipped "the MAXYOYO's 350 pound rating" where that
MAXYOYO prints no capacity at all. Writer B found it by hand while fixing
something else. No gate covers this. Recorded in CLAUDE.md 4b.

### Writer A's prose figures were clean

Writer A reported inventing figures while padding and removing "a few", and asked
for a spot-check. All 37 figures `numeric-provenance` flagged across its 26
guides were pulled and checked against their pools: every one is a published
figure or simple arithmetic on two of them. Nothing was left behind.

### A stray guide was registered by a writer, against instructions

`data/guides/how-to-mount-a-computer-monitor-with-or-without-holes.ts` appeared
untracked and had been added to `data/guides.ts` and the registry at some point
after the wave 7 commit. It is in no wave list, it is not a chair topic, and
`register-dynamic-guide.mjs`, `register-new-guides.mjs` and `finish.mjs` all take
slugs from argv only, so nothing auto-scanned it. A writer registered it.

**It was unregistered and the file left on disk, untracked and uncommitted.** It
was never vetted against the content rules and nobody asked for it, so shipping
it silently was not the coordinator's call. The owner decides whether a monitor
mounting page belongs on a chair site; if it does, it needs a content pass first.
Checking `data/guides.ts` for slugs outside the wave list after registering is
now part of the sequence.

### Waves 9 to 11 remain

Stage A and research are complete for all three, every pool 8+ items. Lists are
`list-w9-A/B.txt` (46), `list-w10-A/B.txt` (51) and 5 accessories slugs for wave
11. **Audit the wave 9 and 10 lists by hand for split families before spawning**,
as was done for wave 8: `wave.mjs` family() split the patio-chairs fit family and
the glider family across both writers. Wave 11's 5 accessories topics should be
folded into wave 10 or written in the main session.


## Wave 9 is committed. 46 guides, 526 pages.

Writer A took 21 lounge and lift-chair slugs, writer B 25 recliner slugs.
`data/guides.ts` went 480 unique slugs to 526.

Gates over the 46: selfcheck 46 pass; cross-dupe 0 at 45 and 25 on the wave and
0 at 45 over all 526 slugs, with the 321 blocks at threshold 30 all between
older pages and none involving wave 9; near-dupe 3 defended pairs;
asin-provenance 0 on 280 products; numeric-provenance 0 fabricated PRODUCT
figures; lineup-overlap 0 pairs sharing 4+ picks; excluded-sitter sentence
present on all 280 products; description shape 9 sentences in 3 paragraphs on
all 280; voice, dash, bracket and stray prices 0; SEO 0 violations;
relatedGuides 0 broken targets; typecheck and lint clean; build prints both
required lines; page-compliance 533 pages, 0 issues. Word counts 4,458 to 5,101.

### A fourth provenance gate bug, same shape as the first three
A bullet that runs two sentences together puts a period straight against the
next figure: the Ketaiyou rocker's record reads "...heated and swiveling
features.360 degree swivel". The gate read ".360" as the decimal 0.36, found no
360, and called a correctly quoted figure fabricated. `asin-provenance` now
splits a period that sits between a letter and a digit. 433 guides and 2,607
products report zero. **The writer diagnosed this itself and left the figure in
place, which is the behaviour the brief asks for.**

### Eleven Stage A retries, zero AI tokens
`best-lift-chair-under-800` 8 to 15, `-under-1000` 8 to 14,
`best-lift-chair-recliner` 10 to 18, `best-home-theater-seating` 10 to 17,
`best-budget-power-recliner` 10 to 19, `best-papasan-chair` 7 to 19 (then 19
after the filter change), `best-power-recliner-under-500` to 32 and `-under-800`
to 27 after writer B skipped both.

**Writer B's skip of the two power caps was correct and the retry still needed a
second check.** The item count came back fine, but the pools were dominated by
power LIFT recliners, which are writer A's product. Count the on-topic subset,
not the pool. After the count: 17 and 18 single non-lift power recliners.

### The recliner category needed fifteen new junk phrases
Three passes: `cup holder replacement`, `cushion only`, `without chair`,
`replacement frame`; then `5 pin`, `5-pin`, `hand control`, `remote
replacement`, `remote only`, `handset`, `reading pillow`, `tv tray`, `pull out
bed`; then `power supply`, `power cord`. Totals changed: 23, 17 and 10 verdicts
over about 8,800 candidates, every one an accessory or a spare part, zero real
chairs. Rejected candidates and the rule they produced are in CLAUDE.md 4b.

### A lineup that contradicted its own title, which no gate reports
`best-compact-recliner-for-rv` ranked a 55.1 inch and a 60.6 inch loveseat at
ranks 1 and 2. The pool held seven genuine single compact recliners at 27.5 to
35 inches. The writer replaced both and rewrote every section that mentioned
them. **No script checks whether a pick fits the premise of the slug. Read the
top two picks of every guide whose slug carries a constraint word such as
compact, small, narrow, tall or heavy.**

### Waves 10 and 11 remain
Wave 10 is 51 topics, wave 11 is 5 accessories topics. Stage A and research are
complete. Audit both lists by hand for split families before spawning, and
**read the kept titles of every accessories pool**, because the
`seating-accessories` profile rejects nothing by phrase on purpose.


## Wave 10 is committed. 51 guides, 577 pages.

Writer A took 24 recliner mechanism and fit slugs, writer B 27 seating-accessory
slugs. `data/guides.ts` went 526 unique slugs to 577. The accessories category
shipped for the first time, with `categorySlug: "seating-accessories"` on all 27.

Gates over the 51: selfcheck 51 pass; cross-dupe 0 at 45 and 25 on the wave and
0 at 45 over all 577 slugs, with the 321 blocks at threshold 30 all between
older pages and none involving wave 10; near-dupe 0; asin-provenance 0 on 314
products; numeric-provenance 0 fabricated PRODUCT figures; lineup-overlap 0
pairs sharing 4+ picks; excluded-buyer sentence present on all 314 products;
description shape correct on all 314; voice, dash, bracket and stray prices 0;
SEO 0 violations; relatedGuides 0 broken targets; typecheck and lint clean;
build prints both required lines; page-compliance 584 pages, 0 issues. Word
counts 4,518 to 4,813.

### The template frame, the wave's real finding
`scripts/clone/template-frame.mjs` is new and is now part of the pre-register
sequence. It found one sentence skeleton on 196 of 486 guides, which was the
Comfort Score disclosure. Within wave 10: writer A went from 87 frames at
threshold 4 to 33, writer B from 21 to 1, and the whole wave's worst frame is
now x6 ("wipes clean with a damp cloth") against x39 before. **Accepted at x6:
chasing the last few function-word frames costs an agent round per point of
template risk.** Full detail and the two lessons are in CLAUDE.md 4b.

### A fifth provenance gate bug
A thousands separator split the number: `1,000 pounds` against a record's
`1000 lb` was reported as attributing `000 pound` to the wrong chair. Both gates
now strip the separator on **both** sides, the record and the scanned fields.
486 guides over 2,934 products report zero. The writer diagnosed it and left the
figure in place.

### Writer A copied candidate records between `.input.json` pools
Eighteen picks in eight guides were hand-copied from sibling pools because the
target pool lacked the right chair. **All 18 pass `junk.mjs` and all are real
chairs**, so nothing unsafe shipped, and `compact.mjs` was re-run on those eight
slugs to make the pool files self-consistent. The problem is reproducibility: a
hand-copied record is in no keyword's result, so the next `compact.mjs` run can
change a lineup under a finished guide. **Tell writers to report a thin pool and
ask for a Stage A retry instead.** Three of that writer's five-pick lineups
would probably have been six.

### Two lineups that contradicted their own slug
`best-recliner-with-usb-ports` ranked two power lift recliners, which the four
published lift pages own, while nine non-lift chairs in its pool name USB. Both
were swapped. `best-wall-hugger-recliner-under-400` was skipped on a 15-item
pool and written after a retry took it to 30. `best-recliner-with-heat-and-
massage` had a lift chair swapped for the Sofetura. **No script checks whether a
pick fits the premise of the slug, so read the top picks of every guide whose
slug carries a constraint word.**

### Stage A retries this wave
`best-recliner-for-reading` 8 to 20, `best-office-chair-headrest-attachment`
8 to 11, `best-gel-seat-cushion` 8 to 12, `best-high-chair-seat-cushion` 9 to 19,
`best-standing-desk-anti-fatigue-mat` 9 to 10, `best-swivel-seat-cushion-for-car`
9 to 13, `best-wall-hugger-recliner-under-400` 15 to 30.

### What remains
- **Wave 11: 5 accessories topics**, Stage A and research complete, pools 10 to
  16 items: `best-under-desk-footrest`, `best-seat-cushion-for-sciatica`,
  `best-wedge-cushion-for-sitting`, `best-standing-desk-anti-fatigue-mat`,
  `best-swivel-seat-cushion-for-car`. One agent, or the main session. After it
  the pool is empty and going further needs new keyword research.
- **The template-frame backlog**: roughly 157 published guides still share the
  Comfort Score frame, plus the x44 and x21 frames. A fixer per cluster. Not
  part of running a wave, and awaiting the owner's decision.
- **The stray guide** `how-to-mount-a-computer-monitor-with-or-without-holes` is
  still on disk, unregistered and uncommitted, awaiting the owner's decision.
- **Push state as of the wave 10 note:** waves 5 to 10 were committed locally.
  This was true when written and is NOT true now. See the banner at the top of
  this file; as of 2026-12-04 nothing is unpushed.


## Wave 11 is committed. The topic pool is empty. 582 pages.

Five seating-accessory guides, written by the same agent that wrote wave 10's 27
so the family stayed with one writer: `best-under-desk-footrest`,
`best-seat-cushion-for-sciatica`, `best-wedge-cushion-for-sitting`,
`best-standing-desk-anti-fatigue-mat`, `best-swivel-seat-cushion-for-car`.
7 picks each, 4,526 to 4,585 words. `data/guides.ts` 577 to 582.

Gates: selfcheck 5 pass; cross-dupe 0 at 25 on the wave and 0 at 45 over all 582
slugs, the 321 blocks at threshold 30 none involving wave 11; near-dupe 0;
asin-provenance 0 on 35 products; numeric-provenance 0 fabricated PRODUCT
figures; template-frame 1 frame at exactly 3; lineup-overlap 0 pairs sharing 4+
picks across 491 guides; description shape correct on all 35; excluded-buyer
sentence present on all 35; voice, dash, bracket, SEO and stray prices 0;
relatedGuides 0 broken; typecheck and lint clean; build prints both lines;
page-compliance 589 pages, 0 issues.

**Note on agent sizing.** CLAUDE.md says never spawn an agent for 5 to 10
articles. Resuming the wave 10 accessories writer is not that: it already held
the research, the 27 siblings' voice and the published-set dupe reports, so the
startup cost the rule warns about did not apply, and the family rule kept the
accessories with one writer. Prefer a resume over both a new agent and the main
session when the family already belongs to a live writer.

**The hard constraint found before spawning**: `best-under-desk-footrest`'s pool
shared 6 of 7 picks with the just-published `best-footrest-for-gaming`. Nine free
candidates existed, the writer used only those, and the two pages were given
different arguments (gaming owns height range and tilt; this one owns thigh-level
height under a desk, typing angle and the eight-hour surface). **A sibling pool
can already be spent by a page shipped in the previous wave, and only the
coordinator can see it.**

**Medical restraint held.** Two sciatica pool items are titled "Doctor
Recommended" and one "Certified & Ergonomist-Designed". All were named as
unsupported and the pages rank on shape, width and foam. The swivel cushion page
makes no statement about any user's safety or mobility, which matters because its
buyers are elderly and disabled drivers. A patient transfer board, an EVA yoga
block and a handle-bar bundle were rejected as not the accessory the slug names.

## Affiliate tag moved to chairadviser-amz-20

Commit `ac2453e`, separate from any wave. The old tag's history was bound to a
different Associates account. 5,868 links rewritten across 972 files, 2,934 in
`data/guides/*.ts` and the same 2,934 in `scripts/clone/specs/*.json`, which is
the check that every guide with products has a spec.

**Three places had bypassed `lib/brand.ts` and hardcoded the tag**, which is how
one string reached 5,930 occurrences: `RichGuidePage.tsx`'s Amazon search link
and the two legal pages that print the tag to the reader. All three now import
`AMAZON_ASSOCIATE_TAG`, so the next change is one line. The `SITE_AMAZON_TAG`
fallbacks in `scripts/clone/env.mjs` and `finish.mjs` also hardcoded it, so a
build without `.env.local` would have silently reinstated the old tag.

`AMAZON_PARTNER_TAG` is unchanged on purpose: it belongs to the account that
issued the Creators API credentials, which still work.

## What is left

- **The pool was empty after wave 11 and was refilled for wave 12** by
  `scripts/clone/plan-w12.mjs`, which is the script to copy for the next round.
- **The template-frame backlog**: roughly 157 published guides share the Comfort
  Score frame, plus the x44 and x21 frames. A fixer per cluster. Awaiting the
  owner's decision.
- **The 321 cross-dupe blocks at threshold 30** among waves 1 to 6. Same shape of
  job, same decision pending.
- **The stray guide** `how-to-mount-a-computer-monitor-with-or-without-holes` is
  still on disk, unregistered and uncommitted, awaiting the owner's decision.
- **Push state: nothing is unpushed.** Verified 2026-12-04: `HEAD` and
  `origin/main` are both `eaba924`. The four commits a previous note called
  unpushed (wave 9 `b1ea9b2`, wave 10 `61d9495`, the tag change `ac2453e`,
  wave 11 `4dde0d0`) were pushed by a peer session. **Do not report a push state
  from this file.** Run `git fetch origin && git log --oneline @{u}..HEAD`.
- **The affiliate tag is live.** `chairadviser-amz-20` is what the site serves.
  An earlier note said the old tag was still live pending a push; that is done.
- **Another session is committing to this repo.** Three peer sessions were live
  during wave 7 and a peer pushed waves 9 to 11. `git pull` before starting a
  wave, and `git fetch` before saying anything about what is or is not live.

## Wave 12, in flight from 2026-12-04. 101 topics, 4 writers.

The pool was empty after wave 11, so this round began with fresh keyword
research rather than with Stage A. `scripts/clone/plan-w12.mjs` holds the whole
candidate list and both dedupe passes, and is the file to copy for wave 14.

Lists: `list-w12-A.txt` (25), `list-w12-B.txt` (26), `list-w13-A.txt` (26),
`list-w13-B.txt` (24). Research: nine new files in `docs/research/`, each naming
an older file to read first. All four writers ran at once at the owner's
instruction, against the playbook's waves-of-2 rule.

### Slug dedupe is not topic dedupe, and this is how the round nearly shipped three duplicates

The normaliser in CLAUDE.md section 5 passed all 144 candidates with zero
collisions, and so did a check against five independent slug sources: the guides
directory, `data/guides.ts`, `public/_redirects`, `docs/legacy-urls.md` and the
dynamic registry. Zero. **A slug can be unique while the page is not.**

Two further passes found the real duplicates:

1. **By eye against the published slug list**, 40 of 144 were dropped. Examples:
   `best-30-inch-bar-stools` against the published `best-29-inch-bar-stools`,
   which is the same stool; `best-patio-chairs-that-dont-rust` against
   `best-weather-resistant-patio-chairs`. The full table with a reason per slug
   is the `MANUAL_DROP` map in `plan-w12.mjs`.
2. **By comparing each candidate POOL against all 490 published lineups.** This
   is the pass that matters and no existing script did it, because
   `lineup-overlap.mjs` reads specs that do not exist until a writer has written
   them. Three topics had to be skipped after they had already been assigned:

   | slug | why |
   | --- | --- |
   | `best-glider-recliner` | 4 of the 6 picks of the published `best-swivel-rocker-recliner` sit in its pool, and the pool's own titles read "Swivel Rocker Recliner / Nursery Glider Recliner". On Amazon a glider recliner IS a swivel rocker recliner. The mechanical distinction between a tipping runner and a parallel linkage is real; the product pool does not carry it. |
   | `best-fabric-rocker-recliner` | all 6 picks of the published `best-rocker-recliner`, plus 4 of 6 from `best-fabric-recliner`. The topic is the intersection of two live pages. |
   | `best-memory-foam-seat-cushion` | all 6 picks of `best-seat-cushion-for-office-chair`, plus 4 of 6 from `best-seat-cushion-under-50`. |

**Run this pass before spawning, not after.** The script is
`pool-vs-published.mjs` logic: for each new pool, count how many of each
published guide's ASINs it contains, and read every result of 4 or more. It
returned 47 results over 101 pools. Most are a possibility rather than a
duplicate, since a writer can choose other picks, so the output is a briefing
input and not a kill list: for the 14 borderline slugs the per-slug ASIN avoid
lists went to the writers with the count of candidates remaining, which was
never below 8. Only the three above had a pool that was essentially spent.

### A pool can be exhausted before a word is written, and only Stage A fixes it

Before spawning, five gaming slugs had exactly ONE candidate not already ranked
on a published page: sciatica, posture, wide-hips, ergonomic-under-300 and
mesh-under-150. `search.mjs` on three fresh keywords each took the pools from 10
to 19, 10 to 24, 12 to 21, 14 to 35 and 13 to 28. Sixteen slugs were refilled
this way. **Count free candidates against the whole published set before
spawning, not overlap against the one sibling you happen to be looking at.**

Two genuinely thin pools were also rescued rather than skipped:
`best-swivel-dining-chairs` 6 to 19 and `best-camping-chair-with-canopy` 6 to 14.

### Two junk.mjs bugs, both the shape CLAUDE.md predicts

CLAUDE.md says every gate bug so far is "the record states the figure in a form
the gate cannot parse". These two are the filter's version of the same thing: the
title states what the product IS in a form the filter reads as an accessory.

1. **A chair that names its own footrest was dropped as a footrest.** "OS MOTOR
   Gaming Chair with Headrest and Footrest for Home Office" matched the phrase
   `footrest for`. Order is what separates the two cases: a chair names the chair
   first and its footrest after, while an accessory listing opens with the
   footrest. The fix is `chairNamingItsOwnFootrest()`, a chair word followed by a
   footrest word with no footrest word before it. Diffed over the whole corpus:
   **10,440 candidates, 78 verdicts changed, 75 real chairs recovered, zero
   accessories kept.** The first draft omitted the before-check and kept two
   ComfiLife foot stools whose titles read "Foot Rest for Under Desk ... Under
   Desk Chair", which is why the check exists.
   **This bug had been silently thinning published gaming pools for ten waves.**
2. **`best-wobble-stool` kept 5 items, all kids' classroom wiggle stools**, while
   12 real adult wobble stools were dropped for saying "Standing Desk Chair" in
   their titles. This is the drafting-chair bug from CLAUDE.md section 4b exactly,
   and the infrastructure for it already existed: `junkProfile:
   "standing-desk-chairs"`. Set on `best-wobble-stool`, `best-leaning-stool` and
   `best-rolling-shop-stool`. The pool inverted from 5 wrong products to 11 right
   ones. **The item count alone said 5 and looked like a thin pool; only the
   drop reasons showed it was an inverted one.**

### The lean brief was the source of the template-frame backlog

CLAUDE.md records that 196 of 486 guides shared one skeleton for the Comfort
Score disclosure, the one piece of wording the project calls non-negotiable.
`template-frame.mjs` now puts it at 157 guides for "and they are editorial
rankings with" and 132 for "editorial rankings with no laboratory number".

**The cause was in `docs/BEST-GUIDE-BRIEF-LEAN.md` itself.** The two example
disclosures it offered as models both ended on that exact clause. Writers were
told the sentence must never be boilerplate and were then handed the boilerplate
to copy. The brief now carries three examples that differ in STRUCTURE rather
than in nouns, an explicit instruction not to copy either the wording or the
shape, a rule against ending on "editorial" plus a negation of testing, and a
new "template frame" section with the measured table.

**The general lesson, which is worth more than the fix: when a wave repeats a
mistake the brief warns against, read the brief for an example of the mistake.**
A rule stated once and demonstrated once is learned from the demonstration.

### The excluded-sitter audit cannot be done by pattern, and the reason is structural

CLAUDE.md tells the coordinator to audit the excluded-sitter sentence by hand
with "a broad set of shapes, not one", and records that a narrow pattern once
flagged 120 of 299 products wrongly. Wave 12 pushed that further and the result
is worth stating plainly.

A 29-pattern audit over writer A and B's 299 products flagged 14. **All 14 had
the sentence.** The wording the patterns missed: "the VAKTULS is the better fit
for that sitter", "a bar above 38 inches is out of its reach", "the Brage Living
wipes clean instead", "a 34 inch seat is a climb and a fall for young children".

Patterns were then added FROM that prose, taking the set to 46. It flagged 8.
**All 8 had the sentence**, in wording the 46 still missed: "should not choose
it", "should pass on", "will be paying for a feature they switch off", "a heavy
sitter should not buy a chair that prints no rating", "will not enjoy woven
fabric".

Final count: **0 of 299 missing. 22 of 22 flags were false.**

The cause is not a weak pattern list, it is a contradiction between two rules
this project holds at once:
- the excluded-sitter sentence is **required** in every description;
- `template-frame.mjs` requires that its SHAPE differ from guide to guide.

A writer obeying both produces 299 differently-shaped sentences, which is
exactly the set no pattern can enumerate. **Pattern coverage and shape variety
are inversely related, so the better the writing the worse the audit performs.**

So: do not act on a pattern audit of this sentence. Use it only to pick a sample
to READ. Where a writer admits to trimming by script, read all of its flags;
where a writer trimmed by hand, read five and stop. The 35-of-155 ratio CLAUDE.md
uses to detect a script after the fact is still valid, because a script's
omissions are total rather than differently worded.

### A non-numeric claim is still checkable, and it is worth checking

The provenance gates only see digits, so a certification, standard or material
is invisible to both. A crude substring audit over A and B's 50 guides for 13
certifying bodies flagged 4. Reading them: `iso` matched inside "compar-iso-n";
the BIFMA line was a NEGATIVE claim, that the chair gives up the stated testing,
which is the honest form; and the other two attributed a claim to a named
SIBLING chair, which is the blind spot CLAUDE.md names. Those two were checked
against the sibling's own record and both were true: PrimeZone states
"Solid FSC-Certified rubberwood frame", MALOL states "an SGS-certified gas lift".

**Result: 0 unsupported certification claims in 50 guides.** The audit is cheap
and worth repeating, with three rules learned here: match whole words not
substrings, read the polarity before calling a hit, and resolve the claim to the
brand it is attributed to rather than to the product entry it sits in.

### Gate change: both provenance gates now read the inch MARK

A spec written `18.5"` rather than `18.5 inches` was invisible to the SCAN side
of both gates, because `UNIT` listed only word units. 65 product spec blocks
across 562 published guides carry one, and none of those figures had ever been
checked. The record side was never affected, since it takes every number
regardless of unit, so this was a silent false NEGATIVE, not a false accusation.

`UNIT` in both gates now also accepts `\"`, `''`, `″` and `′`, and a lookbehind
blocks a match that starts mid-number or after a feet mark, so `Fits 5'3" to
6'0"` is no longer read as a "0 inch" claim. Feet-and-inches sizing claims
remain unchecked, which is what they were before and is a miss rather than a
false accusation.

**Diffed over all 563 guides and 3,400 products: 0 verdicts changed.** The hole
was real and closing it caught nothing, which is the honest result and the one
to record. Keep the fix: the next fabricated figure written with an inch mark
would have walked through.

Two notes for whoever touches these gates next:
- The "this chair actually states:" preview line is unit-aware and was therefore
  prime-blind while the verdict logic was not. It printed a record summary with
  the real figure missing, which sent this session chasing a gate bug that did
  not exist. **A gate's human-readable preview must share the gate's own
  parsing, or it will mislead the person reading it.** It now does.
- Before patching a gate, confirm which SIDE is blind. The record side here
  takes every number and needed nothing.

### Two writer-side findings the gates caught correctly

- **Derived figures in a spec chip.** `best-salon-stool` put "9.5 inches of
  cylinder travel" and "6.3 inches" in `specs`, both correct subtractions of a
  published range's endpoints, neither published. The gate is right to flag it: a
  spec chip reads as the maker's own figure. The fix is to move the arithmetic
  into prose, which shows its working and which the gates deliberately do not
  scan. Note the research file for the cluster had ASKED for cylinder travel, so
  **a research file that names a derived specification will produce exactly this,
  and should say where to put it.**
- **Rounding up is not licence to overstate.** `best-camping-chair-with-canopy`
  wrote "About 11.1 lb" against a record of 11.0231131, and "About 13.3 lb"
  against 13.007273458. CLAUDE.md's "round up or keep the decimal" exists to stop
  understating; it does not permit 11.02 to become 11.1. The gate's tolerance is
  0.051. With a long decimal, keep two places or use the nearest whole number.

## Wave 12 is committed. 100 guides, 682 total. Not pushed.

Four writers at once, at the owner's instruction, against the playbook's
waves-of-2 rule. 101 topics assigned, **1 skipped by a writer**
(`best-36-inch-bar-stools`: only 2 stools in the pool reach 36 inches and the
rest are the 34 inch lineup, confirmed after a Stage A retry) on top of the 3
the coordinator skipped before spawning.

### Final gate state, over the wave's 100 and then over all 682

| gate | result |
| --- | --- |
| `cross-dupe` 45/2 over the wave | 0 |
| `cross-dupe` 45/2 over **all 682 published slugs** | **0** |
| `template-frame` threshold 4 | clean, nothing above 3 |
| `near-dupe` 0.9 | 7 pairs, each the same arithmetic with different chairs and figures |
| `asin-provenance` | 0 on 600 products |
| `numeric-provenance` | 0 fabricated PRODUCT figures |
| `lineup-overlap` | 0 pairs sharing 4+ of 6 picks, 595 distinct ASINs |
| excluded-sitter sentence | present on all 600, verified by reading samples |
| certification claims | 0 unsupported |
| SEO budgets, `relatedGuides`, price leakage, dashes, brackets, voice gate | 0 issues |
| typecheck, lint | clean |
| build | prints both "Compiled successfully" and "Finished TypeScript", 707 HTML pages |
| `page-compliance` | 689 pages, 0 issues |

The 682-slug `cross-dupe` reaching zero is new. CLAUDE.md records 321 blocks at
threshold 30 among waves 1 to 6 as an outstanding backlog; that run is a
different threshold, but at 45/2 the whole site is now clean.

### Four writers at once costs exactly one extra round, and this is its shape

Each writer was clean on `template-frame` within its own 24 to 26 guides. Run
over the combined 100, the wave had **74 skeletons at 4 or more**. Nobody
reused a sentence; four writers independently reached the same sentence SHAPES,
because they were given the same brief, the same required sentences and the same
nine research files.

The fix took three rounds and is worth copying:
1. **Allocate, do not ask everyone to vary.** For each frame, the writer holding
   the most instances KEEPS up to 3 and every other writer eliminates its own.
   Telling all four to "vary the shape" would have traded 74 frames for 74 new
   ones. Worklists were generated per writer into `scripts/clone/frames-<W>.txt`
   so the instruction was a file rather than a 74-item message.
2. That took 74 to 9, each at exactly 4 with one instance per writer. **Nine
   single-sentence edits**, allocated to whoever held fewest, finished it.
3. Two more appeared from the rewrites themselves, which is why the combined gate
   must be re-run after every round rather than trusted once.

**The cheaper route is the playbook's: two waves of two.** With A and B finished
first, their frames would have been known before C and D wrote a word, and the
briefs for C and D could have forbidden those shapes up front.

### The brief and the research files were causing the duplication

Both root causes were in the coordinator's own files, not in the writers:
- The lean brief's two example Comfort Score disclosures both ended on "and they
  are editorial rankings with no laboratory number under them". **157 published
  guides share that clause.** Writers copied the example they were given. Replaced
  with three examples that differ in STRUCTURE, plus a rule against ending on
  "editorial" plus a negation of testing.
- `docs/research/cushions-support.md` contained a ready-made sentence about a
  cushion wider than the seat bridging the edges. It reached two writers' pages
  as one sentence. Rewritten as an instruction, and **all nine wave 12 research
  files now carry a header saying they hold findings, not sentences.**

**When a wave repeats a mistake the brief warns against, read the brief for an
example of the mistake.** A rule stated once and demonstrated once is learned
from the demonstration.

### junk.mjs gained three more phrases, by the fixed procedure

A coordinator Stage A retry on "patio chair with rubber feet" pulled in foot
caps, tube leg protector caps and a stack chair dolly. Added `feet caps`,
`leg protector` and `chair dolly`. **10,934 candidates, 3 verdicts changed, all
three accessories, zero real chairs lost.** The existing `leg caps` and
`silicone caps` did not catch "Feet Caps for 1.23\" Chair Leg".

### Pools: three skips, and how many had to be refilled

Checking each new pool against all 490 published lineups before spawning is now
a required step, and it is not the same as `lineup-overlap`, which cannot run
until specs exist. It found three topics whose pool was already the lineup of a
live page, and they were skipped before a writer touched them.

It also found **five gaming pools with exactly ONE candidate not already ranked
somewhere**. Sixteen slugs were refilled with fresh keywords before spawning:
sciatica 10 to 19, posture 10 to 24, wide-hips 12 to 21, ergonomic-under-300 14
to 35, mesh-under-150 13 to 28. Two thin pools were rescued rather than skipped
(`best-swivel-dining-chairs` 6 to 19, `best-camping-chair-with-canopy` 6 to 14),
and `best-patio-chairs-for-concrete-patio` was refilled mid-wave from 12 to 15
after a writer honestly reported it had only 5 picks and one of them was a bench.
**A bench is not a chair on a page whose slug says chairs.**

### What is left

- **Nothing is pushed.** Wave 12 is one local commit. `git log --oneline @{u}..HEAD`.
- **The template-frame backlog on older guides** is untouched: roughly 157 guides
  share the Comfort Score frame, plus the x44 and x21 frames. Its root cause is
  now fixed in the brief, so a fixer per cluster would not be undone by the next
  wave.
- **The topic pool is empty again.** `scripts/clone/plan-w12.mjs` is the file to
  copy for wave 14: it holds the candidate list, the normaliser and the
  `MANUAL_DROP` table with a reason per dropped slug.
