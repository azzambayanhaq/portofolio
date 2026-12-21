"use client";

import { projects } from "@/data/projects";
import { content } from "@/data/content";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useT } from "@/components/LanguageProvider";

export function Projects({ level = 2 }: { level?: 1 | 2 }) {
  const t = useT();
  const featured = projects.filter((project) => project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="projects-title"
            index="02"
            eyebrow={t(...content.sections.projects.eyebrow)}
            title={t(...content.sections.projects.title)}
            level={level}
          />
        </Reveal>

        <div className="mt-8 space-y-6">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <ProjectCard
                project={project}
                eagerPreview={level === 1 && index === 0}
                headingLevel={level === 1 ? 2 : 3}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
