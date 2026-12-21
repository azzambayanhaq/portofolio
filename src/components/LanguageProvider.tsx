"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getPageCopy, pageTitle } from "@/data/pageCopy";

type Language = "id" | "en";
const LanguageContext = createContext<{ language: Language; setLanguage: (value: Language) => void } | null>(null);
const EVENT_NAME = "nice-dream-language-change";
let sessionLanguage: Language | undefined;
function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}
function getLanguage(): Language {
  if (sessionLanguage) return sessionLanguage;
  try {
    return localStorage.getItem("nice-dream-language") === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}
function getServerLanguage(): Language { return "en"; }

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getLanguage, getServerLanguage);
  const pathname = usePathname();

  // Samakan bahasa dokumen dan metadata dengan pilihan pengunjung setelah
  // hidrasi atau saat berpindah halaman.
  useEffect(() => {
    const copy = getPageCopy(pathname);
    const desiredTitle = pageTitle(pathname, language);
    const desiredDescription =
      language === "en" ? copy.descriptionEn : copy.description;

    const apply = () => {
      document.documentElement.lang = language;

      if (document.title !== desiredTitle) {
        document.title = desiredTitle;
      }

      const description = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (description && description.content !== desiredDescription) {
        description.setAttribute("content", desiredDescription);
      }
    };

    apply();

    // Navigasi klien membuat Next.js memasang metadata server setelah effect
    // ini berjalan. Amati <head> dan pasang kembali nilai sesuai bahasa aktif
    // bila Next menimpanya.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, {
      subtree: true,
      childList: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, [language, pathname]);

  function changeLanguage(value: Language) {
    try {
      localStorage.setItem("nice-dream-language", value);
      sessionLanguage = undefined;
    } catch {
      sessionLanguage = value;
    }
    document.documentElement.lang = value;
    window.dispatchEvent(new Event(EVENT_NAME));
  }
  return <LanguageContext.Provider value={{ language, setLanguage: changeLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

export function useT() {
  const { language } = useLanguage();
  return (id: string, en: string) => language === "id" ? id : en;
}
