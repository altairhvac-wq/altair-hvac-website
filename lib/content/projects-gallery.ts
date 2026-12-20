export type GalleryImage = {
  src: string;
  alt: string;
};

export type GalleryProject = {
  id: string;
  title: string;
  city: string;
  summary: string;
  category: string;
  beforeImage: GalleryImage;
  afterImage: GalleryImage;
};

/**
 * Documented jobs: add an entry here only for a real completed job, with its
 * own before and after photos in /public/images/projects/. Empty until the
 * first jobs are photographed; the home page says so instead of showing
 * examples.
 */
export const galleryProjects: GalleryProject[] = [];

export const FEATURED_GALLERY_COUNT = 3;

export function getFeaturedGalleryProjects(
  count = FEATURED_GALLERY_COUNT,
): GalleryProject[] {
  return galleryProjects.slice(0, count);
}
