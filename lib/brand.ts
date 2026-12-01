// ─── Central brand configuration ──────────────────────────────────────────────
export const BRAND_NAME = "ChairAdviser";
export const BRAND_TAGLINE = "Chairs, judged on the specs that decide comfort.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.chairadviser.com";

export const SITE_DESCRIPTION =
  "Independent buying guides for office chairs, gaming chairs, recliners, dining and outdoor seating. ChairAdviser compares ergonomics, materials, adjustment range and build.";

export const CONTACT_EMAIL = "hello@chairadviser.com";
export const SOCIAL_LINKS: { platform: string; url: string }[] = [];

// TODO: replace once the chairadviser.com Associates account is approved.
export const AMAZON_ASSOCIATE_TAG = "chairadviser-20";

export const AUDIENCE_DESCRIPTION =
  "People who sit for a living, families furnishing a home, and anyone who wants to understand what a chair actually does for their back before buying it.";

export const CONTENT_PILLARS = [
  { label: "Office Chairs", slug: "office-chairs" },
  { label: "Gaming Chairs", slug: "gaming-chairs" },
  { label: "Recliners & Lounge", slug: "recliners-lounge" },
  { label: "Dining & Kitchen", slug: "dining-kitchen" },
  { label: "Outdoor & Patio", slug: "outdoor-patio" },
  { label: "Seating Accessories", slug: "seating-accessories" },
] as const;

// ─── ChairAdviser Comfort Score methodology ──────────────────────────────────
export const RATING_CRITERIA = [
  { label: "Ergonomics and Support", weight: 30 },
  { label: "Adjustment Range and Fit", weight: 20 },
  { label: "Build Quality and Materials", weight: 20 },
  { label: "Comfort Over Long Sessions", weight: 15 },
  { label: "Assembly and Upkeep", weight: 10 },
  { label: "Value for Money", weight: 5 },
] as const;

export const DISCLOSURE_SHORT =
  "ChairAdviser is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no additional cost to you.";

export const DISCLOSURE_FULL =
  "ChairAdviser participates in affiliate programs, including the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. When you click a product link and make a purchase, we may earn a small commission at no additional cost to you. Our recommendations are based on published specifications, manufacturer documentation and patterns in verified buyer feedback. Our editorial opinions are independent and are never influenced by affiliate relationships.";
