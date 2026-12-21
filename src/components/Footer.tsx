"use client";

import { navItems, site } from "@/data/site";
import { content } from "@/data/content";
import Image from "next/image";
import { SectionLink } from "@/components/SectionLink";
import { IconGithub } from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

// Dievaluasi sekali per build/runtime, bukan di dalam render, agar Cache
// Components tidak menganggapnya sebagai nilai dinamis saat prerender.
const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const t = useT();

  return (
    <footer className="border-t border-line/70 bg-ink-soft/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <a href={site.studioUrl} className="inline-flex items-center gap-3 hover:text-accent">
              <Image
                src="/logo.svg"
                alt=""
                width={36}
                height={36}
                unoptimized
                className="h-9 w-9 object-contain transition-transform hover:scale-105"
              />
              <span className="text-sm font-medium">NiceDream Production</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {t(site.tagline, site.taglineEn)}
            </p>
          </div>

          <nav aria-label={t(...content.footer.navigationLabel)}>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {t(...content.footer.navigation)}
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <SectionLink
                    section={item.id}
                    className="inline-block py-2 text-muted transition-colors hover:text-accent sm:py-0"
                  >
                    {t(item.label, item.labelEn)}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(...content.nav.githubProfileNewTab)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-line/80 text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <IconGithub className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {CURRENT_YEAR} {site.fullName}. {t(...content.footer.rights)}
          </p>
          <p className="font-mono">
            {t(...content.footer.builtWith)}
          </p>
        </div>
      </div>
    </footer>
  );
}
