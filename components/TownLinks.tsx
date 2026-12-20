import Link from "next/link";
import { cityHref } from "@/lib/content/cities";

/** Inline list of town names, linking the ones that have their own page. */
export default function TownLinks({ towns }: { towns: string[] }) {
  return (
    <>
      {towns.map((town, index) => {
        const href = cityHref(town);
        const separator =
          index === 0 ? "" : index === towns.length - 1 ? " and " : ", ";
        return (
          <span key={town}>
            {separator}
            {href ? (
              <Link
                href={href}
                className="font-medium text-slate-900 underline underline-offset-4 hover:text-stone-700"
              >
                {town}
              </Link>
            ) : (
              town
            )}
          </span>
        );
      })}
    </>
  );
}
