import { SITE } from "@/data/site-config";
import { SOCIAL_LINKS } from "./SocialIcons";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-5">Contact</p>
          <h2 className="section-heading">
            Have a project in mind? Let&apos;s build something great.
          </h2>
          <p className="mt-6 text-lg text-ink-secondary leading-relaxed">
            Tell me a bit about your brand and what you&apos;re trying to grow. Reach out on
            whichever channel works best for you — I read everything personally.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {SOCIAL_LINKS.map(({ name, value, href, Icon, external }) => (
            <a
              key={name}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bg text-ink-secondary transition-colors duration-200 group-hover:text-ink">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-[0.1em] text-muted">
                  {name}
                </span>
                <span className="link-underline mt-1 block font-medium text-ink">{value}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <Reveal
          delay={0.15}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-ink-secondary"
        >
          <span>{SITE.location}</span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> {SITE.availability}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
