"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Every section anchor (#about, #projects, …) lives on the home page. From a case study
 * or /resume, a bare "#about" only rewrites the hash and nothing scrolls, so resolve it
 * to "/#about" whenever we're somewhere else.
 */
export default function SectionLink({
  hash,
  className,
  onClick,
  children,
}: {
  hash: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <Link
      href={onHome ? hash : `/${hash}`}
      className={className}
      onClick={(e) => {
        // Clicking a link whose hash is already in the URL is a no-op for the browser,
        // which reads as "the nav stopped working". Re-scroll manually in that case.
        if (onHome && window.location.hash === hash) {
          e.preventDefault();
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
        }
        onClick?.();
      }}
    >
      {children}
    </Link>
  );
}
