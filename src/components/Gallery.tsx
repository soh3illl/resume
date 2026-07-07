import type { ReactNode } from "react";
import type { Project } from "../data";
import { PROJECTS } from "../data";
import { Figure } from "./Figure";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="border border-line bg-putty px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
      {children}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col border-2 border-graphite bg-putty-100 shadow-[4px_4px_0_0_#211e1a] transition-transform duration-200 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_#211e1a]">
      {/* work-order ticket header */}
      <div className="flex items-center justify-between border-b-2 border-graphite bg-tape px-3 py-2">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-graphite">
          Job No. {project.job}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite/70">
          {project.category}
        </span>
      </div>

      <Figure
        src={project.photo}
        alt={project.alt}
        label="Project photo"
        className="aspect-[4/3] border-b-2 border-graphite"
      />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-2xl leading-none text-graphite">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted">{project.blurb}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Tag>{project.duration}</Tag>
          <Tag>{project.location}</Tag>
        </div>
      </div>
    </article>
  );
}

export function Gallery() {
  return (
    <section id="work" className="bg-putty">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Recent jobs"
            title="From the job log"
            note="A few builds and fixes from the last year."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.job} delay={(i % 3) * 90}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
