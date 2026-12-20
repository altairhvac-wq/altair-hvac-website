import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactCTA from "@/components/ContactCTA";
import CtaTextLink from "@/components/CtaTextLink";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import TownLinks from "@/components/TownLinks";
import { guidePath } from "@/lib/content/guides";
import { services } from "@/lib/content/services";
import {
  BUSINESS_HOURS,
  COMPANY_NAME,
  GOOGLE_PROFILE_URL,
  PHONE,
  PHONE_HREF,
} from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

const PATH = "/service-areas/layton";

export const metadata: Metadata = pageMetadata({
  title: "Furnace & AC Service in Layton, UT",
  description:
    "Furnace repair, AC repair, tune-ups and new equipment for homes in Layton, Utah and nearby Kaysville, Syracuse, Clearfield and Clinton. Veteran-owned. Call or text.",
  path: PATH,
});

const NEARBY = ["Kaysville", "Syracuse", "Clearfield", "Clinton", "Farmington", "Roy"];

export default function LaytonPage() {
  return (
    <>
      <PageHero
        eyebrow="Layton, Utah"
        title="Furnace & AC Service in Layton"
        description={`${COMPANY_NAME} is a veteran-owned heating and air conditioning company based near Layton. We repair, maintain and replace furnaces, central air conditioners and heat pumps for Layton homeowners.`}
        primaryCta={{ label: "Request an Estimate", href: "/contact" }}
        secondaryCta={{ label: `Call ${PHONE}`, href: PHONE_HREF }}
      />
      <Breadcrumbs
        trail={[
          { name: "Service Areas", path: "/service-areas" },
          { name: "Layton", path: PATH },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Do in Layton"
            title="Heating and Cooling for Your Home"
            description="The work most Layton homes need through the year, from a furnace that won't light on a January night to an AC that quits in July."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                {service.href ? (
                  <CtaTextLink href={service.href} className="mt-3 inline-block text-sm">
                    Learn more about {service.title.toLowerCase().replace("ac ", "AC ")} →
                  </CtaTextLink>
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate-600">
            See the full list, and the warning signs for each, on our{" "}
            <CtaTextLink href="/services">services page</CtaTextLink>.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Layton Weather" title="Ready for Both Seasons" />
          <div className="mt-8 space-y-6 leading-relaxed text-slate-600">
            <p>
              Layton winters bring long stretches below freezing, and summers
              regularly push into the 90s. That means your furnace and your air
              conditioner both work hard, often within a few months of each other.
              A spring AC tune-up and a fall furnace tune-up catch worn parts
              before the first hot or cold snap, when every HVAC company in Davis
              County gets busy at once.
            </p>
            <p>
              When something does go wrong, we find the problem, tell you what we
              found and what it will cost before any work starts, and test the
              system before we leave.
            </p>
            <p>
              Before you call, our homeowner guides cover what you can safely
              check when a{" "}
              <CtaTextLink href={guidePath("furnace-blowing-cold-air")}>
                furnace blows cold air
              </CtaTextLink>{" "}
              or an{" "}
              <CtaTextLink href={guidePath("ac-running-not-cooling")}>
                AC runs but does not cool
              </CtaTextLink>
              , and what a{" "}
              <CtaTextLink href={guidePath("hvac-tune-up-checklist")}>
                tune-up should include
              </CtaTextLink>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Around Layton" title="Nearby Towns We Serve" />
          <div className="mt-8 space-y-6 leading-relaxed text-slate-600">
            <p>
              Besides Layton, we work in <TownLinks towns={NEARBY} /> and the rest
              of Davis County, plus Bountiful and Ogden. Not sure we cover your street?{" "}
              <CtaTextLink href="/contact">Send us your address</CtaTextLink> and we
              will let you know.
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
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
