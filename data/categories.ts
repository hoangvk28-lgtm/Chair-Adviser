export interface Category {
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  icon: string;
  color: string;
  subcategories: string[];
}

export const categories: Category[] = [
  {
    slug: "office-chairs",
    name: "Office Chairs",
    description:
      "Task chairs, executive chairs, mesh chairs, drafting stools and kneeling chairs, compared on lumbar support, seat depth, armrest adjustment range and the frame details that decide whether a chair survives five years of daily use.",
    shortDescription: "Task, mesh and executive chairs for full workdays.",
    icon: "Office",
    color: "#2F6F5E",
    subcategories: [],
  },
  {
    slug: "gaming-chairs",
    name: "Gaming Chairs",
    description:
      "Racing-style and ergonomic gaming chairs, rated on recline range, lumbar and neck pillow design, foam density, base and caster rating, and how each one holds up over long sessions rather than how it photographs.",
    shortDescription: "Racing-style and ergonomic chairs built for long sessions.",
    icon: "Gaming",
    color: "#1F2933",
    subcategories: [],
  },
  {
    slug: "recliners-lounge",
    name: "Recliners & Lounge",
    description:
      "Recliners, lift chairs, gliders, accent chairs and lounge seating, explained in terms of recline mechanism, wall clearance, weight capacity, upholstery durability and the frame construction under the padding.",
    shortDescription: "Recliners, lift chairs, gliders and accent seating.",
    icon: "Recliner",
    color: "#2F6F5E",
    subcategories: [],
  },
  {
    slug: "dining-kitchen",
    name: "Dining & Kitchen",
    description:
      "Dining chairs, bar and counter stools, bench seating and folding chairs, compared on seat height match, weight rating, material care, stackability and how well each one handles daily family use.",
    shortDescription: "Dining chairs, bar stools, benches and folding seats.",
    icon: "Dining",
    color: "#1F2933",
    subcategories: [],
  },
  {
    slug: "outdoor-patio",
    name: "Outdoor & Patio",
    description:
      "Patio chairs, zero gravity loungers, Adirondack chairs, camping and folding chairs, judged on frame material and corrosion resistance, fabric UV rating, packed size and real weight capacity.",
    shortDescription: "Patio, zero gravity, Adirondack and camping chairs.",
    icon: "Outdoor",
    color: "#2F6F5E",
    subcategories: [],
  },
  {
    slug: "seating-accessories",
    name: "Seating Accessories",
    description:
      "Seat cushions, lumbar supports, footrests, chair mats, casters, headrests and replacement parts, rated on material density, fit across chair types and whether they actually fix the problem they claim to.",
    shortDescription: "Cushions, lumbar supports, footrests, mats and casters.",
    icon: "Accessories",
    color: "#1F2933",
    subcategories: [],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
