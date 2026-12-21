"use client";

import Link from "next/link";
import { SectionLink } from "@/components/SectionLink";
import { content } from "@/data/content";
import { useT } from "@/components/LanguageProvider";
import { IconArrowRight, IconArrowUpRight } from "@/components/icons";

const copy = content.notFound;

/**
 * Halaman 404 kustom. Dibuat sebagai komponen klien agar ikut berganti bahasa
 * dengan LanguageProvider dan memakai warna/tema yang sama dengan section lain.
 */
export function NotFound() {
  const t = useT();

  return (
    <main id="main">
      <section
        aria-labelledby="not-found-title"
        className="relative isolate flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-grid opacity-[0.3] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
          <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
        </div>

        <div className="mx-auto w-full max-w-3xl px-5 py-24 text-center sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
            {t(...copy.eyebrow)}
          </p>

          <h1
            id="not-found-title"
            className="mt-4 text-balance text-4xl font-bold tracking-tight text-fg sm:text-5xl"
          >
            {t(...copy.title)}
          </h1>

          <p className="mx-auto mt-5 max-w-md text-pretty leading-relaxed text-muted">
            {t(...copy.description)}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
            >
              {t(...copy.homeCta)}
              <IconArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <SectionLink
              section="projects"
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface/50 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent/40 hover:bg-surface"
            >
              {t(...copy.projectsCta)}
              <IconArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </SectionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
