import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FeaturedGuides } from "@/components/sections/FeaturedGuides";
import { ProductCard } from "@/components/product/ProductCard";
import { CategoryComparisonTable } from "@/components/product/CategoryComparisonTable";
import { AffiliateDisclosureBar } from "@/components/affiliate/AffiliateDisclosureBar";
import { Badge } from "@/components/ui/Badge";
import { CategoryHeroBanner } from "@/components/sections/CategoryHeroBanner";
import { categories } from "@/data/categories";
import {
  getCategoryBySlug,
  getAllCategories,
} from "@/lib/helpers";
import { getPublicProductsForCategoryHub } from "@/lib/public-products";
import { getPublicGuidesByCategory } from "@/lib/public-guides";
import { buildMetadata, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 604800;

// ─── Per-category editorial educational topics ────────────────────────────────

interface EducationalTopic {
  question: string;
  href?: string;      // internal route if guide exists
  comingSoon?: boolean;
}

// All topics are marked comingSoon until a real guide is published for that
// slug — avoids linking to guide pages that don't exist yet.
const educationalTopics: Record<string, EducationalTopic[]> = {
  "office-chairs": [
    { question: "Seat height range vs your desk: how to work out the number you need", comingSoon: true },
    { question: "Real lumbar adjustment vs a moulded bulge in the backrest", comingSoon: true },
    { question: "Mesh, foam or hybrid seats: what each one trades away", comingSoon: true },
  ],
  "gaming-chairs": [
    { question: "Racing-style vs ergonomic: which actually suits long sessions", comingSoon: true },
    { question: "Foam density, cold-cure foam and why cheap padding flattens", comingSoon: true },
    { question: "Gas cylinder classes and base materials, decoded", comingSoon: true },
  ],
  "recliners-lounge": [
    { question: "Wall-hugger vs standard recliners: measuring your clearance", comingSoon: true },
    { question: "Manual, power and lift recliners compared", comingSoon: true },
    { question: "Upholstery: leather, faux leather, microfibre and performance fabric", comingSoon: true },
  ],
  "dining-kitchen": [
    { question: "Counter vs bar stool height: matching seat height to your worktop", comingSoon: true },
    { question: "Weight ratings and joinery: what makes a dining chair last", comingSoon: true },
    { question: "Upholstered, wood or plastic dining seats for daily family use", comingSoon: true },
  ],
  "outdoor-patio": [
    { question: "Aluminium, steel and resin wicker frames in real weather", comingSoon: true },
    { question: "Zero gravity chairs: what the recline actually does for your back", comingSoon: true },
    { question: "Fabric UV ratings and why outdoor seats fail first at the seams", comingSoon: true },
  ],
  "seating-accessories": [
    { question: "Memory foam vs gel seat cushions, and who each one suits", comingSoon: true },
    { question: "Fitting a lumbar support to a chair that has none", comingSoon: true },
    { question: "Chair mats: pile height, thickness and floor type", comingSoon: true },
  ],
};


// ─── Static generation ────────────────────────────────────────────────────────

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return buildMetadata({
    title: `${category.name} Buying Guides`,
    description: `Browse ${category.name.toLowerCase()} buying guides and product reviews on ChairAdviser, compared on support, adjustment range, materials and long-term value.`,
    path: `/categories/${slug}`,
  });
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const [guides, products] = await Promise.all([
    getPublicGuidesByCategory(slug),
    getPublicProductsForCategoryHub(category),
  ]);
  const relatedCategories = getAllCategories().filter((c) => c.slug !== slug);
  const topics = educationalTopics[slug] ?? [];
  const guideProductCount = guides.reduce((sum, g) => sum + g.recommendedProductIds.length, 0);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Categories", item: `${SITE_URL}/categories` },
      { "@type": "ListItem", position: 3, name: category.name, item: `${SITE_URL}/categories/${slug}` },
    ],
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name}, ChairAdviser`,
    description: category.description,
    url: `${SITE_URL}/categories/${slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }} />
      <Container className="py-10">

      {/* ── 1. Breadcrumbs ──────────────────────────────────────────────── */}
      <Breadcrumbs
        crumbs={[
          { label: "Categories", href: "/categories" },
          { label: category.name },
        ]}
      />

      {/* ── 2. Category hero banner ─────────────────────────────────────── */}
      <div className="mt-6">
        <CategoryHeroBanner
          category={category}
          productCount={guideProductCount}
          guideCount={guides.length}
          topProductName={products[0]?.name}
          topProductScore={products[0]?.scores?.overall}
          topProductSlug={products[0]?.slug}
        />
      </div>

      {/* Jump links */}
      <div className="flex flex-wrap gap-2 mb-10">
        <span className="text-xs text-ink-muted self-center mr-1">Jump to:</span>
        {guides.length > 0 && (
          <a href="#buying-guides" className="text-xs px-3 py-1.5 rounded-badge bg-white border border-border text-ink-secondary hover:border-brand hover:text-brand transition-all font-medium">
            Buying Guides
          </a>
        )}
        {products.length > 0 && (
          <>
            <a href="#products" className="text-xs px-3 py-1.5 rounded-badge bg-white border border-border text-ink-secondary hover:border-brand hover:text-brand transition-all font-medium">
              Product Reviews
            </a>
            <a href="#compare" className="text-xs px-3 py-1.5 rounded-badge bg-white border border-border text-ink-secondary hover:border-brand hover:text-brand transition-all font-medium">
              Compare
            </a>
          </>
        )}
        {topics.length > 0 && (
          <a href="#guides" className="text-xs px-3 py-1.5 rounded-badge bg-white border border-border text-ink-secondary hover:border-brand hover:text-brand transition-all font-medium">
            Guides & Tips
          </a>
        )}
      </div>

      {/* ── 3. Featured buying guides ────────────────────────────────────── */}
      {guides.length > 0 && (
        <div id="buying-guides" className="mb-14 scroll-mt-20">
          <FeaturedGuides
            guides={guides}
            title={`${category.name} Buying Guides`}
            showAll={false}
          />
        </div>
      )}

      {/* ── 4. Popular product reviews ───────────────────────────────────── */}
      {products.length > 0 && (
        <section id="products" className="mb-14 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand">
                Product Reviews
              </span>
              <h2 className="text-2xl font-bold text-ink mt-1 tracking-tight">
                Top-Rated {category.name} Products
              </h2>
            </div>
            <Link prefetch={false}
              href={`/guide/${category.slug}`}
              className="text-sm font-semibold text-brand hover:text-brand-dark transition-colors flex items-center gap-1 shrink-0"
            >
              All guides →
            </Link>
          </div>

          <AffiliateDisclosureBar className="mb-5" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* ── 5. Comparison table ──────────────────────────────────────────── */}
      {products.length > 1 && (
        <section id="compare" className="mb-14 scroll-mt-20">
          <div className="mb-5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Quick Compare
            </span>
            <h2 className="text-2xl font-bold text-ink mt-1 mb-2 tracking-tight">
              {category.name}, Side-by-Side
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl">
              All {products.length} {category.name.toLowerCase()} products we evaluated, sorted by
              overall score. Click any product name to read the full review.
            </p>
          </div>
          <CategoryComparisonTable products={products} />
          <p className="mt-3 text-xs text-ink-muted">
            Scores are editorial Comfort Scores based on published specs.{" "}
            <Link prefetch={false} href="/how-we-review" className="text-brand hover:text-brand-dark font-medium transition-colors">
              How we score chairs →
            </Link>
          </p>
        </section>
      )}

      {/* ── 6. Educational guide links ───────────────────────────────────── */}
      {topics.length > 0 && (
        <section id="guides" className="mb-14 scroll-mt-20">
          <div className="mb-5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Guides & Tips
            </span>
            <h2 className="text-2xl font-bold text-ink mt-1 mb-2 tracking-tight">
              {category.name} Buying Advice
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl">
              Technical explainers on the specs that matter most in this category.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
            {topics.map((topic) => (
              <div key={topic.question}>
                {topic.comingSoon ? (
                  <div className="flex items-center gap-3 p-4 bg-bg rounded-lg border border-border opacity-70">
                    <svg
                      className="w-4 h-4 text-ink-muted shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                    </svg>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-ink-secondary leading-snug">{topic.question}</p>
                    </div>
                    <Badge variant="muted">Coming soon</Badge>
                  </div>
                ) : (
                  <Link prefetch={false}
                    href={topic.href!}
                    className="flex items-center gap-3 p-4 bg-white rounded-lg border border-border hover:border-brand/30 hover:shadow-card transition-all group"
                  >
                    <svg
                      className="w-4 h-4 text-brand shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                    </svg>
                    <p className="flex-1 text-sm font-medium text-ink group-hover:text-brand transition-colors leading-snug">
                      {topic.question}
                    </p>
                    <svg
                      className="w-4 h-4 text-ink-muted group-hover:text-brand group-hover:translate-x-0.5 transition-all shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── 7. Related categories ────────────────────────────────────────── */}
      {relatedCategories.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-ink mb-4 tracking-tight">Related Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCategories.map((cat) => (
              <Link prefetch={false}
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="group flex items-center gap-3 p-4 bg-white rounded-card border border-border hover:border-brand/30 hover:shadow-card transition-all"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-white text-xs font-bold"
                  style={{ backgroundColor: cat.color }}
                  aria-hidden="true"
                >
                  {cat.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-ink text-sm group-hover:text-brand transition-colors leading-snug">
                    {cat.name}
                  </p>
                  <p className="text-xs text-ink-muted mt-0.5 truncate">{cat.shortDescription}</p>
                </div>
                <svg
                  className="w-4 h-4 text-ink-muted group-hover:text-brand group-hover:translate-x-0.5 transition-all shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            ))}
          </div>
        </section>
      )}
      </Container>
    </>
  );
}
