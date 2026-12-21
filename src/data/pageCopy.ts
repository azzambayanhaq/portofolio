import { site } from "@/data/site";

export type PageCopy = {
  /** Judul tanpa nama pemilik portofolio. */
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
};

/**
 * Satu sumber untuk judul dan deskripsi tiap rute. Dipakai oleh metadata
 * server (SEO) dan oleh LanguageProvider (document.title saat toggle bahasa).
 */
export const pageCopy: Record<string, PageCopy> = {
  "/": {
    title: "Portofolio Web & Desktop",
    titleEn: "Web & Desktop Portfolio",
    description: site.heroDescription,
    descriptionEn: site.heroDescriptionEn,
  },
  "/about": {
    title: "Tentang Saya",
    titleEn: "About Me",
    description: "Kenali Azzam, teknisi jaringan yang belajar pemrograman dan mengembangkan NetDQM.",
    descriptionEn: "Meet Azzam, a network technician learning to code and the creator of NetDQM.",
  },
  "/projects": {
    title: "Proyek — NiceDream Production",
    titleEn: "Featured Project — NiceDream Production",
    description: "Kunjungi NiceDream Production, situs yang dibuat Azzam untuk menampilkan karya tim, layanan studio, dan kontak kolaborasi.",
    descriptionEn: "Explore NiceDream Production, the website Azzam built to showcase the team’s work, studio services, and ways to collaborate.",
  },
  "/skills": {
    title: "Keahlian",
    titleEn: "Skills",
    description: "Teknologi yang digunakan Azzam untuk membangun aplikasi web dan desktop.",
    descriptionEn: "The tools Azzam uses to build web and desktop applications.",
  },
  "/journey": {
    title: "Perjalanan",
    titleEn: "Journey",
    description: "Perjalanan Azzam dari laboratorium komputer hingga merilis NetDQM.",
    descriptionEn: "Azzam’s journey from working in a computer lab to releasing NetDQM.",
  },
  "/contact": {
    title: "Kontak",
    titleEn: "Contact",
    description: "Hubungi Azzam melalui WhatsApp atau email untuk membahas proyek dan kolaborasi.",
    descriptionEn: "Contact Azzam on WhatsApp or by email to discuss a project or collaboration.",
  },
};

/** Salinan untuk rute yang tidak terdaftar, dipakai halaman 404. */
const notFoundCopy: PageCopy = {
  title: "Halaman tidak ditemukan",
  titleEn: "Page not found",
  description: "Halaman yang Anda cari tidak ditemukan.",
  descriptionEn: "The page you are looking for could not be found.",
};

/**
 * Ambil salinan berdasarkan pathname. Rute tak dikenal memakai salinan 404,
 * bukan salinan beranda, supaya judul tab tidak menyesatkan.
 */
export function getPageCopy(pathname: string): PageCopy {
  return pageCopy[pathname] ?? notFoundCopy;
}

export function pageTitle(pathname: string, language: "id" | "en") {
  const copy = getPageCopy(pathname);
  const title = language === "id" ? copy.title : copy.titleEn;
  return pathname === "/" ? `${site.fullName} — ${title}` : `${title} | ${site.fullName}`;
}
