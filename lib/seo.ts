import type { Metadata } from "next";
import { COMPANY_NAME, SITE_URL } from "@/lib/constants";

/** Stable id for the HVACBusiness node in the root layout's JSON-LD. */
export const BUSINESS_ID = `${SITE_URL}/#business`;

/**
 * Towns named in structured data. Keep this to places we actually serve;
 * the public pages list the same towns.
 */
export const AREA_SERVED_TOWNS = [
  "Layton",
  "Roy",
  "Clearfield",
  "Kaysville",
  "Syracuse",
  "Clinton",
  "Farmington",
  "Bountiful",
  "Ogden",
] as const;

export const areaServedJsonLd = [
  ...AREA_SERVED_TOWNS.map((town) => ({
    "@type": "City",
    name: `${town}, Utah`,
  })),
  { "@type": "AdministrativeArea", name: "Davis County, Utah" },
];

export function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

type PageMetadataInput = {
  /** Page title without the site name; the root layout template adds it. */
  title: string;
  description: string;
  /** Root-relative path, e.g. "/services/furnace-repair". */
  path: string;
  type?: "website" | "article";
};

/**
 * Title, description, canonical and Open Graph for one page. Page-level
 * `openGraph` replaces the layout's object entirely, so every field is set
 * here rather than relying on inheritance.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${COMPANY_NAME}`,
      description,
      url: path,
      siteName: COMPANY_NAME,
      locale: "en_US",
      type,
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export type FAQItem = { question: string; answer: string };

export function faqJsonLd(items: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serviceJsonLd({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: {
      "@type": "HVACBusiness",
      "@id": BUSINESS_ID,
      name: COMPANY_NAME,
      url: SITE_URL,
    },
    areaServed: areaServedJsonLd,
  };
}

export const GUIDE_AUTHOR = {
  name: "Jeremiah Arn",
  role: `owner of ${COMPANY_NAME}`,
} as const;

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished,
    dateModified,
    author: {
      "@type": "Person",
      name: GUIDE_AUTHOR.name,
      jobTitle: "Owner",
      worksFor: { "@id": BUSINESS_ID },
    },
    publisher: {
      "@type": "HVACBusiness",
      "@id": BUSINESS_ID,
      name: COMPANY_NAME,
      url: SITE_URL,
    },
    image: `${SITE_URL}/opengraph-image`,
  };
}
