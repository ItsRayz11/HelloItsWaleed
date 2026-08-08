"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/data/site-config";
import { BRANDS } from "@/data/brands";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% -10%, rgba(169,130,47,0.08), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="eyebrow mb-6"
          >
            Hello, I&apos;m {SITE.name}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-hero-mobile md:text-hero-desktop font-display font-medium text-ink max-w-3xl"
          >
            I build communities that turn Web3 brands into movements.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-xl text-lg text-ink-secondary leading-relaxed"
          >
            {SITE.tagline} I work with crypto exchanges, wallets, and Web3 platforms — building
            ambassador programs, running events, and growing social channels that create real
            engagement, not just impressions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn-secondary">
              Let&apos;s Work Together
            </a>
            <a href="/resume" className="link-underline text-sm font-medium text-ink-secondary">
              Download CV
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5 lg:-mt-10">
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-sm"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-border bg-surface">
              <Image
                src="/images/portrait/hero.jpg"
                alt={SITE.name}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 384px, 100vw"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-6 top-8 rounded-2xl border border-border bg-bg px-4 py-3 shadow-lg"
            >
              <p className="text-2xl font-display font-semibold text-ink">2,000+</p>
              <p className="text-xs text-muted">Users onboarded</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -right-4 bottom-10 rounded-2xl border border-border bg-bg px-4 py-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <p className="text-sm font-medium text-ink">{SITE.availability}</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 mx-auto max-w-sm"
          >
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted mb-4 text-center">
              Brands I&apos;ve worked with
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              {BRANDS.map((brand) => {
                const logo = (
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={brand.logoSize.width}
                    height={brand.logoSize.height}
                    className="h-6 sm:h-7 w-auto object-contain grayscale opacity-60 transition-all duration-300 ease-premium group-hover:grayscale-0 group-hover:opacity-100"
                  />
                );
                return brand.hasCaseStudy ? (
                  <Link
                    key={brand.slug}
                    href={`/projects/${brand.slug}`}
                    aria-label={brand.name}
                    className="group"
                  >
                    {logo}
                  </Link>
                ) : (
                  <span key={brand.slug} aria-label={brand.name} className="group">
                    {logo}
                  </span>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
