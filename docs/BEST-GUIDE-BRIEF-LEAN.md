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
3. Research: check `docs/research/<cluster>.md`. Clusters: ergonomic-support,
   sizing-fit, materials-mesh, budget-caps, big-and-tall, gaming-crossover,
   task-chairs. If the file exists, use it and do NOT web search. If not, run 2
   WebSearch queries (how to choose, misleading listing specs, buying mistakes,
   year-three ownership), then write that file: 15 to 25 terse bullet facts, no
   sources, no fabricated stats.
4. Competitor scan, once per slug, cheap: ONE standard WebSearch for
   `best <mainKeyword>`. From result snippets only, never fetch pages. Note which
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
8. Aim for about 4,700 words. The gate is 4,200 to 6,000, so a draft near 4,200
   usually lands under the floor and costs you a padding round.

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
  "introParagraphs": ["70-90 words","70-90 words","70-90 words"],  // category framing ONLY: no brand, no spec number
  "expertTake": "60-80 words: how to decide, in what order, and what to ignore",
  "products": [{ "asin": "B0...", "badge": "distinct, e.g. Best overall / Best value / Best for X",
    "name": "Brand Model key-spec, <=70 chars, your wording",
    "specs": ["4-5 chips <=46 chars"], "specList": [{"label","value"} x6-8],
    "description": "3 paragraphs split by \n\n, 8-10 sentences, about 230 words: P1 the mechanism that earns its rank and who it is for; P2 dimensions and ranges with a named sibling comparison; P3 genuinely new information (assembly reality, year-three wear, a claim to discount, who it excludes)",
    "bestFor": "1 sentence naming the body or use it suits",
    "pros": ["4-5 x 55-90 chars, one clause, no label prefix"],
    "cons": ["2-3 x 55-90 chars, at least one substantive tradeoff"] } x5-7],
  "buyingCriteria": [{"criterion":"3-7 words","explanation":"4-5 sentences, ~110 words: the mechanism, a threshold with a real number, the mistake buyers make, and named picks from this lineup"} x6],
  "howWeEvaluated": [{"title","description":"3 sentences, ~70 words; one entry carries the single allowed \"we evaluated\""} x5],
  "howToChoose": [  // 5 or 6, every row and card ending at a named pick from THIS guide
    {"subheading":"Start from <the measurement that rules chairs out>","intro":"1-2 sentences","table":{"headers":["Your measurement","What you need","The pick that fits"],"rows":[...]},"note":"1 sentence"},
    {"subheading":"<Match the chair to the complaint>","intro":"...","table":{"headers":["What you feel","Why it happens","The pick that addresses it"],"rows":[...]},"note":"..."},
    {"subheading":"<A> versus <B>","intro":"...","cards":[{"label","text"} x4]},
    {"subheading":"<category-specific axis>","intro":"...","table":{...}},
    {"subheading":"What you give up going cheaper","intro":"...","cards":[{"label","text"} x4]} ],
  "specDecoder": [{"spec":"as a listing writes it","meaning":"2 sentences citing a lineup pick","watchFor":"1 sentence"} x7],
  "maintenance": [{"task","interval","why":"1-2 sentences tying back to a pick"} x5],
  "faq": [{"q","a":"3-4 sentences, ~85 words"} x7],  // genuinely different angles: is price worth it, two-type choice, a spec myth, fit for a named height, how long before it helps, what a standard covers
  "relatedGuides": [{"title","href":"/guide/<slug>"} x6] }  // verify every slug exists in data/guides/ first
```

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

## No padding by repetition, and no boilerplate across your guides
Never repeat a sentence to reach the word count. `selfcheck.mjs` rejects any
30+ character sentence appearing 3 or more times inside one guide.

**The harder rule: never reuse a sentence between two of your guides.** You are
writing many guides from one product pool and they all compete in the same
search results, so an identical sentence on two pages is duplicate content.
`selfcheck.mjs` cannot see this, because it only ever reads one guide. The
coordinator runs `node scripts/clone/cross-dupe.mjs <your list file> 45 2` and
sends it back to you if it finds anything, so save yourself the round trip.

Where this goes wrong, every time, is the sections that feel like procedure:
`howWeEvaluated`, `howToChoose` intro and note, `specDecoder`, and the safety or
budget line at the end of a section. Writing "The lower priced chairs here save
money in specific places" is the trap. Write what the cheap pick in THIS guide
actually gives up, and name it: "The NEO CHAIR is the cheapest route to a
locking tilt here, and it pays for that with a seat that stops at 19.1 inches."

Every sentence in a methodology or note field must carry something only this
guide can say: its own topic, a named pick from its own lineup, or a number from
its own data. That is also what makes the guide worth reading.

## Final report per slug
Picks kept out of the candidates, word count, metaTitle and metaDescription
lengths, the `finish.mjs` result. Then skipped slugs with reasons.
