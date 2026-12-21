"use client";

import { site } from "@/data/site";
import { content } from "@/data/content";
import { SectionLink } from "@/components/SectionLink";
import Image from "next/image";
import { portrait } from "@/data/gallery";
import { Reveal } from "@/components/Reveal";
import { useEffect, useState } from "react";
import {
  IconArrowRight,
  IconGithub,
  IconLinkedin,
  IconMail,
} from "@/components/icons";
import { useLanguage, useT } from "@/components/LanguageProvider";

export function Hero() {
  const t = useT();
  const { language } = useLanguage();
  const rotatingSkills = content.hero.rotatingSkills[language];

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div className="absolute -top-48 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]" />
        <div className="absolute -left-40 top-44 h-80 w-80 rounded-full bg-cyan/10 blur-[120px]" />
      </div>
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-7 px-5 pb-12 pt-24 sm:gap-12 sm:px-8 sm:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-28 lg:pt-40">
        <div className="@container">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 text-xs font-medium text-accent-soft">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-accent" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {t(site.availability, site.availabilityEn)}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-6 text-balance text-3xl font-bold tracking-tight text-fg sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]"
            >
              <span className="sr-only">{t(...content.hero.heading)}</span>
              <span aria-hidden="true" className="block">
                {t(...content.hero.greeting)}Azzam
                <span className="hero-typed-line mt-2 block min-h-[1.15em] bg-gradient-to-r from-accent via-accent-soft to-cyan bg-clip-text text-transparent">
                  <span className="text-fg">
                    {t(...content.hero.linePrefix)}
                  </span>
                  <TypedSkill key={language} skills={rotatingSkills} />
                </span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {t(site.heroDescription, site.heroDescriptionEn)}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-7 grid grid-cols-2 gap-2 sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <SectionLink
                section="projects"
                className="group inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-2 py-3 text-sm font-semibold text-ink shadow-[0_18px_45px_-22px_color-mix(in_oklab,var(--color-accent)_85%,transparent)] transition-colors hover:bg-accent-soft sm:gap-2 sm:px-5"
              >
                {t(...content.hero.projectsCta)}
                <IconArrowRight
                  className="hidden h-4 w-4 transition-transform group-hover:translate-x-0.5 min-[360px]:block"
                  aria-hidden="true"
                />
              </SectionLink>

              <SectionLink
                section="contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line-strong bg-surface/50 px-2 py-3 text-sm font-medium text-fg transition-colors hover:border-accent/40 hover:bg-surface sm:gap-2 sm:px-5"
              >
                <IconMail className="hidden h-4 w-4 text-accent min-[360px]:block" aria-hidden="true" />
                {t(...content.hero.contactCta)}
              </SectionLink>

              <div className="col-span-2 grid grid-cols-2 gap-2 sm:flex">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
                >
                  <IconGithub className="h-4 w-4" aria-hidden="true" />
                  GitHub
                  <span className="sr-only">
                    {t(...content.common.newTab)}
                  </span>
                </a>

                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
                >
                  <IconLinkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                  <span className="sr-only">
                    {t(...content.common.newTab)}
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <PortraitCard />
        </Reveal>
      </div>
    </section>
  );
}

function PortraitCard() {
  const t = useT();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[27rem] lg:max-w-[31rem]">
      <div
        aria-hidden="true"
        className="absolute inset-[8%] -z-10 rounded-full bg-accent/30 blur-[70px]"
      />
      <div className="absolute inset-[3%] rounded-full border border-accent/70 shadow-[0_0_26px_color-mix(in_oklab,var(--color-accent)_44%,transparent),inset_0_0_24px_color-mix(in_oklab,var(--color-accent)_14%,transparent)]" />
      <div className="absolute inset-[6%] overflow-hidden rounded-full border-[5px] border-ink bg-ink-soft shadow-[0_28px_90px_-28px_rgba(0,0,0,0.8)]">
        <Image
          src={portrait.src}
          alt={t(portrait.alt, portrait.altEn)}
          fill
          preload
          sizes="(min-width: 1024px) 470px, (min-width: 640px) 432px, 84vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-accent/10" aria-hidden="true" />
      </div>
    </div>
  );
}

/**
 * Teks yang mengetik dan menghapus sendiri. Dipisah dari Hero agar saat bahasa
 * berganti komponen ini di-mount ulang lewat `key={language}` dan mulai dari
 * kata pertama versi bahasa tersebut.
 */
function TypedSkill({ skills }: { skills: readonly string[] }) {
  const [typedSkill, setTypedSkill] = useState<string>(skills[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let skillIndex = 0;
    let characterIndex = skills[0].length;
    let deleting = true;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const skill = skills[skillIndex];

      if (deleting) {
        characterIndex -= 1;
        setTypedSkill(skill.slice(0, characterIndex));
        if (characterIndex === 0) {
          deleting = false;
          skillIndex = (skillIndex + 1) % skills.length;
          timeout = setTimeout(tick, 350);
        } else {
          timeout = setTimeout(tick, 45);
        }
        return;
      }

      const nextSkill = skills[skillIndex];
      characterIndex += 1;
      setTypedSkill(nextSkill.slice(0, characterIndex));
      if (characterIndex === nextSkill.length) {
        deleting = true;
        timeout = setTimeout(tick, 1500);
      } else {
        timeout = setTimeout(tick, 85);
      }
    };

    timeout = setTimeout(tick, 1800);
    return () => clearTimeout(timeout);
  }, [skills]);

  return (
    <>
      {typedSkill}
      <span className="ml-1 inline-block h-[0.82em] w-[2px] translate-y-[0.08em] motion-safe:animate-pulse bg-accent" />
    </>
  );
}
