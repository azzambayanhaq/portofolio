"use client";

import { skillGroups } from "@/data/skills";
import { content } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  IconCode,
  IconMonitor,
  IconServer,
  IconWrench,
} from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

const iconMap = {
  layout: IconCode,
  server: IconServer,
  monitor: IconMonitor,
  tools: IconWrench,
};

export function Skills({ level = 2 }: { level?: 1 | 2 }) {
  const t = useT();
  const GroupHeading = level === 1 ? "h2" : "h3";
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-accent/[0.06] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="skills-title"
            index="03"
            eyebrow={t(...content.sections.skills.eyebrow)}
            title={t(...content.sections.skills.title)}
            description={t(...content.sections.skills.description)}
            level={level}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon];

            return (
              <Reveal key={group.title} delay={index * 80}>
                <div className="neu-card h-full rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <span className="neu-tile grid h-10 w-10 shrink-0 place-items-center rounded-xl text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <GroupHeading className="text-base font-semibold tracking-tight text-fg">
                        {t(group.title, group.titleEn)}
                      </GroupHeading>
                      <p className="mt-1 text-[13px] text-muted">
                        {t(group.caption, group.captionEn)}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="neu-tag rounded-lg px-3 py-1.5 font-mono text-xs text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
