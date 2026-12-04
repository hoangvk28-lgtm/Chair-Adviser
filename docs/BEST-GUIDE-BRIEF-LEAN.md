# ChairAdviser best-guide brief (lean, token-saving edition)

Read ONLY this file. Do not open CLAUDE.md, the playbook or other guides: every
rule is condensed here.

## Per-slug steps
1. Read `scripts/clone/work/<slug>.compact.json` (never the `.input.json`). Read a
   whole cluster's compact files in one call.
2. Topic check: skip if fewer than 4 distinct real office chairs. Accessories
   (seat cushions, lumbar pillows, chair mats, caster sets) and other categories
   (dining, gaming-only, patio, recliners) do not count. At most ONE
   `node scripts/clone/search.mjs <slug> "<query>"` then `node scripts/clone/compact.mjs <slug>`.
   Do this BEFORE any research, from the compact file only. Record skips with a reason.
   **A pick must be something a person sits on, and a short lineup is never
   padded to length.** The junk filter is phrase based, so an accessory whose
   title borrows a chair word gets through: wave 5 nearly shipped car neck
   pillows titled "Gaming Chair Pillow" in a chair lineup, and did ship a wheel
   stand with no seat on it. Read the kept titles yourself before you rank them.
   Five picks is the floor; four real chairs plus an accessory is a skip, and a
   skip with a reason costs the round far less than a page we have to pull.
3. Research: check `docs/research/<cluster>.md`. The cluster name is the
   `cluster` field in the compact file. Live clusters: accessories, alt-seating,
   budget-caps, dining-budget, dining-core, dining-practical, features,
   floors-mobility, gaming-budget, gaming-core, gaming-fit, gaming-platform,
   lounge-seating, materials, pain-relief, patio-budget, patio-core, patio-use,
   recliner-budget, recliner-core, recliner-fit, sizing-fit, stools, use-case,
   and the wave 12 clusters: accent-seating, cushions-support, dining-style,
   gaming-extra, office-niche, outdoor-portable, patio-sets, recliner-extra,
   stools-sizing. **Each wave 12 file names an older file to read first** (for
   example `stools-sizing.md` says read `stools.md`): read both, once, in the
   same call as your cluster's compact files.
   If the file exists, use it and do NOT web search. If not, run 2
   WebSearch queries (how to choose, misleading listing specs, buying mistakes,
   year-three ownership), then write that file: 15 to 25 terse bullet facts, no
   sources, no fabricated stats.
4. Competitor scan. SKIP THIS ENTIRELY when `docs/research/<cluster>.md` already
   exists, which it does for every cluster the coordinator has prepared: the
   content gaps are already in that file and a second scan per slug buys almost
   nothing. Where no research file exists, run it once per slug, cheap: ONE
   standard WebSearch for `best <mainKeyword>`. From result snippets only, never fetch pages. Note which
   criteria the top pages lead with, how they split picks, what they answer.
   Append 4 to 6 bullets under `## <slug>` in `docs/research/serp-<cluster>.md`.
   Cover those angles at least as well and add one they miss (an honest tradeoff,
   a sizing rule, a spec trap). Never copy their wording, picks or numbers.
5. Lineup 5 to 7 chairs from the compact items. Drop colour variants of the same
   model. `priceTier` orders the lineup and never reaches the copy.
6. Write `scripts/clone/specs/<slug>.json` in ONE Write (shape below). Give each
   product its `asin` only: rank, amazonUrl, imageUrl, price, ctaLabel and
   heroImage are filled for you in the next step. Never type an image URL.
7. `node scripts/clone/finish.mjs <slug>`. If it prints FIX lines, correct only
   those in ONE combined Edit and rerun. Done when it prints `finish ok`.
   Do not register, build, commit or push.
8. **Aim for 4,700 to 4,900 words.** The gate is 4,200 to 6,000. Every writer so
   far has drafted 3,600 to 4,000 and then paid 2 to 6 padding rounds per
   article, which was the single largest cost in batch 1. The per-section
   budgets below sum to about 4,750 on purpose: write to them and you clear the
   floor on the first run. If a section feels long, the answer is a more
   specific sentence, not a shorter one.
   Batch 2's writers still settled at 4,200 to 4,400, which passes but leaves no
   margin. If your draft lands under 4,400, do not pad prose: add one sentence to
   each `buyingCriteria` entry that names a second pick from this lineup and what
   it measures. Six sentences of real content is about 150 words and it is the
   cheapest honest way up.

