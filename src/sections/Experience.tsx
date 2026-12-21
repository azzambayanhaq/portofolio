"use client";

import { timeline } from "@/data/experience";
import { content } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/cn";
import { useT } from "@/components/LanguageProvider";

export function Experience({ level = 2 }: { level?: 1 | 2 }) {
  const t = useT();
  const EntryHeading = level === 1 ? "h2" : "h3";
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="journey-title"
            index="04"
            eyebrow={t(...content.sections.journey.eyebrow)}
            title={t(...content.sections.journey.title)}
            description={t(...content.sections.journey.description)}
            level={level}
          />
        </Reveal>

        <ol className="mt-12">
          {timeline.map((entry, index) => (
            <li
              key={entry.title}
              className="sm:grid sm:grid-cols-[7rem_1fr] sm:gap-8"
            >
              <Reveal className="hidden sm:block">
                <p className="pt-7 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {entry.period === "Sekarang" ? t(...content.common.present) : entry.period}
                </p>
              </Reveal>

              <Reveal
                delay={60 + index * 40}
                className="relative border-l border-line-strong/40 pb-7 pl-5 sm:pl-8"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "neu-tile absolute -left-px top-6 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-ink sm:top-7",
                    entry.current ? "bg-accent" : "bg-line-strong",
                  )}
                />
                <div className="neu-card rounded-2xl p-5 sm:p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:hidden">
                    {entry.period === "Sekarang" ? t(...content.common.present) : entry.period}
                  </p>

                  <EntryHeading className="mt-1 text-lg font-semibold tracking-tight text-fg sm:mt-0">
                    {t(entry.title, entry.titleEn)}
                  </EntryHeading>

                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {t(entry.description, entry.descriptionEn)}
                  </p>

                  {entry.tags?.length ? (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <li
                          key={tag}
                          className="neu-tag rounded-lg px-3 py-1.5 font-mono text-xs text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
