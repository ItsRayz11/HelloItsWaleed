import Image from "next/image";
import { TOKEN2049_SINGAPORE, type EventPhoto } from "@/data/events";
import Reveal from "./Reveal";

function Photo({ photo, featured, sizes }: { photo: EventPhoto; featured?: boolean; sizes: string }) {
  const caption = photo.person ?? photo.label;
  return (
    <figure className="relative h-full overflow-hidden rounded-2xl border border-border bg-surface">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover object-top"
        priority={false}
      />
      {caption && (
        <figcaption
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 font-medium text-white ${
            featured ? "text-base sm:px-6 sm:pb-5" : "text-sm"
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default function Events() {
  const [featured, ...rest] = TOKEN2049_SINGAPORE.photos;
  if (!featured) return null;

  return (
    <section id="events" className="py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-5">
            {TOKEN2049_SINGAPORE.name} {TOKEN2049_SINGAPORE.location}
          </p>
          <h2 className="section-heading">In the room with the industry&apos;s biggest names</h2>
          <p className="mt-6 text-lg text-ink-secondary leading-relaxed">
            At TOKEN2049 Singapore, one of the largest crypto events in the world, I met with teams
            and leaders from global exchanges like Binance and OKX, and the builders, founders and
            partners shaping where Web3 goes next.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          <Reveal className="col-span-2 aspect-[3/4] lg:row-span-2 lg:aspect-auto">
            <Photo photo={featured} featured sizes="(min-width: 1024px) 50vw, 100vw" />
          </Reveal>
          {rest.map((photo, i) => (
            <Reveal key={photo.src} delay={(i + 1) * 0.08} className="aspect-[3/4]">
              <Photo photo={photo} sizes="(min-width: 1024px) 25vw, 50vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
