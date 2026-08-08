import { PROCESS_STEPS } from "@/data/process";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-5">How I Work</p>
          <h2 className="section-heading">A clear process, every time</h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.index} delay={(i % 3) * 0.08} className="bg-bg p-8">
              <span className="font-display text-3xl font-semibold text-accent">{step.index}</span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
