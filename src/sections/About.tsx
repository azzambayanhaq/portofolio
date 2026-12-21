"use client";

import { site } from "@/data/site";
import { content } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { IconArrowUpRight } from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

const facts = content.about.facts;

export function About({ level = 2 }: { level?: 1 | 2 }) {
  const t = useT();
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                id="about-title"
                index="01"
                eyebrow={t(...content.sections.about.eyebrow)}
                title={t(...content.sections.about.title)}
                level={level}
              />
            </Reveal>

            <div className="mt-8 space-y-5 text-pretty leading-relaxed text-muted">
              {content.about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={80 + index * 60}>
                  <p>{t(...paragraph)}</p>
                </Reveal>
              ))}

              <Reveal delay={260}>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-soft"
                >
                  {t(...content.about.githubLink)}
                  <IconArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">
                    {t(...content.common.newTab)}
                  </span>
                </a>
              </Reveal>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:content-start">
            {facts.map((fact, index) => (
              <Reveal key={fact.label[0]} delay={120 + index * 80}>
                <div className="neu-card h-full rounded-2xl p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {t(...fact.label)}
                  </p>
                  <p className="mt-2 text-sm font-medium text-fg">
                    {t(...fact.value)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
