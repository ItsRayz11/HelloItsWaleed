import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { SITE } from "@/data/site-config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ProjectCover from "@/components/ProjectCover";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.name} · Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.name} · Case Study | ${SITE.brand}`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(currentIndex + 1) % PROJECTS.length] ?? PROJECTS[0]!;

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-32 pb-24 sm:pt-40">
        <div className="container-page">
          <Reveal>
            <Link
              href="/#projects"
              className="link-underline inline-flex items-center gap-2 text-sm font-medium text-ink-secondary"
            >
              ← Back to Projects
            </Link>
          </Reveal>

          {/* Overview */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="tag">{project.category}</span>
                <h1 className="mt-6 text-hero-mobile md:text-section-desktop font-display font-medium text-ink">
                  {project.name}
                </h1>
                <p className="mt-6 text-lg text-ink-secondary leading-relaxed max-w-xl">
                  {project.summary}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-10 grid grid-cols-2 gap-6 max-w-md">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted">My Role</p>
                  <p className="mt-2 text-ink font-medium">{project.role}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted">Category</p>
                  <p className="mt-2 text-ink font-medium">{project.category}</p>
                </div>
                {project.headlineResult && (
                  <div className="col-span-2">
                    <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted">
                      Headline Result
                    </p>
                    <p className="mt-2 text-accent-dark font-semibold">{project.headlineResult}</p>
                  </div>
                )}
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <ProjectCover project={project} className="aspect-[4/3] w-full" />
              </Reveal>
            </div>
          </div>

          {/* Challenge */}
          <Reveal className="mt-24 max-w-3xl">
            <p className="eyebrow mb-5">The Challenge</p>
            <h2 className="text-2xl sm:text-3xl font-display font-semibold text-ink">
              What needed to be solved
            </h2>
            <p className="mt-5 text-lg text-ink-secondary leading-relaxed">{project.challenge}</p>
          </Reveal>

          {/* My Role & Responsibilities */}
          <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow mb-5">My Responsibilities</p>
                <div className="flex flex-wrap gap-2">
                  {project.responsibilities.map((r) => (
                    <span key={r} className="tag">
                      {r}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <p className="eyebrow mb-5">What I Actually Did</p>
                <ul className="space-y-4">
                  {project.whatIDid.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-ink-secondary leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          {/* Gallery */}
          <Reveal className="mt-24">
            <p className="eyebrow mb-5">Project Gallery</p>
            {project.gallery ? (
              /* Masonry columns: every photo keeps its own aspect ratio, so nothing is cropped. */
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:balance]">
                {project.gallery.map((image) => (
                  <div
                    key={image.src}
                    className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-surface"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="h-auto w-full"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-2xl border border-dashed border-border-strong bg-surface flex items-center justify-center"
                  >
                    <p className="text-xs text-muted text-center px-4">
                      Add screenshot / visual {i + 1}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </Reveal>

          {/* Results */}
          <Reveal className="mt-24 rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <p className="eyebrow mb-5">Results</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.results.map((result) => (
                <li key={result} className="text-lg font-medium text-ink leading-snug">
                  {result}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Key Takeaway */}
          <Reveal className="mt-24 max-w-3xl">
            <p className="eyebrow mb-5">Key Takeaway</p>
            <p className="text-2xl sm:text-3xl font-display font-medium text-ink leading-snug">
              &ldquo;{project.takeaway}&rdquo;
            </p>
          </Reveal>

          {/* Next project + CTA */}
          <div className="mt-32 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 border-t border-border pt-12">
            <Link href={`/projects/${next.slug}`} className="group">
              <p className="text-sm text-muted">Next Case Study</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink link-underline">
                {next.name} →
              </p>
            </Link>
            <a href="/#contact" className="btn-primary">
              Let&apos;s Work Together
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