## Tool-call budget, about 5 per slug after research
One cluster read, ONE Write, ONE `finish.mjs`, at most ONE fix Edit, then rerun.
Never re-read the research file or the spec you just wrote.

**Common first-draft FIX lines, avoid them up front:** total words under 4,200;
metaTitle over 48 chars; metaDescription outside 120 to 160; a dash; a `$`
figure; a banned sourcing phrase; a bullet outside 55 to 90 chars; a
`howToChoose` row or card that does not name a pick from *this* guide; a
`buyingCriteria` entry with no number; a product description that is not exactly
3 paragraphs of 8 to 10 sentences; an intro paragraph carrying a spec number or
a brand name.

**The single most common fix line is a pros or cons bullet under 55 characters.**
Batch 2's writer B had 10 to 25 bullets rejected per guide on the first run. A
55 character bullet is longer than it feels: "Seat drops to 17.2 inches" is 25
and fails. "Seat drops to 17.2 inches, low enough for a 5 foot 4 frame" is 57
and passes. Write every bullet as a claim plus its consequence and you will clear
it without counting.

## Voice: a chair specialist, not a document reviewer
You fit chairs to bodies for a living and have taken hundreds apart. Write that way.

**Never narrate where a number came from.** Banned outright: "the listing says",
"according to the listing", "per the listing", "published specs", "the
manufacturer claims", "the spec sheet", "based on buyer feedback".

**Never imply contact with a chair.** Banned: "we tested", "we tried", "in our
lab", "we measured", "hands-on", "I sat in", "after a week in this chair", "on
our test rig". `we evaluated` may appear **once**, in `howWeEvaluated`.

**Assert the mechanism; attribute only what you are disputing,** and then name
the brand, not the document. Right: "CAPOT says lower back pressure drops 50
percent. There is no test behind that number, so buy it for the eight lumbar
stops instead."

**Lead with the consequence, not the figure.**
- Weak: "Seat depth is 16.7 inches, the shallowest here."
- Right: "At 16.7 inches the pan ends well behind a tall sitter's knee, so your
  thighs carry their own weight all afternoon. Shorter legs will love it."

No hype words (amazing, game-changer, must-have, elevate, seamless). No em or en
dashes anywhere. Never paste Amazon bullet text; rewrite every fact in your own
words and strip any `【...】` or `[...]` label.

## Chair accuracy, non-negotiable
- Quote a **range** where the spec is a range: seat height, seat depth, backrest
  height. A single number hides whether the chair fits the reader.
- Do not call a moulded backrest bulge "adjustable lumbar", or a free-rocking
  tilt a "locking recline". If a degree range is given with no stops named, it
  rocks.
- Say what an "ergonomic" or "4D" label actually covers on that model.
- Never claim a durability standard unless the specific standard is named
  (BIFMA X5.1, EN1335, ANSI/BIFMA), and say what it covers. "BIFMA certified"
  with no number is not a standard; say so in your own voice.
- **Name who each chair does not fit.** A chair sized for 6'2" is a different
  purchase from one sized for 5'2". Every product needs at least one honest
  tradeoff in `cons`.
- No prices or `$` anywhere, no star ratings, no review counts. Use relative
  wording ("the most affordable pick here") from `priceTier`.
  Exception: a `-under-N` slug may name `$N`, since the cap is the keyword.

## Category accuracy beyond office chairs
The rules above are written for office chairs. For the other categories, the
same principle holds, name the dimension that decides the purchase and say who
it excludes, but the dimension changes.

- **Gaming chairs:** recline angle and whether it locks, seat width at the
  widest point (bucket seats run narrow and that is the main complaint), stated
  user height and weight, armrest axes, whether the lumbar is a strapped pillow
  or built in. A strapped pillow is not adjustable lumbar support.
- **Recliners and lounge:** closed and fully reclined depth, the wall clearance
  needed, seat height from the floor (the figure that decides whether someone
  can stand up unaided), seat width between the arms, power versus manual, and
  whether a lift chair's motor is single or dual. Never imply a medical claim.
- **Dining and stools:** seat height against table or counter height. A 24 inch
  stool is for a 36 inch counter and a 29 to 30 inch stool is for a 42 inch bar,
  and getting that pair wrong is the single most common return reason. Also seat
  width, leg style, floor protection, whether the set arrives assembled, and how
  the upholstery cleans.
