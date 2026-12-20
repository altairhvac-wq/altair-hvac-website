import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/**
 * Breadcrumb structured data for this page. It lives in a layout so the page
 * file, which holds the lead form, stays untouched.
 */
export default function InstantEstimateLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Instant Estimate", path: "/instant-estimate" },
        ])}
      />
      {children}
    </>
  );
}
