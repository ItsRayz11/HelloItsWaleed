import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site-config";
import { BRANDS } from "@/data/brands";
import { PROJECTS } from "@/data/projects";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px] border border-border bg-surface">
              <Image
                src="/images/portrait/hero.jpg"
                alt={`${SITE.name} portrait`}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 448px, 100vw"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow mb-5">About Me</p>
            <h2 className="section-heading">A bit about how I work</h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-secondary max-w-2xl">
              <p>
                I&apos;m a Growth Manager and Digital Marketing Specialist with experience building
                online communities that stay active, creating content people actually engage with,
                and growing brand awareness across digital platforms.
              </p>
              <p>
                From startups to Web3 projects, I help brands connect with their audience and spark
                conversations that matter. Sometimes that means running events on the ground,
                sometimes it&apos;s building an ambassador program from scratch, and sometimes it&apos;s
                just getting a social channel actually seen.
              </p>
              <p>
                My work spans some of the biggest names in crypto, including {BRANDS.slice(0, -1)
                  .map((b) => b.name)
                  .join(", ")}, and {BRANDS[BRANDS.length - 1]?.name}, across community, content,
                partnerships, and growth.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="eyebrow mt-10 mb-4">Selected Work</p>
            <ul className="flex flex-wrap gap-2">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link href={`/projects/${project.slug}`} className="tag hover:border-ink hover:text-ink transition-colors">
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <a href="#experience" className="link-underline mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink">
              More About My Experience →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
