import { STATS } from "@/data/stats";
import AnimatedCounter from "./AnimatedCounter";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="border-y border-border bg-surface/60">
      <div className="container-page grid grid-cols-2 md:grid-cols-4 gap-8 py-14 sm:py-16">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="text-center md:text-left">
            <p className="font-display text-4xl sm:text-5xl font-semibold text-ink">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm text-ink-secondary">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
