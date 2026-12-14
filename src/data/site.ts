export type Site = {
  name: string;
  handle: string;
  role: string;
  location: string;
  availability: string;
  availabilityEn: string;
  /** Isi dengan email Anda untuk menampilkan tombol email di bagian kontak. */
  email?: string;
  instagramHandle: string;
  instagramUrl: string;
  instagramQr: string;
  whatsappNumber: string;
  github: string;
  linkedin: string;
  /** URL produksi, dipakai untuk metadata, canonical, sitemap, dan robots. */
  url: string;
  tagline: string;
  taglineEn: string;
  heroDescription: string;
  heroDescriptionEn: string;
};

export const site: Site = {
  name: "Nice Dream",
  handle: "azzambayanhaq",
  role: "Vibe Coder",
  location: "Indonesia",
  availability: "Terbuka untuk Kolaborasi",
  availabilityEn: "Open to collaboration",
  email: "azzamuslim@gmail.com",
  instagramHandle: "azzam_bayanhaq",
  instagramUrl: "https://www.instagram.com/azzam_bayanhaq/",
  instagramQr: "/contact/instagram-qr.png",
  whatsappNumber: "0881012168012",
  github: "https://github.com/azzambayanhaq",
  linkedin: "https://www.linkedin.com/in/azzam-bayanhaq/",
  url: "https://portofolio.nicedream.my.id",
  tagline:
    "Membangun produk web dan aplikasi desktop yang rapi dan enak dipakai.",
  taglineEn:
    "Building polished, easy-to-use web products and desktop applications.",
  heroDescription:
    "Saya Azzam. Saya belajar pengembangan software dengan membangun proyek nyata—mulai dari aplikasi web menggunakan React, TypeScript, dan bantuan AI, hingga aplikasi desktop dengan Python.",
  heroDescriptionEn:
    "I’m Azzam. I’m learning software development by building real projects—from web applications with React, TypeScript, and AI assistance to desktop applications with Python.",
};

export const navItems = [
  { id: "about", label: "Tentang", labelEn: "About" },
  { id: "projects", label: "Proyek", labelEn: "Projects" },
  { id: "skills", label: "Keahlian", labelEn: "Skills" },
  { id: "journey", label: "Perjalanan", labelEn: "Journey" },
  { id: "contact", label: "Kontak", labelEn: "Contact" },
] as const;
