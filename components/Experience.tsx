import { EXPERIENCE } from "@/data/experience";
import { getProjectBySlug } from "@/data/projects";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-5">Experience</p>
          <h2 className="section-heading">Where I&apos;ve made an impact</h2>
        </Reveal>

        <div className="mt-16 relative">
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-1/2"
            aria-hidden
          />

          <ol className="space-y-14">
            {EXPERIENCE.map((entry, i) => {
              const isEven = i % 2 === 0;
              const project = entry.slug ? getProjectBySlug(entry.slug) : undefined;
              return (
                <li key={entry.company} className="relative md:grid md:grid-cols-2 md:gap-16">
                  <span
                    className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-accent bg-bg md:left-1/2 md:-translate-x-1/2"
                    aria-hidden
                  />

                  {project && (
                    <Reveal
                      y={16}
                      className={`hidden md:block md:row-start-1 ${
                        isEven ? "md:col-start-2 md:pl-16" : "md:col-start-1 md:pr-16"
                      }`}
                    >
                      <ProjectCover project={project} className="aspect-[4/3]" />
                    </Reveal>
                  )}

                  <Reveal
                    y={16}
                    className={`pl-10 md:pl-0 ${
                      isEven ? "md:col-start-1 md:row-start-1 md:pr-16 md:text-right" : "md:col-start-2 md:row-start-1 md:pl-16"
                    }`}
                  >
                    <p className="text-sm font-medium text-muted">{entry.role}</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                      {entry.company}
                    </h3>
                    <p className="mt-3 text-ink-secondary">{entry.summary}</p>

                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.1em] text-muted">
                      Key Contributions
                    </p>
                    <ul className={`mt-3 space-y-2 ${isEven ? "md:ml-auto" : ""}`}>
                      {entry.contributions.map((c) => (
                        <li
                          key={c}
                          className={`flex items-start gap-2 text-sm text-ink-secondary ${
                            isEven ? "md:flex-row-reverse md:text-right" : ""
                          }`}
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {c}
                        </li>
                      ))}
                    </ul>

                    {entry.slug && (
                      <a
                        href={`/projects/${entry.slug}`}
                        className="link-underline mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink"
                      >
                        View Case Study →
                      </a>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
