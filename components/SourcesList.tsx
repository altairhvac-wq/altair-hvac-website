import type { GuideSource } from "@/lib/content/guides";

type SourcesListProps = {
  sources: GuideSource[];
  title?: string;
};

/** Numbered list of the public sources a page relies on. */
export default function SourcesList({
  sources,
  title = "Sources",
}: SourcesListProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-900 underline underline-offset-4 hover:text-stone-700"
            >
              {source.title}
            </a>
            <span className="text-slate-500"> — {source.publisher}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
