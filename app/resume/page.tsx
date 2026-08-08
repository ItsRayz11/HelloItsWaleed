import type { Metadata } from "next";
import Link from "next/link";
import { SITE, CONTACT } from "@/data/site-config";
import { EXPERIENCE } from "@/data/experience";
import { SKILL_CATEGORIES, TOOLS } from "@/data/skills";
import { BRANDS } from "@/data/brands";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Resume / CV",
  description: `Professional resume for ${SITE.name}, ${SITE.role}.`,
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-bg py-16 print:py-0">
      <div className="container-page print:max-w-none">
        <div className="flex items-center justify-between print:hidden">
          <Link href="/" className="link-underline text-sm font-medium text-ink-secondary">
            ← Back to site
          </Link>
          <PrintButton />
        </div>

        <div className="mt-10 print:mt-0 max-w-3xl mx-auto print:max-w-none">
          <header className="border-b border-border pb-8">
            <h1 className="font-display text-4xl font-semibold text-ink">{SITE.name}</h1>
            <p className="mt-2 text-lg text-ink-secondary">{SITE.role}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
              <span>{CONTACT.email}</span>
              <span>{SITE.location}</span>
              <span>{CONTACT.linkedin}</span>
            </div>
          </header>

          <section className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Professional Summary
            </h2>
            <p className="mt-3 text-ink-secondary leading-relaxed">
              Growth Manager and Digital Marketing Specialist with hands-on experience building
              online communities, ambassador programs, and content strategies for Web3 and crypto
              brands including {BRANDS.map((b) => b.name).join(", ")}.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Experience
            </h2>
            <div className="mt-4 space-y-6">
              {EXPERIENCE.map((entry) => (
                <div key={entry.company} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {entry.role} · {entry.company}
                    </h3>
                    {entry.period && <span className="text-sm text-muted">{entry.period}</span>}
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">{entry.summary}</p>
                  <ul className="mt-2 space-y-1">
                    {entry.contributions.map((c) => (
                      <li key={c} className="text-sm text-ink-secondary flex gap-2">
                        <span>–</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Skills</h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {SKILL_CATEGORIES.map((group) => (
                <div key={group.category}>
                  <p className="text-sm font-medium text-ink">{group.category}</p>
                  <p className="mt-1 text-sm text-ink-secondary">{group.skills.join(", ")}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Platforms &amp; Tools
            </h2>
            <p className="mt-3 text-sm text-ink-secondary">{TOOLS.join(", ")}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
