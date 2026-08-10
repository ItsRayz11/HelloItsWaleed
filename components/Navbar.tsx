"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/data/site-config";
import { cn } from "@/lib/utils";
import SectionLink from "./SectionLink";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-premium",
        scrolled ? "py-3" : "py-6"
      )}
    >
      <div
        className={cn(
          "container-page flex items-center justify-between rounded-full transition-all duration-300 ease-premium",
          scrolled ? "bg-bg/80 backdrop-blur-md border border-border shadow-sm py-2 px-4" : "px-2"
        )}
      >
        <SectionLink hash="#top" className="font-display text-lg font-semibold tracking-tight text-ink">
          Hello It&apos;s Waleed<span className="text-accent">.</span>
        </SectionLink>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <SectionLink
              key={link.href}
              hash={link.href}
              className="link-underline text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              {link.label}
            </SectionLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <SectionLink hash="#contact" className="btn-primary">
            Let&apos;s Work Together
          </SectionLink>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-[5px]"
        >
          <span
            className={cn(
              "h-[1.5px] w-5 bg-ink transition-all duration-300 ease-premium",
              menuOpen && "translate-y-[3.5px] rotate-45"
            )}
          />
          <span
            className={cn(
              "h-[1.5px] w-5 bg-ink transition-all duration-300 ease-premium",
              menuOpen && "-translate-y-[3.5px] -rotate-45"
            )}
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden container-page mt-3"
          >
            <div className="flex flex-col gap-1 rounded-2xl border border-border bg-bg p-4 shadow-lg">
              {NAV_LINKS.map((link) => (
                <SectionLink
                  key={link.href}
                  hash={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-ink-secondary hover:bg-surface hover:text-ink transition-colors"
                >
                  {link.label}
                </SectionLink>
              ))}
              <SectionLink
                hash="#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-2 w-full"
              >
                Let&apos;s Work Together
              </SectionLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
