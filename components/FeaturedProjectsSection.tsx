import Button from "@/components/Button";
import ProjectGalleryGrid from "@/components/ProjectGalleryGrid";
import SectionHeader from "@/components/SectionHeader";
import { getFeaturedGalleryProjects } from "@/lib/content/projects-gallery";

/**
 * Before-and-after photos of our own completed jobs. Until the first jobs are
 * photographed there are none, and the section says so plainly rather than
 * showing examples.
 */
export default function FeaturedProjectsSection() {
  const featuredProjects = getFeaturedGalleryProjects();

  if (featuredProjects.length === 0) {
    return (
      <section id="projects" className="bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Project Gallery"
            title="Real Work, Documented"
            description="We're a new company, so this gallery starts empty. Before-and-after photos of our own jobs go here as each one is completed. No stock photos, no borrowed examples."
          />
          <div className="mt-10 text-center">
            <Button href="/contact" variant="primary">
              Request an Estimate
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="bg-stone-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Gallery"
          title="Real Work, Documented"
          description="Before-and-after photos from repairs and installations in our service area. More projects are added as jobs are completed and photographed."
        />

        <div className="mt-12">
          <ProjectGalleryGrid projects={featuredProjects} />
        </div>
      </div>
    </section>
  );
}
