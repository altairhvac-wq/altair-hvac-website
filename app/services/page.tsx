import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactCTA from "@/components/ContactCTA";
import CtaTextLink from "@/components/CtaTextLink";
import FinancingCTA from "@/components/FinancingCTA";
import LinkCardGrid from "@/components/LinkCardGrid";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import ServiceCardsGrid from "@/components/ServiceCardsGrid";
import WhenToCallUs from "@/components/WhenToCallUs";
import { guidePath } from "@/lib/content/guides";
import { servicePagePath, servicePages } from "@/lib/content/service-pages";
import { services } from "@/lib/content/services";
import { PHONE, PHONE_HREF, SERVICE_AREA } from "@/lib/constants";
import { CONTACT_ESTIMATE_URL } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "HVAC Services",
  description: `AC repair, furnace repair, installation, maintenance, and indoor air quality for homeowners in ${SERVICE_AREA}.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={SERVICE_AREA}
        title="Heating & Cooling Services for Your Home"
        description="From a broken AC in July to a furnace that will not start in January, we help local homeowners get comfortable again — with clear answers and careful work."
        primaryCta={{ label: `Call ${PHONE}`, href: PHONE_HREF }}
        secondaryCta={{ label: "Request an estimate", href: CONTACT_ESTIMATE_URL }}
      />
      <Breadcrumbs trail={[{ name: "Services", path: "/services" }]} />

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Service Details"
            title="Find Your Service"
            description="Each page explains what the work covers, the warning signs to watch for, what happens on the visit, and answers to common questions."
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
            Want to check a few things first? Our{" "}
            <CtaTextLink href="/guides">homeowner guides</CtaTextLink> cover{" "}
            <CtaTextLink href={guidePath("furnace-blowing-cold-air")}>
              a furnace blowing cold air
            </CtaTextLink>
            ,{" "}
            <CtaTextLink href={guidePath("ac-running-not-cooling")}>
              an AC that runs but does not cool
            </CtaTextLink>
            , and more.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Do"
            title="Services We Provide"
            description="Each service below explains why it matters, what we do, and warning signs that it may be time to call."
          />
          <div className="mt-12">
            <ServiceCardsGrid services={services} />
          </div>
          <p className="mt-10 text-center text-slate-600">
            Not sure what you need?{" "}
            <CtaTextLink href="/contact">Contact us</CtaTextLink> — describe the
            problem and we will point you in the right direction. See our{" "}
            <CtaTextLink href="/service-areas">service areas</CtaTextLink>
            .
          </p>
        </div>
      </section>

      <WhenToCallUs />
      <FinancingCTA />
      <ContactCTA />
    </>
  );
}
