import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import MobileStickyCallBar from "@/components/MobileStickyCallBar";
import {
  COMPANY_NAME,
  EMAIL,
  GOOGLE_PROFILE_URL,
  PHONE,
  SERVICE_AREA,
  SITE_URL,
} from "@/lib/constants";
import { BUSINESS_ID, areaServedJsonLd } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const siteDescription = `HVAC repair, installation, and maintenance for homeowners in ${SERVICE_AREA}. Free estimates — call or email, no obligation.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY_NAME} | Heating & Cooling Services`,
    template: `%s | ${COMPANY_NAME}`,
  },
  description: siteDescription,
  keywords: [
    "HVAC",
    "air conditioning repair",
    "heating repair",
    "furnace installation",
    "AC maintenance",
    SERVICE_AREA,
  ],
  openGraph: {
    title: `${COMPANY_NAME} | Heating & Cooling Services`,
    description: siteDescription,
    url: "/",
    siteName: COMPANY_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "@id": BUSINESS_ID,
  name: COMPANY_NAME,
  description: siteDescription,
  telephone: PHONE,
  email: EMAIL,
  areaServed: areaServedJsonLd,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "07:30",
      closes: "18:00",
    },
  ],
  url: SITE_URL,
  hasMap: GOOGLE_PROFILE_URL,
  sameAs: [GOOGLE_PROFILE_URL],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorant.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-white font-sans text-slate-900 antialiased">
        <JsonLd data={localBusinessJsonLd} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-stone-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main
          id="main-content"
          className="flex-1 md:pb-0"
        >
          {children}
        </main>
        <Footer />
        <MobileStickyCallBar />
      </body>
    </html>
  );
}
