import type { NavLink } from "@/components/MobileNav";

/**
 * Service pages for the header menu. Kept as plain links (not imported from
 * lib/content/service-pages) so the page content never ships in client JS.
 * Every href must match a slug in lib/content/service-pages.ts.
 */
export const serviceNavLinks: NavLink[] = [
  { href: "/services/furnace-repair", label: "Furnace Repair" },
  { href: "/services/ac-repair", label: "AC Repair" },
  { href: "/services/heat-pump-repair", label: "Heat Pump Repair & Service" },
  { href: "/services/furnace-ac-tune-up", label: "Furnace & AC Tune-Ups" },
  { href: "/services/furnace-replacement", label: "Furnace Replacement" },
  { href: "/services/ac-replacement", label: "AC Replacement & Installation" },
];

export const mainNavLinks: NavLink[] = [
  { href: "/services", label: "Services", children: serviceNavLinks },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/financing", label: "Financing" },
  { href: "/contact", label: "Contact" },
];

export const footerNavLinks: NavLink[] = [
  ...mainNavLinks.map(({ href, label }) => ({ href, label })),
  { href: "/", label: "Home" },
];
