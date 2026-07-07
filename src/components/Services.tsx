import type { ServiceIcon } from "../data";
import { SERVICES } from "../data";
import { Hammer, Wrench, Bolt, Tile, Roller, Door, Package, Level } from "./icons";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

const serviceIcons: Record<ServiceIcon, typeof Hammer> = {
  hammer: Hammer,
  wrench: Wrench,
  bolt: Bolt,
  tile: Tile,
  roller: Roller,
  door: Door,
  package: Package,
  level: Level,
};

export function Services() {
  return (
    <section id="services" className="bg-putty-100">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="What I fix"
            title="Abilities on call"
            note="One toolkit, most of the house — no job too small."
          />
        </Reveal>

        <Reveal className="mt-10">
          <div className="grid gap-px border-2 border-graphite bg-graphite sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => {
              const Icon = serviceIcons[s.icon];
              return (
                <div
                  key={s.title}
                  className="flex h-full flex-col gap-3 bg-putty-100 p-6 transition-colors hover:bg-putty"
                >
                  <Icon width={30} height={30} className="text-steel" />
                  <h3 className="font-display text-xl leading-none text-graphite">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{s.blurb}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
