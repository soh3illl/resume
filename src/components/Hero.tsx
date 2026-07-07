import { CONTACT, HERO_BLURB, STATS } from "../data";
import { Figure } from "./Figure";
import { Phone, ArrowRight, Star } from "./icons";

export function Hero() {
  return (
    <section id="top" className="grid-paper relative overflow-hidden bg-putty">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-16 lg:pb-20">
        {/* ---- Left: the pitch ---- */}
        <div className="flex flex-col">
          <div
            className="rise flex items-center gap-3"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-px w-9 bg-tape-600" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Licensed &amp; insured · {CONTACT.city}
            </span>
          </div>

          <h1
            className="rise mt-5 font-display text-[3.25rem] leading-[0.9] text-graphite sm:text-7xl lg:text-[5rem]"
            style={{ animationDelay: "80ms" }}
          >
            Measure twice.
            <span className="mt-1 block w-fit box-decoration-clone bg-[linear-gradient(transparent_60%,#f4b315_60%)] pr-1">
              Fix once.
            </span>
          </h1>

          <p
            className="rise mt-6 max-w-lg text-lg leading-relaxed text-graphite/80"
            style={{ animationDelay: "160ms" }}
          >
            {HERO_BLURB}
          </p>

          <div
            className="rise mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2.5 border-2 border-graphite bg-tape px-5 py-3 font-mono text-sm font-bold uppercase tracking-[0.1em] text-graphite shadow-[4px_4px_0_0_#211e1a] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#211e1a]"
            >
              <Phone width={18} height={18} />
              {CONTACT.phone}
            </a>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 border-2 border-graphite bg-transparent px-5 py-3 font-mono text-sm font-bold uppercase tracking-[0.1em] text-graphite transition-colors hover:bg-graphite hover:text-putty"
            >
              See recent work
              <ArrowRight
                width={18}
                height={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* stat strip */}
          <dl
            className="rise mt-10 grid max-w-lg grid-cols-2 gap-px border-2 border-graphite bg-graphite sm:grid-cols-4"
            style={{ animationDelay: "320ms" }}
          >
            {STATS.map((s) => (
              <div key={s.label} className="bg-putty px-4 py-3">
                <dd className="font-display text-2xl leading-none text-graphite">
                  {s.value}
                </dd>
                <dt className="mt-1.5 font-mono text-[10px] uppercase leading-tight tracking-[0.1em] text-muted">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* ---- Right: the portrait ---- */}
        <div
          className="rise relative mx-auto w-full max-w-sm lg:max-w-none"
          style={{ animationDelay: "220ms" }}
        >
          <div
            className="absolute -right-3 -top-3 hidden h-full w-full border-2 border-graphite bg-tape sm:block"
            aria-hidden="true"
          />
          <Figure
            src="https://loremflickr.com/900/1100/carpenter,man,tools?lock=7"
            alt={`${CONTACT.name}, handyman, on the job`}
            label="Portrait — replace"
            loading="eager"
            className="relative aspect-[4/5] border-2 border-graphite"
          />

          <div className="absolute right-3 top-3 border border-graphite bg-graphite/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-putty">
            On the job
          </div>

          <div className="absolute -left-3 bottom-6 flex items-center gap-2 border-2 border-graphite bg-putty-100 px-3 py-2 shadow-[3px_3px_0_0_#211e1a]">
            <Star width={16} height={16} className="text-tape-600" />
            <span className="font-mono text-xs font-bold text-graphite">
              4.9 · 212 reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
