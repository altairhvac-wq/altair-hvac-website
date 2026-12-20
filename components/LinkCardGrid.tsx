import Link from "next/link";

export type LinkCard = {
  href: string;
  title: string;
  description: string;
};

type LinkCardGridProps = {
  items: LinkCard[];
  /** Label after the title on each card, e.g. "Read the guide". */
  cta?: string;
  columns?: 2 | 3;
};

/** Cards that each link to another page on the site. */
export default function LinkCardGrid({
  items,
  cta = "Learn more",
  columns = 3,
}: LinkCardGridProps) {
  const grid =
    columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <ul className={`grid gap-6 ${grid}`}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-md focus-visible:shadow-md"
          >
            <span className="text-lg font-semibold text-slate-900">
              {item.title}
            </span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              {item.description}
            </span>
            <span className="mt-4 text-sm font-semibold text-stone-700 group-hover:text-stone-900">
              {cta} →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
