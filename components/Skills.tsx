import { SKILL_CATEGORIES, TOOLS } from "@/data/skills";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-surface/60 border-y border-border">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-5">Skills</p>
          <h2 className="section-heading">Where I add the most value</h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {SKILL_CATEGORIES.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.06}>
              <h3 className="text-sm font-medium uppercase tracking-[0.1em] text-muted">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-16 pt-10 border-t border-border">
          <h3 className="text-sm font-medium uppercase tracking-[0.1em] text-muted">
            Platforms I work across
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {TOOLS.map((tool) => (
              <span key={tool} className="tag">
                {tool}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
