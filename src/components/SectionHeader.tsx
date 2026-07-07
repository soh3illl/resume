// Consistent eyebrow + display heading used by each section.
export function SectionHeader({
  eyebrow,
  title,
  note,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <span
            className={`h-3 w-3 border-2 bg-tape ${dark ? "border-tape" : "border-graphite"}`}
          />
          <span
            className={`font-mono text-xs uppercase tracking-[0.2em] ${dark ? "text-muted-dark" : "text-muted"}`}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          className={`mt-3 font-display text-4xl leading-[0.95] sm:text-5xl ${dark ? "text-putty" : "text-graphite"}`}
        >
          {title}
        </h2>
      </div>
      {note && (
        <p
          className={`max-w-xs font-mono text-xs uppercase leading-relaxed tracking-[0.12em] ${dark ? "text-muted-dark" : "text-muted"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
}
