// The signature element: a tape-measure ruler used as a section divider.
// Measurement is the handyman's core act — this strip ties the page together.
export function Ruler({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  const nums = Array.from({ length: 60 }, (_, i) => i);
  return (
    <div
      className={`ruler ${dark ? "ruler--dark" : ""} ${className}`}
      aria-hidden="true"
    >
      <div className="ruler-nums">
        {nums.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
    </div>
  );
}
