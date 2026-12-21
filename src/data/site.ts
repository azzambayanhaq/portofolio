export type Site = {
  name: string;
  fullName: string;
  studioUrl: string;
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
  name: "Azzam",
  fullName: "Muhammad Azzam Bayaanul Haq",
  studioUrl: "https://nicedream.my.id",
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
    "Saya teknisi jaringan yang belajar membuat aplikasi web dan desktop. Berbekal pengalaman sebagai operator lab komputer, saya membangun NetDQM untuk membantu guru mengelola kelas.",
  heroDescriptionEn:
    "I’m a network technician learning to build web and desktop apps. Drawing on my experience as a computer lab operator, I built NetDQM to help teachers manage their classrooms.",
};

const whatsappDigits = site.whatsappNumber.replace(/\D/g, "").replace(/^0/, "62");
export const whatsappUrl = `https://wa.me/${whatsappDigits}`;

export const navItems = [
  { id: "about", label: "Tentang", labelEn: "About" },
  { id: "projects", label: "Proyek", labelEn: "Projects" },
  { id: "skills", label: "Keahlian", labelEn: "Skills" },
  { id: "journey", label: "Perjalanan", labelEn: "Journey" },
  { id: "contact", label: "Kontak", labelEn: "Contact" },
] as const;
