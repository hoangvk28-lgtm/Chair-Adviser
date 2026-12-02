# Wave state, handoff note

Written 2026-12-02, 5:27 PM Asia/Bangkok. Read this first when resuming.

To resume, say: **"đọc docs/WAVE-STATE.md và tiếp tục"**.

## Where things stand

| | |
| --- | --- |
| Published and committed | 246 `best-` roundups, 90 informational, 336 guides total |
| Last commit | `3814b97` wave 5, pushed state is `64f723a` so wave 5 is committed locally but NOT pushed |
| In flight | wave 6, 46 guides written, both writers now fixing duplicate reports |
| Stage A | running in background for waves 7 to 11, 199 topics |
| Pool | 0 unassigned topics left. Waves 7 to 11 are the last ones. |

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
