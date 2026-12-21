import type { Metadata } from "next";
import { pageCopy, pageTitle } from "@/data/pageCopy";
import { site } from "@/data/site";

const OG_IMAGE_ALT =
  "Portrait of Azzam and a preview of his portfolio website";

/**
 * Metadata per halaman agar preview media sosial tidak selalu memakai judul
 * dan URL beranda. Judul/deskripsi diambil dari `pageCopy` supaya tidak
 * duplikat dengan teks yang dipakai toggle bahasa di sisi klien.
 *
 * Metadata server memakai versi Inggris karena itu bahasa bawaan situs;
 * setelah hydration, LanguageProvider menyesuaikan `document.title` dan meta
 * description bila pengunjung memilih Indonesia.
 */
export function pageMetadata(path: string): Metadata {
  const copy = pageCopy[path] ?? pageCopy["/"];
  const fullTitle = pageTitle(path, "en");

  return {
    title: copy.titleEn,
    description: copy.descriptionEn,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: new URL(path, site.url).toString(),
      title: fullTitle,
      description: copy.descriptionEn,
      siteName: site.fullName,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: copy.descriptionEn,
      images: [{ url: "/twitter-image", width: 1200, height: 630, alt: OG_IMAGE_ALT }],
    },
  };
}
