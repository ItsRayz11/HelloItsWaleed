"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/data/site-config";
import { BRANDS } from "@/data/brands";

// How often the spotlight moves to the next logo. Change this to speed up or slow down the effect.
const LOGO_HIGHLIGHT_INTERVAL_MS = 1_000;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [activeBrand, setActiveBrand] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => {
      setActiveBrand((i) => (i + 1) % BRANDS.length);
    }, LOGO_HIGHLIGHT_INTERVAL_MS);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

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
            Hello, it&apos;s Waleed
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
            {SITE.tagline} I work with crypto exchanges, wallets, and Web3 platforms, from
            ambassador programs and live events to the social channels that keep people coming
            back.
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
            className="relative mx-auto max-w-md"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-border bg-surface">
              <Image
                src="/images/portrait/about.jpg"
                alt={SITE.name}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 448px, 100vw"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-6 top-8 rounded-2xl border border-border bg-bg px-4 py-3 shadow-lg"
            >
              <p className="text-2xl font-display font-semibold text-ink">20,000+</p>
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
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="container-page mt-20 sm:mt-28"
      >
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted mb-8 text-center">
          Brands I&apos;ve worked with
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 sm:gap-x-16">
          {BRANDS.map((brand, i) => {
            const isActive = i === activeBrand;
            const logo = (
              <Image
                src={brand.logo}
                alt={brand.name}
                width={brand.logoSize.width}
                height={brand.logoSize.height}
                className={`h-8 sm:h-10 w-auto object-contain transition-all duration-700 ease-premium ${
                  isActive
                    ? "grayscale-0 opacity-100 scale-110"
                    : "grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                }`}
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
    </section>
  );
}
