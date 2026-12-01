export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const mainNav: NavItem[] = [
  { label: "Office Chairs", href: "/categories/office-chairs" },
  { label: "Gaming Chairs", href: "/categories/gaming-chairs" },
  { label: "Recliners", href: "/categories/recliners-lounge" },
  { label: "Dining & Kitchen", href: "/categories/dining-kitchen" },
  { label: "Outdoor & Patio", href: "/categories/outdoor-patio" },
  { label: "Accessories", href: "/categories/seating-accessories" },
  { label: "How We Rate", href: "/how-we-review" },
];

export const footerNav = {
  categories: [
    { label: "Office Chairs", href: "/categories/office-chairs" },
    { label: "Gaming Chairs", href: "/categories/gaming-chairs" },
    { label: "Recliners & Lounge", href: "/categories/recliners-lounge" },
    { label: "Dining & Kitchen", href: "/categories/dining-kitchen" },
    { label: "Outdoor & Patio", href: "/categories/outdoor-patio" },
    { label: "Seating Accessories", href: "/categories/seating-accessories" },
  ],
  company: [
    { label: "How We Rate", href: "/how-we-review" },
    { label: "About", href: "/about-us" },
    { label: "All Guides", href: "/guide" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],
};
