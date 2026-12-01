import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { categories } from "@/data/categories";

export const metadata: Metadata = buildMetadata({
  title: "About ChairAdviser",
  description:
    "ChairAdviser publishes spec-driven buying guides for office chairs, gaming chairs, recliners, dining and outdoor seating. Here is who we are and how we work.",
  path: "/about-us",
});

const principles = [
  ["Measurements before slogans", "Every guide starts from the published figures: seat height range, seat depth and width, backrest height, recline angle, weight capacity, foam density. We explain what each one means and which ones sellers quote selectively."],
  ["Mechanism over marketing", "We explain how a chair works, a locking synchro-tilt versus a free rocker, a height-and-depth-adjustable lumbar versus a moulded bulge, mesh tension versus moulded foam, so you can judge any model, not just the ones we list."],
  ["Fit is personal, so we say who fits", "A chair that suits a 6'2\" frame can leave a 5'2\" user with no foot contact. Our picks name the body sizes, desk heights and sitting hours each chair actually suits, instead of calling one chair best for everyone."],
  ["Ownership, not unboxing", "A chair is a multi-year purchase. We weigh assembly, replaceable casters and cylinders, upholstery care and what the warranty genuinely covers as heavily as day-one comfort."],
  ["No paid rankings", "Brands cannot buy a position on ChairAdviser. Affiliate commissions fund the site and never change the order of our picks."],
];

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About ChairAdviser",
  url: `${SITE_URL}/about-us`,
  publisher: { "@type": "Organization", name: "ChairAdviser", url: SITE_URL },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <section className="bg-brand text-ink-inverse relative overflow-hidden">
        <div className="absolute inset-0 mf-grid-bg" aria-hidden="true" />
        <Container className="relative py-16 max-w-4xl">
          <p className="mf-spec uppercase text-cta mb-3">About us</p>
          <h1 className="text-white mb-4">We are chair people.</h1>
          <p className="text-lg text-white/70 max-w-2xl">
            ChairAdviser is an independent buying guide site for anyone who wants to understand a chair before paying for it: people who sit for a living, families furnishing a home, and anyone whose back has started asking questions.
          </p>
        </Container>
      </section>
      <Container className="py-14 max-w-4xl">
        <section className="mb-14 space-y-4 text-[17px] text-ink-secondary leading-relaxed">
          <p>
            Most product roundups stop at a feature list. We think that is where the useful part begins. A listing says &ldquo;ergonomic&rdquo;, but the figure that decides whether you can sit flat-footed is the seat height range, and a 17 to 21 inch chair is a different purchase from an 18.5 to 22 inch one. A listing says &ldquo;4D armrests&rdquo;, but what matters is whether they drop low enough to clear your desk. We write guides that make those differences obvious.
          </p>
          <p>
            ChairAdviser is not a store. We do not sell, stock or ship anything. When you click a product link you go to a retailer, usually Amazon, and we may earn a small commission at no extra cost to you. That commission is how the site is funded, and it never decides which chair we recommend.
          </p>
        </section>
        <section className="mb-14">
          <h2 className="mb-6">How we work</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {principles.map(([t, d], i) => (
              <div key={t} className="rounded-card border border-border bg-surface p-5">
                <span className="mf-spec text-cta">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg mt-1 mb-2">{t}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mb-14 rounded-card border border-border bg-surface p-6">
          <h2 className="text-2xl mb-3">What we do not claim</h2>
          <p className="text-ink-secondary leading-relaxed">
            Our guides are edited by <Link prefetch={false} href="/author/daniel-murray" className="font-semibold text-cta">Daniel Murray</Link>, our Lead Seating Editor. We evaluate chairs from manufacturer specifications, assembly manuals, warranty documents, owner feedback patterns and comparison against competing models. We do not claim to have sat in every chair we write about, and our Comfort Score is an editorial assessment, not a lab measurement.
          </p>
        </section>
        <section>
          <h2 className="text-2xl mb-4">What we cover</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link prefetch={false} key={c.slug} href={`/categories/${c.slug}`} className="px-4 py-2 rounded-btn border border-border bg-surface hover:border-cta hover:text-cta text-sm font-semibold">
                {c.name}
              </Link>
            ))}
            <Link prefetch={false} href="/how-we-review" className="px-4 py-2 rounded-btn bg-cta text-white text-sm font-semibold hover:bg-cta-dark">How we rate chairs →</Link>
          </div>
        </section>
      </Container>
    </>
  );
}
