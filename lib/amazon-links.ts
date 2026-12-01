import { AMAZON_ASSOCIATE_TAG as TAG } from "@/lib/brand";

const search = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${TAG}`;

export const amazonSearchLinks: Record<string, string> = {
  "office-chairs": search("ergonomic office chair"),
  "gaming-chairs": search("gaming chair"),
  "recliners-lounge": search("recliner chair"),
  "dining-kitchen": search("dining chairs set"),
  "outdoor-patio": search("patio chairs outdoor"),
  "seating-accessories": search("seat cushion lumbar support"),
};

export const heroChipLinks = [
  { label: "Office Chairs", href: amazonSearchLinks["office-chairs"] },
  { label: "Gaming Chairs", href: amazonSearchLinks["gaming-chairs"] },
  { label: "Recliners", href: amazonSearchLinks["recliners-lounge"] },
  { label: "Outdoor & Patio", href: amazonSearchLinks["outdoor-patio"] },
];
