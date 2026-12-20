export type ServiceCity = {
  name: string;
  description: string;
  /** The city's own page, when it has one. */
  href?: string;
};

export const davisCountyCities: ServiceCity[] = [
  {
    name: "Roy",
    href: "/service-areas/roy",
    description:
      "Heating and cooling repairs, installations, and tune-ups for homes in Roy and nearby neighborhoods.",
  },
  {
    name: "Layton",
    href: "/service-areas/layton",
    description:
      "AC, furnace, and heat pump service across Layton. Call with your address if you are unsure we cover your area.",
  },
  {
    name: "Clearfield",
    href: "/service-areas/clearfield",
    description:
      "Heating and cooling service in Clearfield — diagnostics, repairs, and new equipment when it is time.",
  },
  {
    name: "Kaysville",
    href: "/service-areas/kaysville",
    description:
      "Furnace and AC repairs, seasonal tune-ups, and new equipment for Kaysville homes.",
  },
  {
    name: "Syracuse",
    href: "/service-areas/syracuse",
    description:
      "Air conditioning and furnace service for Syracuse homes, from summer AC trouble to winter heat.",
  },
  {
    name: "Bountiful",
    description:
      "Heating and cooling repairs, installations, and tune-ups for homes in Bountiful and nearby neighborhoods.",
  },
  {
    name: "Ogden",
    description:
      "From summer AC issues to winter furnace trouble — we serve Ogden homeowners when comfort matters.",
  },
];

/** Towns that have their own page, for nav, footer and cross-links. */
export const citiesWithPages = davisCountyCities.filter(
  (city): city is ServiceCity & { href: string } => Boolean(city.href),
);

export function cityHref(name: string) {
  return davisCountyCities.find((city) => city.name === name)?.href;
}
