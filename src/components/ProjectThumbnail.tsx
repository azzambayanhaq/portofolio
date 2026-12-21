import Image from "next/image";
import { useSyncExternalStore } from "react";
import type { Project, ProjectAccent } from "@/data/projects";
import { PhotoGallery } from "@/components/PhotoGallery";
import { content } from "@/data/content";
import { useT } from "@/components/LanguageProvider";
import { cn } from "@/lib/cn";

type Theme = "light" | "dark";
const THEME_CHANGE_EVENT = "nice-dream-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, callback);
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

const tones: Record<
  ProjectAccent,
  { gradient: string; border: string; text: string; glow: string }
> = {
  emerald: {
    gradient: "from-accent/25 via-accent/5",
    border: "border-accent/35",
    text: "text-accent",
    glow: "bg-accent/25",
  },
  cyan: {
    gradient: "from-cyan/25 via-cyan/5",
    border: "border-cyan/35",
    text: "text-cyan",
    glow: "bg-cyan/25",
  },
  violet: {
    gradient: "from-violet-400/25 via-violet-400/5",
    border: "border-violet-400/35",
    text: "text-violet-300",
    glow: "bg-violet-400/25",
  },
};

function hostOf(url: string | undefined, fallback: string) {
  if (!url) return fallback;
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const previewSizes = "(min-width: 1200px) 526px, (min-width: 1024px) 45vw, 92vw";

export function ProjectThumbnail({
  project,
  eager = false,
}: {
  project: Project;
  eager?: boolean;
}) {
  const t = useT();
  const tone = tones[project.accent];
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const fallbackHost = t(...content.common.preview);
  const projectImages = (project.images ?? []).map((image) => ({
    ...image,
    alt: t(image.alt, image.altEn ?? image.alt),
  }));
  const themeImages =
    project.slug === "portofolio" && theme === "light"
      ? [...projectImages].reverse()
      : projectImages;

  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-soft">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-gradient-to-br to-transparent",
          tone.gradient,
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-40"
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl",
          tone.glow,
        )}
      />

      <div className="relative flex h-full flex-col justify-center gap-3 p-3 sm:gap-4 sm:p-5">
        <div className="flex items-center gap-2 rounded-lg border border-line/60 bg-ink/70 px-3 py-2">
          <span className="hidden items-center gap-1.5 min-[375px]:flex" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-line-strong" />
            <span className="h-2 w-2 rounded-full bg-line-strong" />
            <span className="h-2 w-2 rounded-full bg-line-strong" />
          </span>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(
                ...content.project.visitHost(hostOf(project.liveUrl, fallbackHost)),
              )}
              className="min-w-0 flex-1 rounded bg-surface/70 px-2 py-1 font-mono text-[11px] text-muted transition-colors [overflow-wrap:anywhere] hover:text-accent"
            >
              {hostOf(project.liveUrl, fallbackHost)}
            </a>
          ) : (
            <span className="ml-1 flex-1 truncate rounded bg-surface/70 px-2 py-0.5 font-mono text-[10px] text-muted">
              {hostOf(project.liveUrl, fallbackHost)}
            </span>
          )}
        </div>

        {themeImages.length === 1 && project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block aspect-[2/1] w-full shrink-0 overflow-hidden rounded-lg bg-ink"
          >
            <Image
              src={themeImages[0].src}
              alt={themeImages[0].alt}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes={previewSizes}
              className="object-contain"
            />
            <span className="sr-only">{t(...content.common.newTab)}</span>
          </a>
        ) : themeImages.length ? (
          <div className="relative aspect-[3/2] w-full flex-none overflow-hidden rounded-lg border border-line/60 bg-ink lg:aspect-auto lg:min-h-48 lg:flex-1">
            <PhotoGallery
              key={project.slug === "portofolio" ? theme : project.slug}
              images={themeImages}
              autoPlayMs={0}
              priorityFirst={eager}
              sizes={previewSizes}
              className="absolute inset-0"
              imageFit="contain"
              imageClassName="p-1"
              controlTone="photo"
            />
          </div>
        ) : (
          <>
            <div className="flex flex-1 items-center justify-center py-2">
              <div
                className={cn(
                  "grid h-20 w-20 place-items-center rounded-2xl border bg-ink/60 backdrop-blur",
                  tone.border,
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xl font-semibold tracking-tight",
                    tone.text,
                  )}
                >
                  {project.monogram}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 flex-1 rounded-full bg-line/80" />
              <span className="h-1.5 w-10 rounded-full bg-line/60" />
              <span className="h-1.5 w-6 rounded-full bg-line/40" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
