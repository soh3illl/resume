import { CONTACT } from "../data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t-2 border-line-dark bg-graphite-900 text-muted-dark">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-baseline gap-2.5">
          <span className="font-display text-lg text-putty">{CONTACT.name}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
            {CONTACT.role}
          </span>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em]">
          © {year} {CONTACT.business} · Built on-site with coffee.
        </p>
      </div>
    </footer>
  );
}
