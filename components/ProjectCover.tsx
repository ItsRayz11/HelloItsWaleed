import Image from "next/image";
import { Project } from "@/data/projects";
import { BRANDS } from "@/data/brands";

// Real cover photo when available; falls back to an abstract editorial treatment otherwise.
export default function ProjectCover({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  if (project.coverImage) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-border bg-surface ${className ?? ""}`}>
        {/* Blurred copy fills the frame so the real photo can sit inside it uncropped. */}
        <Image
          src={project.coverImage}
          alt=""
          aria-hidden
          fill
          className="scale-125 object-cover blur-2xl saturate-150"
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
        <Image
          src={project.coverImage}
          alt={`${project.name} cover`}
          fill
          className="object-contain"
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/25" aria-hidden />
        <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="tag border-white/30 bg-black/30 text-white backdrop-blur-sm">{project.category}</span>
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: project.accent }}
              aria-hidden
            />
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {project.name}
            </p>
            <p className="mt-1 text-sm text-white/80">{project.role}</p>
          </div>
        </div>
      </div>
    );
  }

  const brand = BRANDS.find((b) => b.slug === project.slug);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-surface ${className ?? ""}`}
      style={{
        backgroundImage: `radial-gradient(circle at 15% 20%, ${project.accent}14, transparent 55%), radial-gradient(circle at 85% 85%, ${project.accent}0d, transparent 50%)`,
      }}
    >
      <div className="absolute inset-0 opacity-[0.06]" aria-hidden>
        <svg width="100%" height="100%">
          <pattern id={`grid-${project.slug}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill={`url(#grid-${project.slug})`} />
        </svg>
      </div>

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="tag bg-bg/70 backdrop-blur-sm">{project.category}</span>
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: project.accent }}
            aria-hidden
          />
        </div>

        {brand && (
          <div className="flex flex-1 items-center justify-center py-6">
            <Image
              src={brand.logo}
              alt={`${brand.name} logo`}
              width={brand.logoSize.width}
              height={brand.logoSize.height}
              className="h-auto max-h-16 w-auto max-w-[60%] object-contain opacity-90"
            />
          </div>
        )}

        <div>
          <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
            {project.name}
          </p>
          <p className="mt-1 text-sm text-ink-secondary">{project.role}</p>
        </div>
      </div>
    </div>
  );
}
