/** The address the site answers at: the bare domain redirects here, so canonicals and the sitemap must use it. */
export const SITE_URL = "https://www.altairhvac.com";

export const COMPANY_NAME = "Altair Climate Control";
export const PHONE = "(801) 820-0323";
export const PHONE_HREF = "tel:+18018200323";
export const EMAIL = "altairhvac@gmail.com";

/**
 * Altair Operating System's Website Form: estimate requests go straight into
 * the Altair account as leads. The key comes from Altair: Settings >
 * Integrations > Website form (it is public by design: it can only create a
 * lead). Empty = not connected yet, and the form falls back to an email draft.
 */
export const ALTAIR_ORIGIN = "https://www.altair-op.com";
export const ALTAIR_FORM_KEY = "wf_YSNP39Nd6HlU1dJv90a577gG";

/** The Google Business Profile (Maps listing) for Altair Climate Control. */
export const GOOGLE_PROFILE_URL = "https://maps.google.com/?cid=4258199809633814900";

export const PRIMARY_CITIES = [
  "Roy",
  "Layton",
  "Clearfield",
  "Bountiful",
  "Ogden",
] as const;

export const SERVICE_AREA =
  "Roy, Layton, Clearfield, Bountiful, and Ogden, Utah";

/** A new company: say so plainly rather than counting years before the first job. */
export const FOUNDED_YEAR = 2026;

export const BUSINESS_HOURS = {
  days: "Monday – Saturday",
  time: "7:30 AM – 6:00 PM",
} as const;

export const LICENSING_STATEMENT =
  "Licensing and insurance are currently being finalized before we begin scheduling paid work.";

export const EMERGENCY_STATEMENT =
  "If you have an urgent heating or cooling issue, call us and we'll let you know our current availability.";

export const FINANCING_STATEMENT =
  "We are currently evaluating financing options for future customers.";
