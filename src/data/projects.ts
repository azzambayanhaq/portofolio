import { site } from "@/data/site";

export type ProjectAccent = "emerald" | "cyan" | "violet";

export type Project = {
  slug: string;
  title: string;
  titleEn?: string;
  monogram: string;
  category: string;
  categoryEn?: string;
  year?: string;
  description: string;
  descriptionEn?: string;
  stack?: string[];
  images?: { src: string; alt: string; altEn?: string }[];
  highlights?: string[];
  highlightsEn?: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: ProjectAccent;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "nicedream",
    title: "NiceDream Production",
    monogram: "ND",
    category: "Situs studio",
    categoryEn: "Studio website",
    description:
      "Saya membuat situs ini agar pengunjung bisa melihat proyek tim NiceDream, mengenal layanan studio, dan menghubungi kami untuk membahas ide mereka.",
    descriptionEn:
      "I built this site so visitors can explore NiceDream’s projects, learn about the studio’s services, and get in touch to discuss their ideas.",
    images: [
      {
        src: "/projects/nicedream/home.png",
        alt: "Beranda NiceDream Production dengan latar langit berbintang dan bulan sabit",
        altEn: "NiceDream Production home page with a starry sky and a crescent moon",
      },
    ],
    highlights: [
      "Pilihan bahasa Indonesia dan Inggris",
      "Mode terang dan gelap",
    ],
    highlightsEn: [
      "Indonesian and English language options",
      "Light and dark modes",
    ],
    liveUrl: site.studioUrl,
    accent: "cyan",
    featured: true,
  },
  {
    slug: "netdqm",
    title: "NetDQM",
    monogram: "NQ",
    category: "Aplikasi desktop · Sumber terbuka",
    categoryEn: "Desktop App · Open Source",
    year: "2026",
    description:
      "Saya membangun NetDQM agar guru bisa memantau layar siswa, membagikan materi, dan mengadakan kuis dari satu komputer. Saya juga membuat situs tempat pengguna bisa mengunduh aplikasi dan membaca panduan instalasi.",
    descriptionEn:
      "I built NetDQM so teachers can monitor student screens, share lessons, and run quizzes from one computer. I also built the website where users can download the app and read the setup guide.",
    stack: ["Python", "PySide6", "asyncio", "Qt", "Windows", "Linux"],
    images: [
      {
        src: "/projects/netdqm/home-selected.png",
        alt: "Halaman utama website NetDQM berbahasa Inggris dalam mode gelap",
        altEn: "NetDQM product website home page in English and dark mode",
      },
    ],
    highlights: [
      "Dapat digunakan di jaringan lokal tanpa internet",
      "Kunci jawaban kuis tetap tersimpan di server",
      "Guru bisa mengirim berkas dan mencatat kehadiran dari konsol yang sama",
    ],
    highlightsEn: [
      "Runs on a local network without internet access",
      "Quiz answer keys stay on the server",
      "Teachers can send files and record attendance from the same console",
    ],
    liveUrl: "https://netdqm.vercel.app",
    repoUrl: "https://github.com/azzambayanhaq/netdqm-website",
    accent: "emerald",
    featured: false,
  },
  {
    slug: "portofolio",
    title: "Website Portofolio",
    titleEn: "Portfolio Website",
    monogram: "WP",
    category: "Aplikasi web",
    categoryEn: "Web App",
    year: "2026",
    description:
      "Saya merancang portofolio ini agar pengunjung bisa menelusuri karya saya dalam bahasa Indonesia atau Inggris. Di ponsel, semua bagian bisa dibaca dengan menggulir satu halaman. Di desktop, setiap bagian punya halaman sendiri.",
    descriptionEn:
      "I designed this portfolio so visitors can explore my work in Indonesian or English. On phones, visitors can scroll through a single page. On desktop, each section has its own page.",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "React 19"],
    images: [
      {
        src: "/projects/portfolio/home-dark.webp",
        alt: "Beranda portofolio Azzam dalam mode gelap",
        altEn: "Azzam’s portfolio home page in dark mode",
      },
      {
        src: "/projects/portfolio/home-light.webp",
        alt: "Beranda portofolio Azzam dalam mode terang",
        altEn: "Azzam’s portfolio home page in light mode",
      },
    ],
    liveUrl: site.url,
    repoUrl: `${site.github}/portofolio`,
    accent: "cyan",
    featured: false,
  },
];
