import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { buildMetadata } from "@/lib/seo";
import { RATING_CRITERIA } from "@/lib/brand";

export const metadata: Metadata = buildMetadata({
  title: "How We Rate Chairs",
  description:
    "How ChairAdviser evaluates seating: the Comfort Score weighting, the specs we verify, and how we handle affiliate links and corrections.",
  path: "/how-we-review",
});

const detail: Record<string, string> = {
  "Ergonomics and Support": "Lumbar design (fixed moulding, adjustable height, adjustable depth), backrest height and shape, seat contour and front-edge relief, headrest coverage, and whether the tilt locks at a chosen angle or only free-rocks.",
  "Adjustment Range and Fit": "The published ranges rather than the adjustment count: seat height span, seat depth, backrest height, armrest axes and how low they drop, and the body sizes and desk heights each range genuinely covers.",
  "Build Quality and Materials": "Base material and rating, gas cylinder class, frame construction, foam density or mesh tension, upholstery specification, and the weight capacity the manufacturer is willing to warrant.",
  "Comfort Over Long Sessions": "How the chair behaves after hours rather than minutes: pressure distribution, seat edge pressure on the thighs, breathability, and whether the recline and lumbar stay where they are set.",
  "Assembly and Upkeep": "Box contents, bolt count and tools, realistic assembly time, cleaning requirements for the upholstery, and whether casters, cylinders and arm pads are standard replaceable parts or proprietary.",
  "Value for Money": "What the chair delivers relative to the other picks in the same comparison, over its expected service life and warranty term, not just on day one.",
};

export default function HowWeReviewPage() {
  return (
    <>
      <section className="bg-brand text-ink-inverse relative overflow-hidden">
        <div className="absolute inset-0 mf-grid-bg" aria-hidden="true" />
        <Container className="relative py-16 max-w-4xl">
          <p className="mf-spec uppercase text-cta mb-3">Methodology</p>
          <h1 className="text-white mb-4">How we rate chairs</h1>
          <p className="text-lg text-white/70 max-w-2xl">
            Every guide follows the same documented process. Here is what we look at, how much each factor counts, and what our Comfort Score does and does not mean.
          </p>
        </Container>
      </section>
      <Container className="py-14 max-w-4xl">
        <h2 className="mb-6">The Comfort Score</h2>
        <div className="space-y-4 mb-14">
          {RATING_CRITERIA.map((c) => (
            <div key={c.label} className="rounded-card border border-border bg-surface p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg">{c.label}</h3>
                <span className="mf-spec text-cta text-sm">{c.weight}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-bg mb-3"><div className="h-1.5 rounded-full bg-cta" style={{ width: `${c.weight * 3.33}%` }} /></div>
              <p className="text-sm text-ink-secondary leading-relaxed">{detail[c.label]}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-card border border-border bg-surface p-5">
            <h3 className="text-lg mb-2">Our sources</h3>
            <p className="text-sm text-ink-secondary leading-relaxed">Manufacturer spec sheets, assembly manuals and warranty documents, any named durability standard the seller cites (BIFMA X5.1 and the like, checked for what it actually covers), owner feedback patterns, and side-by-side comparison of competing models.</p>
          </div>
          <div className="rounded-card border border-border bg-surface p-5">
            <h3 className="text-lg mb-2">What it is not</h3>
            <p className="text-sm text-ink-secondary leading-relaxed">The Comfort Score is an editorial assessment. We do not claim lab measurements or hands-on sitting time with every model, and we never publish fake star ratings or prices.</p>
          </div>
          <div className="rounded-card border border-border bg-surface p-5">
            <h3 className="text-lg mb-2">Affiliate independence</h3>
            <p className="text-sm text-ink-secondary leading-relaxed">We earn commissions through Amazon links. Rankings are never sold, and commission rates play no part in which chair we recommend.</p>
          </div>
          <div className="rounded-card border border-border bg-surface p-5">
            <h3 className="text-lg mb-2">Corrections</h3>
            <p className="text-sm text-ink-secondary leading-relaxed">Measurements and materials change between production runs. If you spot an error, tell us through the contact page and we will verify and update the guide.</p>
          </div>
        </div>
      </Container>
    </>
  );
}
