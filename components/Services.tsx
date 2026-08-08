import { SERVICES } from "@/data/services";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-surface/60 border-y border-border">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-5">Services</p>
          <h2 className="section-heading">What I can help with</h2>
          <p className="mt-6 text-lg text-ink-secondary leading-relaxed">
            Practical, hands-on support for brands that need real community and growth work done —
            not just a strategy deck.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {SERVICES.map((service, i) => (
            <Reveal key={service.index} delay={(i % 2) * 0.08} className="bg-bg p-8 sm:p-10">
              <span className="text-sm font-medium text-muted">{service.index}</span>
              <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-ink">
                {service.name}
              </h3>
              <p className="mt-3 text-ink-secondary leading-relaxed">{service.description}</p>

              <p className="mt-6 text-xs font-medium uppercase tracking-[0.1em] text-muted">
                What I can help with
              </p>
              <ul className="mt-3 space-y-2">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-secondary">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="link-underline mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink"
              >
                Discuss a Project →
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
