export default function JourneyCard({
  title,
  subtitle,
  period,
  summary,
  tags = [],
}) {
  return (
    <article className="editorial-card h-full flex flex-col p-6 transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900 leading-snug">
          {title}
        </h3>
        {period && (
          <span className="shrink-0 rounded-md border border-[#e5e2da] bg-[#f6f5f0] px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700">
            {period}
          </span>
        )}
      </div>

      <p className="mt-1 font-mono text-xs font-medium text-[#14532d]">
        {subtitle}
      </p>

      <p className="mt-3 flex-grow text-sm text-slate-600 leading-6">
        {summary}
      </p>

      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#e5e2da] bg-[#f6f5f0] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
