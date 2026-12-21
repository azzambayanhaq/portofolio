"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, site } from "@/data/site";
import { content } from "@/data/content";
import { cn } from "@/lib/cn";
import {
  IconClose,
  IconGithub,
  IconMenu,
  IconMoon,
  IconSun,
  SidebarIcon,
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
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const homeHref = pathname === "/" ? "/#hero" : "/";
  const currentPage = navItems.find((item) => pathname === `/${item.id}`);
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

      setScrolled(y > 10);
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

  return (
    <>
    <aside
      className="fixed inset-y-0 left-0 z-50 hidden w-20 flex-col border-r border-line/70 bg-ink/90 px-3 py-6 backdrop-blur-xl lg:flex"
    >
      <div className="flex items-center justify-center">
        <Link href={homeHref} aria-label={`${site.name} — ${t(...content.nav.home)}`} className="group flex items-center justify-center rounded-lg">
          <Image src="/logo.svg" alt="" width={40} height={40} loading="eager" unoptimized className="h-10 w-10 object-contain" />
        </Link>
      </div>

      <p className="sr-only">{t(...content.nav.navigation)}</p>
      <nav aria-label={t(...content.nav.mainNavigation)} className="mt-3">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={`/${item.id}`}
                aria-current={pathname === `/${item.id}` ? "page" : undefined}
                aria-label={t(item.label, item.labelEn)}
                className={cn(
                  "group relative flex items-center justify-center rounded-lg px-2 py-3 text-sm transition-colors duration-300 ease-out",
                  pathname === `/${item.id}`
                    ? "bg-accent/10 text-accent before:absolute before:-left-3 before:h-6 before:w-1 before:rounded-r-full before:bg-accent"
                    : "text-muted hover:bg-accent/10 hover:text-accent",
                )}
              >
                <span className="grid h-5 w-5 shrink-0 place-items-center transition-transform duration-300 ease-out group-hover:scale-125 group-hover:drop-shadow-[0_0_8px_var(--color-accent)] motion-reduce:transition-none">
                  <SidebarIcon id={item.id} />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[calc(100%_+_0.5rem)] top-1/2 z-50 max-w-none origin-left -translate-y-1/2 -translate-x-1 scale-x-75 overflow-visible whitespace-nowrap rounded-full border border-accent/35 bg-ink/95 px-4 py-2 text-sm font-medium text-fg opacity-0 shadow-[0_8px_28px_rgba(6,44,48,0.45)] backdrop-blur-xl transition-[opacity,transform] duration-300 ease-out group-hover:translate-x-0 group-hover:scale-x-100 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:scale-x-100 group-focus-visible:opacity-100 motion-reduce:transition-none before:absolute before:-left-3 before:top-1/2 before:h-4 before:w-4 before:-translate-y-1/2 before:rounded-l-full before:bg-ink/95 before:content-['']"
                >
                  {t(item.label, item.labelEn)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>

    <header
      id="top"
      ref={header}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300 lg:left-20",
        scrolled || open
          ? "border-b border-line/70 bg-ink/85 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:mx-0 lg:max-w-none lg:px-8">
        <div className="hidden items-center gap-3 text-sm lg:flex">
          <Link href={homeHref} className="font-semibold text-fg hover:text-accent">
            {site.name}
          </Link>
          {currentPage && (
            <>
              <span aria-hidden="true" className="text-muted">/</span>
              <span className="text-accent">{t(currentPage.label, currentPage.labelEn)}</span>
            </>
          )}
        </div>
        <Link
          href={homeHref}
          aria-label={`${site.name} — ${t(...content.nav.home)}`}
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3 rounded-lg lg:hidden"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={36}
            height={36}
            loading="eager"
            unoptimized
            className="h-9 w-9 object-contain transition-transform group-hover:scale-105"
          />
        </Link>

        <nav aria-label={t(...content.nav.mainNavigation)} className="hidden md:block lg:hidden">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/${item.id}`}
                  aria-current={pathname === `/${item.id}` ? "page" : undefined}
                  className={cn(
                    "relative block rounded-md px-2 py-2 text-sm transition-colors",
                    pathname === `/${item.id}`
                      ? "text-accent"
                      : "text-muted hover:text-fg",
                  )}
                >
                  {t(item.label, item.labelEn)}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-px bg-accent transition-opacity duration-300",
                      pathname === `/${item.id}` ? "opacity-100" : "opacity-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div role="group" aria-label={t(...content.nav.chooseLanguage)} className="flex items-center text-xs">
            <button
              type="button"
              onClick={() => setLanguage(language === "id" ? "en" : "id")}
              aria-label={t(...(language === "id" ? content.nav.switchToEnglish : content.nav.switchToIndonesian))}
              title={t(...(language === "id" ? content.nav.switchToEnglish : content.nav.switchToIndonesian))}
              className="h-9 min-w-10 rounded-lg border border-line/80 bg-surface/50 px-2.5 font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg"
            >
              {language === "id" ? "EN" : "ID"}
            </button>
          </div>
          <div
            role="group"
            aria-label={t(...content.nav.chooseTheme)}
            className="inline-flex items-center"
          >
            <button
              type="button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label={t(...(theme === "light" ? content.nav.darkMode : content.nav.lightMode))}
              title={t(...(theme === "light" ? content.nav.darkMode : content.nav.lightMode))}
              className={cn(
                "grid h-9 w-9 place-items-center rounded-lg border transition-colors",
                theme === "light"
                  ? "border-accent bg-accent text-ink"
                  : "border-line/80 bg-surface/50 text-muted hover:border-accent/50 hover:text-fg",
              )}
            >
              {theme === "light" ? (
                <IconMoon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <IconSun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(...content.nav.githubProfileNewTab)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line/80 text-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            <IconGithub className="h-4 w-4" aria-hidden="true" />
          </a>

          <Link
            href="/contact"
            className="hidden rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-colors hover:border-accent/70 hover:bg-accent/15 md:inline-flex"
          >
            {t(...content.nav.contactCta)}
          </Link>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t(...content.nav.closeMenu) : t(...content.nav.openMenu)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line/80 text-fg transition-colors hover:border-accent/40 hover:text-accent md:hidden"
          >
            {open ? (
              <IconClose className="h-4 w-4" aria-hidden="true" />
            ) : (
              <IconMenu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="h-px w-full overflow-hidden bg-line/50" aria-hidden="true">
        <div
          className="h-px origin-left bg-gradient-to-r from-accent via-accent-soft to-cyan transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "overflow-y-auto overscroll-contain border-t border-line/60 bg-ink/95 backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none md:hidden",
          open ? "visible max-h-[calc(100dvh-4.25rem)] opacity-100" : "invisible max-h-0 opacity-0",
        )}
      >
        <nav aria-label={t(...content.nav.mobileNavigation)} className="mx-auto max-w-6xl px-5 py-4">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <SectionLink
                  section={item.id}
                  aria-current={pathname === `/${item.id}` ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors",
                    pathname === `/${item.id}`
                      ? "bg-accent/10 text-accent"
                      : "text-muted hover:bg-surface/60 hover:text-fg",
                  )}
                >
                  <SidebarIcon id={item.id} />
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
            className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-line-strong px-4 py-3 text-sm font-medium text-fg transition-colors hover:border-accent/40 hover:text-accent"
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
    </>
  );
}