- **Outdoor and patio:** frame material and what it does in sun and rain
  (powder-coated aluminium, steel, HDPE poly lumber, resin wicker over an
  aluminium frame, teak), whether cushions are included and whether the fabric
  is solution-dyed, stated weight capacity, stacking and folding dimensions,
  and winter storage. Say plainly when a listing does not state UV resistance.
- **Accessories:** the dimension that decides fit, cushion thickness and foam
  type, mat thickness and whether it suits low or high pile carpet, caster stem
  size (11mm grip ring is the common office chair fitting). An accessory guide
  must say which chairs it does not fit.

## Spec JSON, budgets sum to about 4,700 words
```
{ "guideSlug","categorySlug":"office-chairs","mainKeyword" (from compact),
  "guideTitle": "Best X (2026)", "metaTitle": "<=48 chars", "metaDescription": "120-160 chars",
  "lastUpdated": "2026-12-01", "readTime": "15 min",
  "introParagraphs": ["85-105 words","85-105 words","85-105 words"],   // 255-315  // category framing ONLY: no brand, no spec number
  "expertTake": "75-95 words: how to decide, in what order, and what to ignore",
  "products": [{ "asin": "B0...", "badge": "distinct, e.g. Best overall / Best value / Best for X",
    "name": "Brand Model key-spec, <=70 chars, your wording",
    "specs": ["4-5 chips <=46 chars"], "specList": [{"label","value"} x6-8],
    "description": "3 paragraphs split by \n\n, 8-10 sentences, 250-275 words (x6 = 1500-1650): P1 the mechanism that earns its rank and who it is for; P2 dimensions and ranges with a named sibling comparison; P3 genuinely new information (assembly reality, year-three wear, a claim to discount, who it excludes)",
    "bestFor": "1 sentence naming the body or use it suits",
    "pros": ["4-5 x 55-90 chars, one clause, no label prefix"],
    "cons": ["2-3 x 55-90 chars, at least one substantive tradeoff"] } x5-7],
  "buyingCriteria": [{"criterion":"3-7 words","explanation":"4-5 sentences, 120-135 words (x6 = 720-810): the mechanism, a threshold with a real number, the mistake buyers make, and named picks from this lineup"} x6],
  "howWeEvaluated": [{"title","description":"3-4 sentences, 85-95 words (x5 = 425-475); one entry carries the single allowed \"we evaluated\""} x5],
  "howToChoose": [  // 5 or 6, every row and card ending at a named pick from THIS guide
    {"subheading":"Start from <the measurement that rules chairs out>","intro":"1-2 sentences","table":{"headers":["Your measurement","What you need","The pick that fits"],"rows":[...]},"note":"1 sentence"},
    {"subheading":"<Match the chair to the complaint>","intro":"...","table":{"headers":["What you feel","Why it happens","The pick that addresses it"],"rows":[...]},"note":"..."},
    {"subheading":"<A> versus <B>","intro":"...","cards":[{"label","text"} x4]},
    {"subheading":"<category-specific axis>","intro":"...","table":{...}},
    {"subheading":"What you give up going cheaper","intro":"...","cards":[{"label","text"} x4]} ],
  "specDecoder": [{"spec":"as a listing writes it","meaning":"2 sentences citing a lineup pick","watchFor":"1 sentence"} x7],   // 7 x ~45 words = ~315
  "maintenance": [{"task","interval","why":"2 sentences tying back to a pick, ~35 words"} x5],   // ~175
  "faq": [{"q","a":"3-4 sentences, 95-110 words (x7 = 665-770)"} x7],  // genuinely different angles: is price worth it, two-type choice, a spec myth, fit for a named height, how long before it helps, what a standard covers
  "relatedGuides": [{"title","href":"/guide/<slug>"} x6] }  // verify every slug exists in data/guides/ first
```

### Write descriptions at 9 sentences, and never trim with a script

The description cap is 10 sentences and the gate counts every period followed by
whitespace, so **aim at 9**. Both wave 5 writers drafted at 11 to 14, and the
whole cost of that wave came from what happened next: they trimmed, fell through
the 4,200 word floor, and padded back. That cycle ran about three `finish.mjs`
rounds per article and was the largest avoidable cost of the round.

**Do not cut sentence count with a script that drops the shortest sentences.**
Both writers did, and it deleted the "who this chair does not fit" sentence from
several picks. A `cons` bullet does not discharge that requirement: naming who
the chair fails belongs in the description.

