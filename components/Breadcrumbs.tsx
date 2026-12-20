import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

type BreadcrumbsProps = {
  /** Trail after Home, ending with the current page. */
  trail: Crumb[];
};

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD. */
export default function Breadcrumbs({ trail }: BreadcrumbsProps) {
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }, ...trail];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-white">
        <ol className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3 text-sm text-slate-500 sm:px-6 lg:px-8">
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {isLast ? (
                  <span aria-current="page" className="font-medium text-slate-700">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={crumb.path}
                      className="transition-colors hover:text-slate-900"
                    >
                      {crumb.name}
                    </Link>
                    <span aria-hidden className="text-slate-300">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
