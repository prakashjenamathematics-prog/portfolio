export default function JourneyCard({
  title,
  subtitle,
  period,
  summary,
  tags = [],
}) {
  return (
    <article className="h-full flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900 leading-snug">
          {title}
        </h3>
        {period && (
          <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {period}
          </span>
        )}
      </div>

      <p className="mt-1 text-sm font-medium text-blue-700">{subtitle}</p>

      <p className="mt-3 flex-grow text-sm text-slate-600 leading-6">
        {summary}
      </p>

      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
