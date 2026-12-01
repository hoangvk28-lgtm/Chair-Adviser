# Guide build log

Newest first. One entry per batch. The coordinator writes this, not the writers.

## Standing note: two family groups are split across writers
`best-kneeling-chair` sits with batch 1 writer A while its cap siblings
(`-under-150`, `-under-300`) land in batch 10 A. `best-big-and-tall-office-chair`
sits with batch 1 writer B while its caps land in batch 6 B. This happened
because batch 1 was launched before `assign-batches.mjs` existed, so it is
pinned to the lists those writers already hold. The later writer must be told
explicitly: the base guide is already published, so give the cap guide a
different lineup order and a different lead criterion, and reuse at most 2 picks
from it. Every other family group sits with exactly one writer.

## 2026-12-01 Batch 1 (done, 45 guides)
- **Both writers finished their lists, then both needed a dedupe round.** This
  is the batch that exposed a structural hole: `selfcheck.mjs` reads one guide
  at a time, so a writer producing 23 guides from one product pool passed every
  per-slug check and still shipped one sentence on 14 pages. Writer A: 68 shared
  sentences. Writer B: 36 shared, plus 481 near-duplicate pairs.
- Writer A then fixed its exact duplicates with a script that swapped the topic
  noun. That cleared `cross-dupe` and left 39 pairs at 0.90 similarity, so
  `near-dupe.mjs` was added as the second gate. Later writers are told about
  this specific failure in the brief, with the worked example.
- Verification that passed on both writers without rework: selfcheck, ASIN
  provenance against the junk-filtered pool (not the raw candidates), the voice
  gate, and sibling lineup overlap (writer A: 0 pairs sharing 4+ of 6 picks, 89
  distinct ASINs across 23 guides).
- One content removal by the coordinator: `best-saddle-chair` carried "a
  hygienist sat on thirty stools and only two fit", taken from a search snippet.
  A specific count with no verifiable source is a fabricated statistic under
  section 4 even when a snippet carries it. The behaviour was kept, the number
  removed.

- Plan: `scripts/clone/plan-500.mjs` emits 500 curated topics into
  `scripts/clone/source-index.json`. 6 categories, 24 clusters, 129 topics with
  a price cap. 0 exact duplicate slugs, 0 near-duplicate collisions against the
  32 published slugs. Four best-list topics were dropped because their
  normalized key collided with a published informational guide
  (`best-office-chair-with-lumbar-support` against `office-chair-lumbar-support-guide`).
- Batch 1 split by whole cluster so the two writers never write the same
  research file: writer A takes pain-relief and alt-seating, writer B takes
  sizing-fit.
- Stage A: `node scripts/clone/next-batch.mjs 60 pain-relief,alt-seating,sizing-fit`
- Prefilter skipped 2 topics before any writer token was spent:
  `best-leaning-chair` (1 real product) and
  `best-office-chair-with-high-seat-height` (3, under the minimum of 4).
- Batch assignment for all 500 topics is now computed by
  `scripts/clone/assign-batches.mjs`, which writes `batch` and `writer` onto
  every row and emits the 20 writer list files. Rules: a writer slot holds at
  most 27 topics; a family (a product plus its price-cap siblings) is never
  split across writers; no batch has both writers touching the same cluster, so
  each research file has exactly one author. See `docs/batch-assignment.md`.
- Batch 2 data was prefetched while batch 1 was being written:
  features, materials and floors-mobility, 46 topics, 0 too thin.
- Final dedupe state: writer A 68 exact then 39 near-duplicate pairs, settled at
  16 that are genuine shared facts (same chair, same standard, or different
  numbers in the same sentence shape). Writer B 36 exact and 481 near-duplicate
  pairs, settled at 0 by rewriting around each guide's own picks and numbers.
  The coordinator then ran both gates over all 45 guides TOGETHER, which neither
  writer could do, and found 1 exact and 2 near-duplicate pairs spanning the two
  lists. One was rewritten, the assembly-time pair was kept as two true facts.
- Two coordinator rewrites of methodology boilerplate. The first used "We
  measured", which `selfcheck.mjs` rejected as a hands-on claim: the gate caught
  the coordinator, which is the point of it.
- Writer cost: ~607k and ~655k subagent tokens, 158 and 159 tool uses, for 23
  and 22 guides including two dedupe rounds each. Roughly 6 to 10 tool calls per
  article against a brief budget of 5.
- **The brief's word budgets are too low.** Both writers' first drafts landed at
  3,600 to 4,000 words against a 4,200 floor, every single time, so every
  article needed 2 to 6 padding rounds. That is the exact failure the playbook
  warns about. Raise the per-section budgets before batch 2, or 455 more
  articles will each pay the same tax.
- Gate at commit: typecheck clean, lint clean, build printed both success lines,
  0 visible prices across 45 pages, 0 dashes, 0 bracket labels, 0 voice-gate
  hits, 0 doubled brand suffixes, 0 trailing-slash canonicals, 0 asset 404s.
  99 sitemap entries, 84 guide pages built.

## 2026-12-01 Pilot, written in the main session
- `best-ergonomic-office-chair-for-back-pain`, `best-mesh-office-chair`.
- Written before the writer pipeline existed, to shake out the rules. Both pass
  `selfcheck.mjs` at 5,848 and 5,887 words.
- These two established the Voice rules now in CLAUDE.md section 4 and the
  banned-phrase list in `selfcheck.mjs`.
