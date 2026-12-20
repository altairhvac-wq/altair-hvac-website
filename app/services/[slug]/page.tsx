import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactCTA from "@/components/ContactCTA";
import CtaTextLink from "@/components/CtaTextLink";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import LinkCardGrid from "@/components/LinkCardGrid";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import TownLinks from "@/components/TownLinks";
import { citiesWithPages } from "@/lib/content/cities";
import { getGuide, guidePath } from "@/lib/content/guides";
import {
  getServicePage,
  servicePagePath,
  servicePages,
} from "@/lib/content/service-pages";
import { LICENSING_STATEMENT, PHONE, PHONE_HREF } from "@/lib/constants";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: servicePagePath(page.slug),
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const path = servicePagePath(page.slug);

  const guideCards = page.relatedGuides.flatMap((guideSlug) => {
    const guide = getGuide(guideSlug);
    return guide
      ? [{ href: guidePath(guide.slug), title: guide.title, description: guide.summary }]
      : [];
  });

  const serviceCards = page.relatedServices.flatMap((serviceSlug) => {
    const related = getServicePage(serviceSlug);
    return related
      ? [{ href: servicePagePath(related.slug), title: related.name, description: related.summary }]
      : [];
  });

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: page.h1,
          serviceType: page.serviceType,
          description: page.metaDescription,
          path,
        })}
      />
      <JsonLd data={faqJsonLd(page.faqs)} />

      <PageHero
        eyebrow="Davis County & Roy, Utah"
        title={page.h1}
        description={page.heroDescription}
        primaryCta={{ label: "Request an Estimate", href: "/contact" }}
        secondaryCta={{ label: `Call ${PHONE}`, href: PHONE_HREF }}
      />
      <Breadcrumbs
        trail={[
          { name: "Services", path: "/services" },
          { name: page.name, path },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What It Covers"
            title={`What is included in ${page.phrase}`}
            description={page.coversIntro}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.covers.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Warning Signs"
            title="Signs it is time to call"
            description={page.signsIntro}
          />
          {page.safetyNote ? (
            <p
              role="note"
              className="mt-8 max-w-3xl rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm font-medium leading-relaxed text-amber-950"
            >
              <span className="font-semibold">Safety first: </span>
              {page.safetyNote}
            </p>
          ) : null}
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.signs.map((sign) => (
              <li
                key={sign.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-base font-semibold text-slate-900">{sign.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {sign.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Visit"
            title="What happens when we come out"
            description="The same process on every job: we find the problem, you get the price before any work, and we test before we leave."
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.visit.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <p className="text-sm font-semibold tabular-nums tracking-widest text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="mt-4 border-t border-slate-200 pt-5">
                  <h3 className="text-base font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-500">
            {LICENSING_STATEMENT}
          </p>
        </div>
      </section>

      <FAQSection
        eyebrow="Questions"
        title={`${page.name} FAQ`}
        items={page.faqs}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
          {guideCards.length > 0 ? (
            <div>
              <SectionHeader
                eyebrow="Homeowner Guides"
                title="Before you call"
                description="Plain-language guides on what you can safely check yourself, and what needs a technician."
              />
              <div className="mt-8">
                <LinkCardGrid items={guideCards} cta="Read the guide" />
              </div>
            </div>
          ) : null}

          <div>
            <SectionHeader eyebrow="Related Services" title="Other work we do" />
            <div className="mt-8">
              <LinkCardGrid items={serviceCards} cta="See the service" />
            </div>
            <p className="mt-6 text-sm text-slate-600">
              Or see <CtaTextLink href="/services">every service we offer</CtaTextLink>.
            </p>
          </div>

          <div className="max-w-3xl">
            <SectionHeader eyebrow="Where We Work" title="Serving Davis County and Roy" />
            <p className="mt-6 leading-relaxed text-slate-600">
              We offer {page.name.replace("&", "and")} in <TownLinks towns={citiesWithPages.map((city) => city.name)} />, plus
              Clinton, Farmington, Bountiful, Ogden, and the rest of Davis County.
              Not sure we cover your street?{" "}
              <CtaTextLink href="/service-areas">See our service areas</CtaTextLink>{" "}
              or <CtaTextLink href="/contact">send us your address</CtaTextLink>.
            </p>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
