export type ServiceCity = {
  name: string;
  description: string;
  /** The city's own page, when it has one. */
  href?: string;
};

export const davisCountyCities: ServiceCity[] = [
  {
    name: "Roy",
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
    description:
      "Heating and cooling service in Clearfield — diagnostics, repairs, and new equipment when it is time.",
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
