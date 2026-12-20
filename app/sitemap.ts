import type { MetadataRoute } from "next";
import { guidePath, guides } from "@/lib/content/guides";
import { servicePagePath, servicePages } from "@/lib/content/service-pages";
import { townPages } from "@/lib/content/towns";
import { absoluteUrl } from "@/lib/seo";

const publicPaths = [
  "/",
  "/services",
  "/about",
  "/financing",
  "/contact",
  "/instant-estimate",
  "/service-areas",
  "/service-areas/layton",
  "/our-software",
  "/guides",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    ...publicPaths.map((path) => ({ url: absoluteUrl(path), lastModified: now })),
    ...servicePages.map((page) => ({
      url: absoluteUrl(servicePagePath(page.slug)),
      lastModified: now,
    })),
    ...townPages.map((town) => ({
      url: absoluteUrl(`/service-areas/${town.slug}`),
      lastModified: now,
    })),
    ...guides.map((guide) => ({
      url: absoluteUrl(guidePath(guide.slug)),
      lastModified: new Date(`${guide.dateModified}T12:00:00Z`),
    })),
  ];

  return pages;
}
