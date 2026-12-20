import Link from "next/link";
import type { ServiceCity } from "@/lib/content/cities";

type CityCardsGridProps = {
  cities: ServiceCity[];
};

export default function CityCardsGrid({ cities }: CityCardsGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cities.map((city) => (
        <article
          key={city.name}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-md"
        >
          <h3 className="text-lg font-semibold text-slate-900">{city.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {city.description}
          </p>
          {city.href ? (
            <Link
              href={city.href}
              className="mt-3 inline-block text-sm font-medium text-slate-900 underline-offset-4 hover:underline"
            >
              HVAC service in {city.name} →
            </Link>
          ) : null}
        </article>
      ))}
    </div>
  );
}
