"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, site } from "@/data/site";
import { content } from "@/data/content";
import { cn } from "@/lib/cn";
import {
  IconArrowUpRight,
  IconClose,
  IconGithub,
  IconMenu,
  IconMoon,
  IconSun,
  NavigationIcon,
} from "@/components/icons";
import { useLanguage, useT } from "@/components/LanguageProvider";
import { SectionLink } from "@/components/SectionLink";

type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "nice-dream-theme";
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

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document
    .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "light" ? "#d9faf6" : "#062c30");

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Tema tetap berubah untuk sesi ini jika penyimpanan browser tidak tersedia.
  }

  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function Navbar() {
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const homeHref = pathname === "/" ? "/#hero" : "/";
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const { language, setLanguage } = useLanguage();
  const t = useT();

  // Script inline di layout sudah menerapkan tema sebelum paint. Effect ini
  // menjaga tema tetap benar setelah React me-remount <html> di mode dev.
  useLayoutEffect(() => {
    let savedTheme: string | null = null;
    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // Gunakan mode gelap sebagai nilai awal.
    }

    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.dataset.theme = savedTheme;
      document.documentElement.style.colorScheme = savedTheme;
      document
        .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
        ?.setAttribute("content", savedTheme === "light" ? "#d9faf6" : "#062c30");
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, language]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };

    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 48rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const themeLabel = t(...(theme === "light" ? content.nav.darkMode : content.nav.lightMode));
  const languageLabel = t(...(language === "id" ? content.nav.switchToEnglish : content.nav.switchToIndonesian));

  return (
    <header
      id="top"
      ref={header}
      className="fixed inset-x-3 top-3 z-50 mx-auto max-w-[77rem] sm:inset-x-5 sm:top-4"
    >
      <div className="floating-nav relative flex h-[3.625rem] items-center justify-between gap-2 rounded-full px-3 sm:h-[4.125rem] sm:px-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-5">
        <Link
          href={homeHref}
          aria-label={`NiceDream Production — ${site.name}, ${t(...content.nav.home)}`}
          onClick={() => setOpen(false)}
          className="group inline-flex items-center gap-2 rounded-lg justify-self-start"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={36}
            height={36}
            loading="eager"
            unoptimized
            className="size-8 object-contain motion-safe:transition-transform motion-safe:group-hover:scale-105 sm:size-9"
          />
          <span className="md:max-[52rem]:hidden">
            <span className="block text-sm font-bold leading-tight tracking-tight">NiceDream</span>
            <span className="mt-0.5 block font-mono text-[10px] uppercase leading-tight tracking-widest text-muted">
              Production
            </span>
          </span>
        </Link>

        <nav aria-label={t(...content.nav.mainNavigation)} className="hidden md:block">
          <ul className="flex items-center lg:gap-1">
            {navItems.map((item) => {
              const href = `/${item.id}`;
              const active = pathname === href;
              return (
                <li key={item.id}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-2 py-2.5 text-[13px] font-semibold transition-colors lg:px-3 lg:text-sm xl:px-4",
                      active
                        ? "neu-inset text-accent"
                        : "text-fg hover:bg-accent/10 hover:text-accent",
                    )}
                  >
                    {t(item.label, item.labelEn)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end lg:gap-3">
          <button
            type="button"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={themeLabel}
            title={themeLabel}
            className="neu-button grid size-9 place-items-center rounded-full text-fg hover:text-accent lg:size-10"
          >
            {theme === "light" ? (
              <IconMoon className="size-4" aria-hidden="true" />
            ) : (
              <IconSun className="size-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setLanguage(language === "id" ? "en" : "id")}
            aria-label={languageLabel}
            title={languageLabel}
            className="neu-button size-9 rounded-xl font-mono text-xs font-semibold text-fg hover:text-accent lg:size-10"
          >
            {language === "id" ? "EN" : "ID"}
          </button>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(...content.nav.githubProfileNewTab)}
            className="neu-button hidden size-9 place-items-center rounded-full text-fg hover:text-accent md:grid lg:size-10"
          >
            <IconGithub className="size-4" aria-hidden="true" />
          </a>

          <Link
            href="/contact"
            className="neu-button hidden h-9 items-center gap-2 whitespace-nowrap rounded-full bg-accent px-3 text-[13px] font-semibold text-ink hover:bg-accent-soft md:inline-flex lg:h-10 lg:px-4"
          >
            {t(...content.nav.contactCta)}
            <IconArrowUpRight className="size-4" aria-hidden="true" />
          </Link>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t(...content.nav.closeMenu) : t(...content.nav.openMenu)}
            className="neu-button grid size-9 place-items-center rounded-full text-fg hover:text-accent md:hidden"
          >
            {open ? (
              <IconClose className="size-4" aria-hidden="true" />
            ) : (
              <IconMenu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-9 bottom-0 h-px origin-left bg-accent/60"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "floating-nav absolute inset-x-0 top-[calc(100%+0.625rem)] overflow-y-auto overscroll-contain rounded-3xl transition-[max-height,opacity,visibility] duration-300 motion-reduce:transition-none md:hidden",
          open ? "visible max-h-[calc(100dvh-6.5rem)] opacity-100" : "invisible max-h-0 opacity-0",
        )}
      >
        <nav aria-label={t(...content.nav.mobileNavigation)} className="mx-auto max-w-6xl px-5 py-4">
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <SectionLink
                  section={item.id}
                  aria-current={pathname === `/${item.id}` ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "neu-button flex items-center gap-3 rounded-xl px-3 py-3 text-sm",
                    pathname === `/${item.id}`
                      ? "bg-accent/10 text-accent"
                      : "text-muted hover:bg-surface/60 hover:text-fg",
                  )}
                >
                  <NavigationIcon id={item.id} />
                  {t(item.label, item.labelEn)}
                </SectionLink>
              </li>
            ))}
          </ul>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="neu-button mt-3 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-fg hover:text-accent"
          >
            <IconGithub className="h-4 w-4" aria-hidden="true" />
            GitHub
            <span className="sr-only">
              {t(...content.common.newTab)}
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
