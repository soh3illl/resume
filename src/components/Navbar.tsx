import { CONTACT } from "../data";
import { Phone } from "./icons";

const LINKS: [string, string][] = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-graphite bg-putty/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2.5">
          <span className="font-display text-xl leading-none text-graphite sm:text-2xl">
            {CONTACT.name}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:inline">
            Est. {CONTACT.established}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="font-mono text-xs uppercase tracking-[0.15em] text-graphite transition-colors hover:text-tape-600"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={CONTACT.phoneHref}
          className="inline-flex items-center gap-2 border-2 border-graphite bg-tape px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-graphite shadow-[3px_3px_0_0_#211e1a] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_0_#211e1a] sm:text-sm"
        >
          <Phone width={16} height={16} />
          Call me
        </a>
      </div>
    </header>
  );
}
