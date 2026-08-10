import { CONTACT, NAV_LINKS, SITE } from "@/data/site-config";
import SocialIcons from "./SocialIcons";
import SectionLink from "./SectionLink";

export default function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="container-page flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <SectionLink hash="#top" className="font-display text-lg font-semibold tracking-tight text-ink">
            Hello It&apos;s Waleed<span className="text-accent">.</span>
          </SectionLink>
          <p className="mt-3 text-sm text-ink-secondary leading-relaxed">{SITE.description}</p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3">
          {NAV_LINKS.map((link) => (
            <SectionLink
              key={link.href}
              hash={link.href}
              className="link-underline text-sm text-ink-secondary hover:text-ink"
            >
              {link.label}
            </SectionLink>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm">
          <a href={`mailto:${CONTACT.email}`} className="link-underline text-ink-secondary hover:text-ink">
            {CONTACT.email}
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-ink-secondary hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-ink-secondary hover:text-ink"
          >
            X / Twitter
          </a>
          <a
            href={CONTACT.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-ink-secondary hover:text-ink"
          >
            Telegram
          </a>
        </div>
      </div>

      <div className="container-page mt-10 flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {SITE.brand}. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <SocialIcons iconClassName="h-4 w-4" />
          <p className="text-xs text-muted">{SITE.location}</p>
        </div>
      </div>
    </footer>
  );
}