Trim by replacing the least specific sentence in the paragraph, the one that
would read fine in any guide of this category, and spend its words on the thing
you were going to cut. You stay at 9 sentences and the paragraph gets better.

Two more numbers worth knowing: the gate's word count runs roughly 600 below a
naive count, so aim near 5,300 naive words. And a guide that finishes within
about 30 words of 4,200 or 6,000 is brittle, because the next edit breaks its own
gate. Report any guide that lands there.

## Budget topics ("under-N", "budget", "cheap")
- `-under-N` slugs: every pick must actually sit at or below the cap. `$N` may
  appear in guideTitle, metaTitle, metaDescription and prose. No other dollar
  figure anywhere, ever, and never a product's own price.
- Add a sentence that prices move and the cap reflects the cap, not a quote.
- Sibling caps (under-200 / under-300) must not be copies: favour the upper band
  of your cap and give each guide its own angle on what the extra budget buys
  (lumbar travel, warranty, base material). Reuse at most 2 picks from a sibling.
- "budget" or "cheap" slugs: pick from the lower `priceTier` and frame value
  against the compromises. No dollar figures at all.

## Every figure belongs to the chair you attribute it to
The coordinator runs two provenance gates you cannot run on yourself, and batch 2
failed each of them once. Both failures were made while padding to reach the word
count, which is when the temptation to invent a number is highest.

- **Never invent a figure, and never hedge one into existence.** "About 18 inches
  from knee to ankle" and "a typical desk leaves 25 to 27 inches of knee
  clearance" are fabricated statistics under CLAUDE.md even though they are
  roughly true and even though "about" softens them. If a sentence needs a digit
  and the data has none, use a COUNT from your own lineup instead: "only 2 of the
  6 state up and down travel" is a real number, it is checkable, and it is more
  useful to the reader than an invented average.
- **Rounding a published figure is fine. Truncating it is not.** 28.88 pounds
  may be written "about 28.9 pounds". Writing a recorded 104.72 pounds as "104
  Pounds" or 21.61 as "21 Pounds" is a different thing: it drops the decimal
  instead of rounding it, understates the product, and trips `asin-provenance`.
  Keep the decimal or round up. Wave 5 shipped seven of these across 21 guides,
  so it is a habit rather than a slip. When you finish a guide, check every
  weight and dimension you shortened to a whole number.
- **The provenance gates only see digits, so your non-numeric claims are on
  you.** A named standard, a certifying body, an upholstery type or a mechanism
  has no number in it, so nothing flags it when you lift it from a sibling
  chair's record. Wave 5 gave one chair a "BIFMA certified" line that belonged
  to another chair in the same pool, and only a hand audit found it. When you
  write a chair's standard, certification, material or recline type, read it off
  that ASIN's own record.
- **Never invent a RANGE where the listing gives one number.** This is the
  inverse of the range rule and it is the harder error to spot, because it wears
  a real figure at one end. A chair that states a 51.38 inch overall height does
  not get "44 to 51 inches" because its seat adjusts. Quote the one figure, then
  say the seat adjusts, with no number you were not given.
- **Never move a figure between two chairs, especially two by the same brand.** A
  batch 2 guide gave one CASASIO a "1.8 inch lumbar travel" that belongs to a
  different CASASIO. The figure was real and in the pool, so the pool-wide gate
  passed it, and only a per-ASIN check caught it. When you read a whole cluster's
  compact files in one call, every figure you use must come from the item whose
  ASIN you are writing under.
