import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactCTA from "@/components/ContactCTA";
import CtaTextLink from "@/components/CtaTextLink";
import LinkCardGrid from "@/components/LinkCardGrid";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import SourcesList from "@/components/SourcesList";
import TownLinks from "@/components/TownLinks";
import { getGuide, guidePath } from "@/lib/content/guides";
import { servicePagePath, servicePages } from "@/lib/content/service-pages";
import { getTownPage, townPages } from "@/lib/content/towns";
import {
  BUSINESS_HOURS,
  COMPANY_NAME,
  GOOGLE_PROFILE_URL,
  LICENSING_STATEMENT,
  PHONE,
  PHONE_HREF,
} from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

type TownPageProps = {
  params: Promise<{ town: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return townPages.map((town) => ({ town: town.slug }));
}

export async function generateMetadata({
  params,
}: TownPageProps): Promise<Metadata> {
  const { town: slug } = await params;
  const town = getTownPage(slug);
  if (!town) return {};
  return pageMetadata({
    title: town.metaTitle,
    description: town.metaDescription,
    path: `/service-areas/${town.slug}`,
  });
}

export default async function TownPage({ params }: TownPageProps) {
  const { town: slug } = await params;
  const town = getTownPage(slug);
  if (!town) notFound();

  const path = `/service-areas/${town.slug}`;
  const alsoServed = ["Bountiful", "Ogden"].filter(
    (name) => !town.nearby.includes(name),
  );

  const guideCards = town.guides.flatMap((guideSlug) => {
    const guide = getGuide(guideSlug);
    return guide
      ? [{ href: guidePath(guide.slug), title: guide.title, description: guide.summary }]
      : [];
  });

  return (
    <>
      <PageHero
        eyebrow={`${town.name}, Utah`}
        title={`Furnace & AC Service in ${town.name}`}
        description={town.heroDescription}
        primaryCta={{ label: "Request an Estimate", href: "/contact" }}
        secondaryCta={{ label: `Call ${PHONE}`, href: PHONE_HREF }}
      />
      <Breadcrumbs
        trail={[
          { name: "Service Areas", path: "/service-areas" },
          { name: town.name, path },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={town.county} title={town.aboutHeading} />
          <div className="mt-8 space-y-6 leading-relaxed text-slate-600">
            {town.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={town.focusEyebrow}
            title={town.focusHeading}
            description={town.focusIntro}
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {town.focusTips.map((tip) => (
              <li
                key={tip.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-base font-semibold text-slate-900">{tip.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tip.description}
                </p>
              </li>
            ))}
          </ul>
          {guideCards.length > 0 ? (
            <div className="mt-14">
              <h3 className="text-xl font-semibold text-slate-900">
                Related homeowner guides
              </h3>
              <div className="mt-6">
                <LinkCardGrid items={guideCards} cta="Read the guide" />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={`Services in ${town.name}`}
            title="Heating and Cooling for Your Home"
            description={`${COMPANY_NAME} repairs, maintains and replaces furnaces, central air conditioners and heat pumps. On every job, we find the problem, you get the price before any work, and we test the system before we leave.`}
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
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-500">
            {LICENSING_STATEMENT}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={`Around ${town.name}`} title="Nearby Towns We Serve" />
          <div className="mt-8 space-y-6 leading-relaxed text-slate-600">
            <p>
              Near {town.name}, we also work in <TownLinks towns={town.nearby} />,
              and across Davis County
              {alsoServed.length > 0 ? (
                <>
                  , plus <TownLinks towns={alsoServed} />
                </>
              ) : null}
              . See{" "}
              <CtaTextLink href="/service-areas">all of our service areas</CtaTextLink>,
              or <CtaTextLink href="/contact">send us your address</CtaTextLink> and
              we will tell you whether we cover your street.
            </p>
            <p>
              Hours: {BUSINESS_HOURS.days}, {BUSINESS_HOURS.time}. Call{" "}
              <a href={PHONE_HREF} className="font-medium text-slate-900 underline underline-offset-4">
                {PHONE}
              </a>
              , or find us on{" "}
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-900 underline underline-offset-4"
              >
                Google Maps
              </a>
              .
            </p>
          </div>
          <div className="mt-10">
            <SourcesList sources={town.sources} title={`Sources for the facts about ${town.name}`} />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
