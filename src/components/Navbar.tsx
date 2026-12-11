"use client";

import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [sidebarPeek, setSidebarPeek] = useState(false);
  const sidebarExpanded = !sidebarCollapsed || sidebarPeek;
  const pathname = usePathname();
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const { language, setLanguage } = useLanguage();
  const t = useT();

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-width",
      sidebarExpanded ? "16rem" : "5rem",
    );
  }, [sidebarExpanded]);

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
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
    <aside
      onMouseEnter={() => {
        if (sidebarCollapsed) setSidebarPeek(true);
      }}
      onMouseLeave={() => setSidebarPeek(false)}
      className={cn("fixed inset-y-0 left-0 z-50 hidden flex-col border-r border-line/70 bg-ink/90 py-6 backdrop-blur-xl transition-[width] duration-300 lg:flex", sidebarExpanded ? "w-64 px-5" : "w-20 px-3")}
    >
      <div className={cn("flex items-center", sidebarExpanded ? "justify-between" : "justify-center")}>
      <Link href="/" aria-label={`${site.name} — ${t(...content.nav.home)}`} className="group flex items-center gap-3 rounded-lg">
        <Image src="/logo.svg" alt="" width={40} height={40} unoptimized className="h-10 w-10 object-contain" />
        <span className={cn("leading-tight", !sidebarExpanded && "hidden")}>
          <span className="block text-sm font-medium text-fg">NiceDream Production</span>
        </span>
      </Link>
      {sidebarExpanded && <button type="button" onClick={() => { setSidebarCollapsed(true); setSidebarPeek(false); }} aria-label={t(...content.nav.collapseSidebar)} title={t(...content.nav.collapseSidebar)} className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:bg-surface/60 hover:text-fg"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>}
      </div>
      {!sidebarExpanded && <button type="button" onClick={() => setSidebarCollapsed(false)} aria-label={t(...content.nav.expandSidebar)} title={t(...content.nav.expandSidebar)} className="mx-auto mt-5 grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:bg-surface/60 hover:text-fg"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>}

      <p className={cn("mt-12 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted", !sidebarExpanded && "sr-only")}>{t(...content.nav.navigation)}</p>
      <nav aria-label={t(...content.nav.mainNavigation)} className="mt-3">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={`/${item.id}`}
                aria-current={pathname === `/${item.id}` ? "page" : undefined}
                aria-label={!sidebarExpanded ? t(item.label, item.labelEn) : undefined}
                title={!sidebarExpanded ? t(item.label, item.labelEn) : undefined}
                className={cn(
                  "flex items-center rounded-lg py-3 text-sm transition-[background-color,color,padding,gap] duration-300 ease-out",
                  sidebarExpanded
                    ? "justify-start gap-3 px-3"
                    : "justify-center px-2",
                  pathname === `/${item.id}`
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:bg-surface/60 hover:text-fg",
                )}
              >
                <SidebarIcon id={item.id} />
                <span
                  aria-hidden={!sidebarExpanded}
                  className={cn(
                    "min-w-0 overflow-hidden whitespace-nowrap transition-[max-width,opacity,transform] duration-300 ease-out",
                    sidebarExpanded
                      ? "max-w-40 translate-x-0 opacity-100"
                      : "max-w-0 -translate-x-1 opacity-0",
                  )}
                >
                  {t(item.label, item.labelEn)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <a href={site.github} target="_blank" rel="noopener noreferrer" title="GitHub" className={cn("mt-auto rounded-lg border border-line/80 py-2.5 text-sm text-muted transition-colors hover:border-accent/40 hover:text-accent", sidebarExpanded ? "px-3" : "px-2 text-center")}>
        {sidebarExpanded ? "GitHub" : "GH"} <span className="sr-only">{t(...content.nav.githubProfileNewTab)}</span>
      </a>
    </aside>

    <header
      id="top"
      className={cn(
        cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", sidebarExpanded ? "lg:left-64" : "lg:left-20"),
        scrolled || open
          ? "border-b border-line/70 bg-ink/85 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:mx-0 lg:max-w-none lg:justify-end lg:px-8">
        <Link
          href="/"
          aria-label={`${site.name} — ${t(...content.nav.home)}`}
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3 rounded-lg lg:hidden"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={36}
            height={36}
            unoptimized
            className="h-9 w-9 object-contain transition-transform group-hover:scale-105"
          />
          <span className="hidden leading-tight lg:block">
            <span className="block text-sm font-medium text-fg">
              {site.name}
            </span>
            <span className="block whitespace-nowrap font-mono text-[11px] text-muted">
              {site.role}
            </span>
          </span>
        </Link>

        <nav aria-label={t(...content.nav.mainNavigation)} className="hidden md:block lg:hidden">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/${item.id}`}
                  aria-current={pathname === `/${item.id}` ? "page" : undefined}
                  className={cn(
                    "relative block rounded-md px-3 py-2 text-sm transition-colors",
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
          <div role="group" aria-label={t(...content.nav.chooseLanguage)} className="flex items-center rounded-lg border border-line/80 p-0.5 text-xs">
            <button type="button" onClick={() => setLanguage("id")} aria-pressed={language === "id"} className={cn("rounded-md px-2 py-1.5", language === "id" ? "bg-accent text-ink" : "text-muted hover:text-fg")}>ID</button>
            <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"} className={cn("rounded-md px-2 py-1.5", language === "en" ? "bg-accent text-ink" : "text-muted hover:text-fg")}>EN</button>
          </div>
          <div
            role="group"
            aria-label={t(...content.nav.chooseTheme)}
            className="inline-flex items-center gap-0.5 rounded-lg border border-line/80 bg-surface/50 p-0.5"
          >
            <button
              type="button"
              onClick={() => setTheme("light")}
              aria-label={t(...content.nav.lightMode)}
              aria-pressed={theme === "light"}
              title={t(...content.nav.lightMode)}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-md transition-colors",
                theme === "light"
                  ? "bg-accent text-ink"
                  : "text-muted hover:text-fg",
              )}
            >
              <IconSun className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              aria-label={t(...content.nav.darkMode)}
              aria-pressed={theme === "dark"}
              title={t(...content.nav.darkMode)}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-md transition-colors",
                theme === "dark"
                  ? "bg-accent text-ink"
                  : "text-muted hover:text-fg",
              )}
            >
              <IconMoon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(...content.nav.githubProfile)}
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
        className={cn(
          "overflow-hidden border-t border-line/60 bg-ink/95 backdrop-blur-xl transition-all duration-300 md:hidden",
          open ? "visible max-h-96 opacity-100" : "invisible max-h-0 opacity-0",
        )}
      >
        <nav aria-label={t(...content.nav.mobileNavigation)} className="mx-auto max-w-6xl px-5 py-4">
          <ul className="flex flex-col gap-1">
            {navItems.map((item, index) => (
              <li key={item.id}>
                <Link
                  href={pathname === "/" ? `#${item.id}` : `/${item.id}`}
                  aria-current={pathname === `/${item.id}` ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors",
                    pathname === `/${item.id}`
                      ? "bg-accent/10 text-accent"
                      : "text-muted hover:bg-surface/60 hover:text-fg",
                  )}
                >
            {t(item.label, item.labelEn)}
                  <span className="font-mono text-[11px] text-muted">
                    {`0${index + 1}`}
                  </span>
                </Link>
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