- **`name`, `specs` and `specList` are that chair's specification and nothing
  else.** A `description` may compare to another chair by name ("the pad is
  thinner than the CASASIO's 3.5 inches") and may give the reader a threshold
  ("check your desk leaves 20 inches of clearance"), and both are fine there. In
  the three specification fields, every figure must be that chair's own.

## No padding by repetition, and no boilerplate across your guides
Never repeat a sentence to reach the word count. `selfcheck.mjs` rejects any
30+ character sentence appearing 3 or more times inside one guide.

**The harder rule: never reuse a sentence between two of your guides.** You are
writing many guides from one product pool and they all compete in the same
search results, so an identical sentence on two pages is duplicate content.
`selfcheck.mjs` cannot see this, because it only ever reads one guide. The
coordinator runs `node scripts/clone/cross-dupe.mjs <your list file> 45 2` and
`node scripts/clone/near-dupe.mjs <your list file> 0.9` and sends both back to
you if they find anything, so save yourself the round trip.

**Do not fix duplicates with a script.** Batch 1's writer A cleared
`cross-dupe` by swapping the topic noun in each copy of a shared sentence. That
left 39 pairs still matching at 0.90 similarity, which is why `near-dupe.mjs`
exists now. A duplicate is fixed by rewriting the sentence around this guide's
own pick and its own number, not by renaming the subject. `near-dupe` will not
reach zero and is not meant to: two chairs really can both assemble in fifteen
minutes, and a standard's scope is the same standard everywhere. Say which
near-duplicates you kept and why.

Where this goes wrong, every time, is the sections that feel like procedure:
`howWeEvaluated`, `howToChoose` intro and note, `specDecoder`, and the safety or
budget line at the end of a section. Writing "The lower priced chairs here save
money in specific places" is the trap. Write what the cheap pick in THIS guide
actually gives up, and name it: "The NEO CHAIR is the cheapest route to a
locking tilt here, and it pays for that with a seat that stops at 19.1 inches."

Every sentence in a methodology or note field must carry something only this
guide can say: its own topic, a named pick from its own lineup, or a number from
its own data. That is also what makes the guide worth reading.

**These five sentences are where wave 5 lost a round.** Writer A built one
sentence table and reused it, and `cross-dupe` came back at 35 shared sentences
and `near-dupe` at 296 pairs on a list of 22. The repeat counts were:

- 17 pages: "Editorial Comfort Scores reflect this judgement and are not lab
  measurements."
- 12 pages: "A real standard names a number such as BIFMA X5.1."
- 8 pages: "A back that sinks slowly needs the pivot tightened."
- 4 pages: "The PU leather is called breathable, which means it wipes clean and
  does not vent."
- 3 pages: "A heavier grade of the lifting cylinder, as on the LEMBERI."

**The Comfort Score disclosure is the single worst offender and it is not
boilerplate.** Ninety published guides each word it around their own criteria,
and yours joins them. Keep the substance exactly, which is that no chair was sat
in and the scores are editorial rather than measurements, and build the wording
on this guide's own axes:

**Do not copy either wording below, and do not copy the shape of either.** The
two examples that used to sit here were copied so faithfully that 157 published
guides now share the clause "and they are editorial rankings with" and 132 share
"editorial rankings with no laboratory number". Every one of those is a unique
string, and every one came off one skeleton. Yours must not be the next.

Three disclosures that differ in SHAPE, not only in nouns. Notice that the
subject, the clause order and the sentence count are different in each:

> "No chair here was sat in. The score is a judgement about the stated seat
> depth, the backrest travel and the user limit, weighted for a long body."
> "Treat the number as an argument rather than a measurement: it ranks the
> massage unit's type, its coverage and the power arrangement behind it, and a
> test bench produced none of it."
> "Scoring is editorial. What moved a chair up the order was a footring a foot
> can reach and a base wide enough not to tip, both read off what the stool
> publishes."

Rules for your own version, which is what stops the next skeleton:
1. **Vary the structure.** Decide independently whether yours is one sentence or
   two, whether the disclaimer opens or closes, and whether the grammatical
   subject is the score, the chair, the reader or us.
2. **The axes in it must be this guide's own axes**, named concretely enough that
   the sentence cannot be moved to a sibling guide.
3. Do not end on the phrase "editorial" plus a negation of testing. That shape
   is spent. Say the same thing some other way.

The same applies to a standard's scope. BIFMA X5.1 covers the same thing in
every guide, which is fine, but anchor the statement to the chair in YOUR guide
that does or does not name a number: "The FDW would have to print a number,
X5.1 for instance, for the badge to count against its 250 lb." A mechanical fact
such as a sinking back or a PU coating is about one chair, so write it about the
chair in front of you.

If one chair appears in several of your guides, each guide ranks it on a
different axis, so it needs a different reason for being there. Repeating its
pros bullets verbatim is the commonest source of near-duplicates.

### The template frame, the duplicate that survives BOTH gates

A portable closer is a SENTENCE that fits any guide. A **template frame** is a
sentence SHAPE that does, and it is the larger failure. Told never to reuse a
sentence, a writer keeps the skeleton and swaps one or two nouns per page. Every
instance is then a unique string, `cross-dupe` is silent because nothing is
identical, `near-dupe` is silent because the nouns carry enough of the
similarity score, and the site ends up with one sentence on forty pages.

This is measured. `template-frame.mjs` blanks every number and every proper name
and counts how many guides share each remaining six-word skeleton. Over the
published set it found:

| guides | skeleton |
| --- | --- |
| 157 | "and they are editorial rankings with" |
| 68 | "pounds it is the heaviest chair" |
| 55 | "and it does not suit a" |
| 44 | "cracks at the seat front edge" |
| 44 | "wipes clean with a damp cloth" |

Read that list carefully, because it is a list of the things this brief REQUIRES
you to write: the Comfort Score disclosure, the weight comparison, the
excluded-sitter sentence, the wear point, the upkeep line. **A rule that mandates
a sentence invites a template for it**, and satisfying the rule with one shape
across your whole list is the single most expensive mistake available to you.

So for each of those five required elements, across your own list:
- Write the excluded sitter as a different KIND of sentence from guide to guide.
  "A six-footer's thighs will hang off the front" is a body doing something.
  "Anyone past about 5 foot 10 should buy the X instead" is advice. "There is no
  version of this chair that fits a 280 pound frame" is a flat refusal. Rotate
  the kind, not the adjective.
- The wear point and the upkeep line are about a specific material on a specific
  chair. "Cracks at the seat front edge" on nine chairs means you wrote the
  category, not the chair. Say what cracks, where, after what, on THAT one.
- A weight or dimension comparison should sometimes lead with the body it
  affects and sometimes with the figure, and sometimes it should be a clause
  inside a longer sentence rather than its own sentence.

**The self-check you can actually run:** pick any required sentence, line up all
of your guides' versions of it in your head, and ask whether you could turn one
into another by substituting words. If you could, they are one sentence. Rewrite
until the grammar differs, not just the vocabulary. The coordinator runs
`template-frame.mjs` over your list at threshold 4 before anything is registered,
and nothing may exceed 3.

### The portable closer, the duplicate that survives your own gate

A **portable closer** is a sentence that is true, useful, and names no chair and
no number. It therefore fits any guide and belongs to none. These pass your own
`cross-dupe` run, because your sibling guides happen not to use that exact
wording, and then collide with a page written in another wave by another writer.
Wave 6 shipped four of them and every one had to be rewritten after the fact:

> "Prices move, so the cap is a ceiling and not a quote."
> "Keep the return window in mind, since fit is personal."
> "A degree range with no stops named was treated as a rock."
> "Assembly takes about 15 minutes with no extra tools."

Each is a fine thought. None of them could be dropped from the guide it was in
without the guide losing anything, which is the test.

**Before you finish a guide, scan `howWeEvaluated`, every `howToChoose` note,
`maintenance`, the FAQ answers and every closing line for sentences with no
chair name and no number in them.** That is where portable closers live. Fix
them by doing the arithmetic or naming the pick: not "prices move, so the cap is
a ceiling", but "the FLEXISPOT sits closest to the line here, so if anything
drifts above the cap it is that one". The specific version is also the more
useful sentence, which is the point.

**A category rule must reach the reader through this guide's own numbers.** This
is where wave 3 lost a whole round. Told that every dining guide must give the
seat height against the table, the writer put the rule itself on ten pages as
one portable sentence: "A seat 17 to 19 inches off the floor suits a 29 to 30
inch table, which leaves 10 to 12 inches below the apron." True, useful, and
duplicate content. Do the arithmetic for the picks in front of you instead: "The
IRONCK sits at 18.5 inches, so under a 30 inch table it leaves 11.5 inches of
thigh room, and the Furmax at 17.1 inches leaves nearly 13." That version cannot
be copied to another guide, and it is the more useful sentence. Deriving a figure
this way, by subtracting a published number from a stated convention, is honest
work and the provenance gates allow it.

**Never write a sentence that puts us in contact with a chair, in any voice.**
The banned list catches "we tested" and "we measured". It now also catches the
passive form, because wave 3 shipped "Every chair was set against a 29 to 30 inch
table with a standard apron" to sixteen guides. Nobody set anything against
anything. A methodology entry says what we compared, not what we did to a chair:
"Published seat heights were read against the 29 to 30 inch convention, and the
picks that print no seat are named." Comparisons against an abstraction, such as
"set against torso length" or "against the 29 to 30 inch convention", are fine.

## Final report per slug
Picks kept out of the candidates, word count, metaTitle and metaDescription
lengths, the `finish.mjs` result. Then skipped slugs with reasons.
