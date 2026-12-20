import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactCTA from "@/components/ContactCTA";
import CtaTextLink from "@/components/CtaTextLink";
import LinkCardGrid from "@/components/LinkCardGrid";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import { guidePath, guides } from "@/lib/content/guides";
import { servicePagePath, servicePages } from "@/lib/content/service-pages";
import { GUIDE_AUTHOR, pageMetadata } from "@/lib/seo";

const PATH = "/guides";

export const metadata: Metadata = pageMetadata({
  title: "Homeowner Heating & Cooling Guides",
  description:
    "Plain-language furnace and AC guides for homeowners: what to check when the heat or cooling quits, tune-up checklists, repair-or-replace advice, and carbon monoxide safety.",
  path: PATH,
});

export default function GuidesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Homeowner Guides"
        title="Heating & Cooling Guides for Homeowners"
        description="What you can safely check yourself, what needs a technician, and how to make good decisions about your furnace and air conditioner."
      />
      <Breadcrumbs trail={[{ name: "Guides", path: PATH }]} />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Start Here"
            title="Guides"
            description={`Written by ${GUIDE_AUTHOR.name}, ${GUIDE_AUTHOR.role}, with sources from ENERGY STAR, the EPA, the CPSC, the CDC, and equipment manufacturers listed on every guide.`}
          />
          <div className="mt-10">
            <LinkCardGrid
              items={guides.map((guide) => ({
                href: guidePath(guide.slug),
                title: guide.title,
                description: guide.summary,
              }))}
              cta="Read the guide"
            />
          </div>
          <p className="mt-10 max-w-3xl rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm font-medium leading-relaxed text-amber-950">
            <span className="font-semibold">In an emergency: </span>
            if a carbon monoxide alarm sounds or you smell gas, leave the house
            and call 911 from outside. Read our{" "}
            <CtaTextLink href={guidePath("carbon-monoxide-furnace-safety")}>
              carbon monoxide safety guide
            </CtaTextLink>{" "}
            before you need it.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Need a Technician?"
            title="Our services"
            description="When the guide says to call a pro, here is what that visit covers."
          />
          <div className="mt-10">
            <LinkCardGrid
              items={servicePages.map((service) => ({
                href: servicePagePath(service.slug),
                title: service.name,
                description: service.summary,
              }))}
              cta="See the service"
            />
          </div>
          <p className="mt-8 text-sm text-slate-600">
            See where we work on our{" "}
            <CtaTextLink href="/service-areas">service areas</CtaTextLink> page.
          </p>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
