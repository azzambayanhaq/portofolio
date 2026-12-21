"use client";

import type { ReactNode } from "react";
import { Feedback } from "@/components/Feedback";
import Image from "next/image";
import { site, whatsappUrl } from "@/data/site";
import { content } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  IconArrowUpRight,
  IconGithub,
  IconLinkedin,
  IconMessageCircle,
  IconMail,
  IconMapPin,
  IconSparkles,
} from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

export function Contact({ level = 2 }: { level?: 1 | 2 }) {
  const t = useT();

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line/80 bg-surface/40 p-4 min-[375px]:p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />
            </div>

            <div className="relative grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] lg:gap-12 lg:items-center">
              <div>
                <SectionHeading
                  id="contact-title"
                  index="05"
                  eyebrow={t(...content.sections.contact.eyebrow)}
                  title={t(...content.sections.contact.title)}
                  description={t(...content.sections.contact.description)}
                  level={level}
                />

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-2">
                    <IconMapPin className="h-4 w-4 text-accent" />
                    {site.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <IconSparkles className="h-4 w-4 text-accent" />
                    {t(site.availability, site.availabilityEn)}
                  </span>
                </div>

                <ul className="mt-7 divide-y divide-line/70 overflow-hidden rounded-2xl border border-line/70 bg-ink/50">
                  <ContactRow
                    icon={<IconMessageCircle className="h-4 w-4" />}
                    label="WhatsApp Business"
                    value={`+62 ${site.whatsappNumber.slice(1, 4)} ${site.whatsappNumber.slice(4, 8)} ${site.whatsappNumber.slice(8)}`}
                    href={whatsappUrl}
                    external
                  />
                  {site.email && (
                    <ContactRow
                      icon={<IconMail className="h-4 w-4" />}
                      label="Email"
                      value={site.email}
                      href={`mailto:${site.email}`}
                    />
                  )}
                </ul>
              </div>

              <div className="space-y-4">
                <ul className="divide-y divide-line/70 overflow-hidden rounded-2xl border border-line/70 bg-ink/50">
                  <ContactRow
                    icon={<IconGithub className="h-4 w-4" />}
                    label="GitHub"
                    value={`@${site.handle}`}
                    href={site.github}
                    external
                  />
                  <ContactRow
                    icon={<IconLinkedin className="h-4 w-4" />}
                    label="LinkedIn"
                    value={site.fullName}
                    href={site.linkedin}
                    external
                  />
                </ul>

                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-wrap items-center justify-center gap-3 rounded-2xl min-[420px]:justify-start sm:gap-4 border border-line/70 bg-ink/50 p-3 transition-colors hover:border-accent/35 hover:bg-surface/50"
                >
                  <Image
                    src={site.instagramQr}
                    alt={t(...content.contact.instagramQrAlt(site.instagramHandle))}
                    width={148}
                    height={169}
                    className="h-auto w-24 shrink-0 rounded-lg sm:w-28"
                  />
                  <span className="min-w-0 text-center min-[360px]:text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Instagram
                    </span>
                    <span className="mt-1 block break-all text-xs font-medium text-fg sm:text-sm">
                      @{site.instagramHandle}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs text-accent transition-colors group-hover:text-accent-soft">
                      {t(...content.contact.openProfile)}
                      <IconArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">
                        {t(...content.common.newTab)}
                      </span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="mt-10">
          <Feedback headingLevel={level === 1 ? 2 : 3} />
        </div>
      </div>
    </section>
  );
}

type ContactRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

function ContactRow({ icon, label, value, href, external }: ContactRowProps) {
  const t = useT();
  return (
    <li>
      <a
        href={href}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="group flex items-center gap-2 px-2.5 py-3 transition-colors hover:bg-surface/60 focus-visible:-outline-offset-2 sm:gap-3 sm:px-4 sm:py-4"
      >
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/70 bg-surface/60 text-accent sm:h-9 sm:w-9">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {label}
          </span>
          <span className="mt-0.5 block text-sm text-fg [overflow-wrap:anywhere]">{value}</span>
        </span>
        <IconArrowUpRight
          className="ml-auto hidden h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent min-[360px]:block"
          aria-hidden="true"
        />
        {external ? (
          <span className="sr-only">
            {t(...content.common.newTab)}
          </span>
        ) : null}
      </a>
    </li>
  );
}
