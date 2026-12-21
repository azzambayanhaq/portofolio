export type TimelineEntry = {
  period: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  tags?: string[];
  current?: boolean;
};

export const timeline: TimelineEntry[] = [
  {
    period: "2018",
    title: "Mulai bekerja di Darul Qur’an Mulia",
    titleEn: "Joined Darul Qur’an Mulia",
    description:
      "Saya pernah mengelola laboratorium komputer sebagai operator. Kini saya bekerja sebagai teknisi jaringan di DQM.",
    descriptionEn:
      "I worked as a computer lab operator at DQM. Today, I work there as a network technician.",
  },
  {
    period: "19 November 2026",
    title: "NetDQM — aplikasi open source",
    titleEn: "NetDQM — open-source app",
    description:
      "Merilis aplikasi manajemen lab komputer dengan Python dan PySide6: pemantauan layar, remote control, siaran materi, transfer file, kuis, dan absensi dalam satu konsol guru.",
    descriptionEn:
      "Released a computer lab management app built with Python and PySide6, bringing screen monitoring, remote control, lesson broadcasting, file transfer, quizzes, and attendance into one teacher console.",
    tags: ["Python", "PySide6", "asyncio", "ChatGPT", "OpenCode", "MIT License"],
  },
  {
    period: "19 November 2026",
    title: "NetDQM — situs produk",
    titleEn: "NetDQM — product website",
    description:
      "Saya membuat situs NetDQM dengan HTML, CSS, dan JavaScript, lalu menerbitkannya di Vercel. Situs ini memuat penjelasan fitur, panduan unduh, dan catatan rilis.",
    descriptionEn:
      "Built the NetDQM product website with HTML, CSS, and JavaScript, including feature docs, download guides, and release pages, then deployed it to Vercel.",
    tags: ["HTML", "CSS", "JavaScript", "ChatGPT", "OpenCode", "Vercel"],
  },
  {
    period: "28 November 2026",
    title: "Website portofolio pribadi",
    titleEn: "Personal portfolio website",
    description:
      "Saya membuat portofolio ini dengan Next.js, TypeScript, dan Tailwind CSS. Saya menambahkan dua pilihan bahasa, tema terang dan gelap, serta navigasi dengan keyboard.",
    descriptionEn:
      "I built this portfolio with Next.js, TypeScript, and Tailwind CSS. I added support for two languages, light and dark themes, and keyboard navigation.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "ChatGPT", "OpenCode"],
  },
  {
    period: "Sekarang",
    title: "Terbuka untuk peluang baru",
    titleEn: "Open to new opportunities",
    description:
      "Mencari proyek dan kolaborasi di bidang frontend web dan aplikasi desktop, baik freelance maupun open source.",
    descriptionEn:
      "Looking for projects and collaborations in web frontend and desktop applications, whether freelance or open source.",
    current: true,
  },
];
