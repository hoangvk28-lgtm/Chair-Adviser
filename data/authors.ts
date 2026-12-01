export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  longBio: string[];
  avatarUrl?: string;
  coverUrl?: string;
  isPerson?: boolean; // true -> Person schema; false/undefined -> Organization
  expertise: string[];
  focus: { label: string; value: string }[];
  social: { platform: string; url: string; label: string }[];
  editorial: {
    process: string;
    independence: string;
  };
}

// NOTE: every statement here must be factual. Authority on this page comes from
// showing the method in specific detail, not from claimed years of experience,
// certifications, employers or awards. Do not add any of those unless the site
// owner supplies them and they are true: invented credentials are an E-E-A-T
// and FTC risk, and a single unverifiable claim undermines the whole page.
export const authors: Author[] = [
  {
    slug: "daniel-murray",
    name: "Daniel Murray",
    role: "Lead Seating Editor",
    avatarUrl: "/authors/daniel-murray.webp",
    coverUrl: "",
    isPerson: true,
    bio: "Daniel Murray leads ChairAdviser's buying guides. He works from manufacturer spec sheets, assembly manuals, warranty documents and patterns in verified owner feedback to turn vague seating claims into numbers a buyer can check against their own body and desk.",
    longBio: [
      "Daniel Murray is the lead editor behind ChairAdviser's buying guides. His job is to read the parts of a chair listing most buyers skip: the seat height range rather than the single headline height, which armrest axes a \"4D\" badge actually covers, the gas cylinder class, whether the base is nylon or cast aluminium, and the weight capacity the manufacturer is willing to warrant rather than the one in the marketing copy.",
      "Every guide starts from two questions: who does this chair physically fit, and how will it feel after six hours instead of six minutes? Answering the first means comparing published seat width, seat depth, backrest height and height range against real body dimensions, because a chair that supports a 6'2\" frame often leaves a 5'2\" user with no foot contact and no thigh clearance. Answering the second means separating foam density from seat thickness, a genuine height-and-depth-adjustable lumbar from a fixed bulge moulded into the backrest, and a recline that locks at a chosen angle from one that only free-rocks.",
      "He treats ownership as part of the purchase, not an afterthought. That means checking whether casters and cylinders are standard sizes a buyer can replace for a few dollars or proprietary parts that make a worn chair disposable, how the upholstery is specified for cleaning, how many bolts and how much torque the assembly actually takes, and what the warranty excludes: a \"10-year warranty\" that covers only the frame while the foam, mesh and mechanism carry two years is a different promise from one that covers all of them.",
      "Where a listing is inconsistent or silent, the guides say so rather than filling the gap with a plausible guess. A missing weight capacity, a seat depth quoted without a measurement method, or a BIFMA reference that names no specific standard gets flagged in the copy, because an unverifiable figure is information the reader needs about the seller, not about the chair.",
    ],
    expertise: [
      "Ergonomic and task chairs",
      "Gaming and long-session seating",
      "Recliners and lift chairs",
      "Dining chairs and bar stools",
      "Outdoor, folding and camping seating",
      "Cushions, lumbar supports and chair accessories",
    ],
    focus: [
      { label: "Role", value: "Lead Seating Editor" },
      { label: "Covers", value: "Office, gaming, recliner, dining, outdoor and accessories" },
      { label: "Method", value: "Spec sheets, manuals, warranty terms, owner feedback patterns" },
      { label: "Standard", value: "Published measurement ranges over marketing labels" },
    ],
    social: [],
    editorial: {
      process:
        "Each guide compares current models side by side on their published measurements, materials, adjustment ranges and documentation, then maps every pick to the body sizes, desk heights, rooms and sitting hours it genuinely suits. Picks are ranked against fixed criteria that are the same in every guide, and any claim a listing cannot support is flagged in the copy rather than repeated.",
      independence:
        "Rankings are never sold and no brand sees a guide before it publishes. ChairAdviser earns affiliate commissions through Amazon links, and commission rates play no part in which chair is recommended, how it is ranked, or what its drawbacks section says.",
    },
  },
];

export const DEFAULT_AUTHOR_SLUG = "daniel-murray";
export const DEFAULT_AUTHOR_NAME = "Daniel Murray";

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug);
}

export function getAuthorByName(name: string): Author | undefined {
  return authors.find((a) => a.name.toLowerCase() === name.toLowerCase());
}

export function getDefaultAuthor(): Author {
  return authors.find((a) => a.slug === DEFAULT_AUTHOR_SLUG)!;
}

export function authorToSlug(name: string): string {
  const match = getAuthorByName(name);
  if (match) return match.slug;
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
