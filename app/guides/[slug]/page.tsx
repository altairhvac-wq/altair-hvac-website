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
import SourcesList from "@/components/SourcesList";
import TownLinks from "@/components/TownLinks";
import { citiesWithPages } from "@/lib/content/cities";
import { getGuide, guidePath, guides } from "@/lib/content/guides";
import { getServicePage, servicePagePath } from "@/lib/content/service-pages";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { GUIDE_AUTHOR, articleJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: guidePath(guide.slug),
    type: "article",
  });
}

function formatDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const path = guidePath(guide.slug);

  const serviceCards = guide.relatedServices.flatMap((serviceSlug) => {
    const service = getServicePage(serviceSlug);
    return service
      ? [{ href: servicePagePath(service.slug), title: service.name, description: service.summary }]
      : [];
  });

  const guideCards = guide.relatedGuides.flatMap((guideSlug) => {
    const related = getGuide(guideSlug);
    return related
      ? [{ href: guidePath(related.slug), title: related.title, description: related.summary }]
      : [];
  });

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: guide.title,
          description: guide.metaDescription,
          path,
          datePublished: guide.datePublished,
          dateModified: guide.dateModified,
        })}
      />
      <JsonLd data={faqJsonLd(guide.faqs)} />

      <PageHero
        eyebrow="Homeowner Guide"
        title={guide.title}
        description={guide.summary}
      />
      <Breadcrumbs
        trail={[
          { name: "Guides", path: "/guides" },
          { name: guide.title, path },
        ]}
      />

      <article className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500">
            By <span className="font-medium text-slate-700">{GUIDE_AUTHOR.name}</span>,{" "}
            {GUIDE_AUTHOR.role}
            <span aria-hidden> · </span>
            <br className="sm:hidden" />
            Updated{" "}
            <time dateTime={guide.dateModified} className="font-medium text-slate-700">
              {formatDate(guide.dateModified)}
            </time>
          </p>

          {guide.safetyCallout ? (
            <p
              role="note"
              className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm font-medium leading-relaxed text-amber-950"
            >
              <span className="font-semibold">Safety first: </span>
              {guide.safetyCallout}
            </p>
          ) : null}

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate-700">
            {guide.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-slate-700">
                  {paragraph}
                </p>
              ))}
              {section.steps ? (
                <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-slate-700">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              ) : null}
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-slate-700">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="mt-14 grid gap-6 sm:grid-cols-2" aria-label="Who should handle what">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-lg font-semibold text-emerald-950">
                Safe for you to check
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-emerald-950">
                {guide.homeownerChecks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6">
              <h2 className="text-lg font-semibold text-rose-950">
                Leave to a professional
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-rose-950">
                {guide.proOnly.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <p className="mt-10 leading-relaxed text-slate-700">
            Still stuck? Call{" "}
            <a href={PHONE_HREF} className="font-semibold text-slate-900 underline underline-offset-4">
              {PHONE}
            </a>{" "}
            or <CtaTextLink href="/contact">send us a request</CtaTextLink>. We serve{" "}
            <TownLinks towns={citiesWithPages.map((city) => city.name)} /> and the rest
            of Davis County.
          </p>
        </div>
      </article>

      <FAQSection eyebrow="Questions" title="Frequently asked questions" items={guide.faqs} />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <SourcesList sources={guide.sources} />
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              This guide is general information for homeowners, not a substitute
              for an inspection of your equipment. Follow your equipment
              manufacturer&apos;s instructions, and in an emergency call 911.
            </p>
          </div>

          <div>
            <SectionHeader eyebrow="Related Services" title="When you need a technician" />
            <div className="mt-8">
              <LinkCardGrid items={serviceCards} cta="See the service" />
            </div>
          </div>

          {guideCards.length > 0 ? (
            <div>
              <SectionHeader eyebrow="More Guides" title="Keep reading" />
              <div className="mt-8">
                <LinkCardGrid items={guideCards} cta="Read the guide" />
              </div>
              <p className="mt-6 text-sm text-slate-600">
                Or browse <CtaTextLink href="/guides">all homeowner guides</CtaTextLink>.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
