import { site } from "@/data/site";

/** Sepasang teks: [Bahasa Indonesia, English]. */
function p(id: string, en: string) {
  return [id, en] as const;
}

export type CopyPair = ReturnType<typeof p>;

/**
 * Pusat teks antarmuka dan konten section.
 *
 * Teks identitas (nama, peran, tagline, ketersediaan) berada di `site.ts`;
 * teks proyek dan foto berada di file datanya masing-masing. File ini khusus
 * untuk copy yang dipakai langsung oleh komponen.
 */
export const content = {
  common: {
    newTab: p(" (buka di tab baru)", " (opens in a new tab)"),
    sourceCode: p("Kode sumber", "Source code"),
    visitWebsite: p("Cek websitenya", "Visit website"),
    preview: p("Pratinjau", "Preview"),
    present: p("Sekarang", "Present"),
  },
  skipLink: {
    label: p("Lewati ke konten utama", "Skip to main content"),
  },
  nav: {
    home: p("ke beranda", "back to home"),
    collapseSidebar: p("Minimalkan sidebar", "Collapse sidebar"),
    expandSidebar: p("Perluas sidebar", "Expand sidebar"),
    navigation: p("Navigasi", "Navigation"),
    mainNavigation: p("Navigasi utama", "Main navigation"),
    chooseLanguage: p("Pilih bahasa", "Choose language"),
    switchToEnglish: p("Ganti bahasa ke Inggris", "Switch language to English"),
    switchToIndonesian: p("Ganti bahasa ke Indonesia", "Switch language to Indonesian"),
    chooseTheme: p("Pilih tema", "Choose theme"),
    lightMode: p("Mode terang", "Light mode"),
    darkMode: p("Mode gelap", "Dark mode"),
    githubProfile: p("Profil GitHub", "GitHub profile"),
    githubProfileNewTab: p(
      "Profil GitHub (buka di tab baru)",
      "GitHub profile (opens in a new tab)",
    ),
    contactCta: p("Hubungi", "Contact me"),
    openMenu: p("Buka menu navigasi", "Open navigation menu"),
    closeMenu: p("Tutup menu navigasi", "Close navigation menu"),
    mobileNavigation: p("Navigasi mobile", "Mobile navigation"),
  },
  footer: {
    navigation: p("Navigasi", "Navigation"),
    navigationLabel: p("Navigasi footer", "Footer navigation"),
    rights: p("Hak cipta dilindungi.", "All rights reserved."),
    builtWith: p(
      "Dirancang & Dikembangkan oleh NiceDream Production.",
      "Designed & Developed by NiceDream Production.",
    ),
  },
  hero: {
    heading: p(
      "Halo, saya Azzam. Saya seorang Vibe Coder, sedang belajar React, TypeScript, dan Python, serta membangun dengan AI.",
      "Hi, I'm Azzam. I'm a Vibe Coder, learning React, TypeScript, and Python, and building with AI.",
    ),
    /** Baris pertama judul yang terlihat; nama tetap "Azzam" di kedua bahasa. */
    greeting: p("Halo, saya ", "Hi, I'm "),
    /** Awalan baris kedua, sebelum teks yang berganti-ganti. */
    linePrefix: p("Saya ", "I'm "),
    projectsCta: p("Lihat Proyek", "View Projects"),
    contactCta: p("Hubungi Saya", "Contact Me"),
    rotatingSkills: {
      id: [
        "seorang Vibe Coder",
        "sedang belajar React",
        "sedang belajar TypeScript",
        "sedang belajar Python",
        "membangun dengan AI",
      ],
      en: [
        "a Vibe Coder",
        "learning React",
        "learning TypeScript",
        "learning Python",
        "building with AI",
      ],
    },
  },
  sections: {
    about: {
      eyebrow: p("Tentang Saya", "About Me"),
      title: p(
        "Terus belajar, bertumbuh, dan membangun hal yang bermanfaat.",
        "Always learning, growing, and building useful things.",
      ),
    },
    projects: {
      eyebrow: p("Proyek Pilihan", "Selected Projects"),
      title: p(
        "Beberapa hal yang sudah saya bangun.",
        "A few things I have built.",
      ),
      description: p(
        "Dari aplikasi desktop open source sampai situs web. Setiap proyek punya tautan ke demo atau kode sumbernya.",
        "From an open-source desktop app to websites. Each project links to its live site or source code.",
      ),
    },
    skills: {
      eyebrow: p("Keahlian", "Skills"),
      title: p(
        "Perangkat yang saya pakai sehari-hari.",
        "Tools I use every day.",
      ),
      description: p(
        "Bukan daftar panjang tanpa arah, tetapi alat yang benar-benar saya gunakan untuk membangun dan merilis produk.",
        "Not a long list without direction, but the tools I actually use to build and ship products.",
      ),
    },
    journey: {
      eyebrow: p("Perjalanan", "Journey"),
      title: p(
        "Jejak proyek yang saya kerjakan.",
        "A timeline of my projects.",
      ),
      description: p(
        "Urutan singkat dari proyek pertama sampai yang terbaru, beserta teknologi yang terlibat di dalamnya.",
        "A brief timeline from my first project to the latest, including the technologies involved.",
      ),
    },
    contact: {
      eyebrow: p("Kontak", "Contact"),
      title: p(
        "Punya ide atau proyek? Mari bicara.",
        "Have an idea or project? Let’s talk.",
      ),
      description: p(
        "Saya terbuka untuk pekerjaan freelance, kolaborasi open source, atau sekadar bertukar pikiran soal produk dan desain antarmuka.",
        "I’m open to freelance work, open-source collaboration, or simply exchanging ideas about products and interface design.",
      ),
    },
  },
  about: {
    facts: [
      {
        label: p("Fokus", "Focus"),
        value: p("Web & Desktop App", "Web & Desktop App"),
      },
      {
        label: p("Stack utama", "Main stack"),
        value: p("TypeScript · Python", "TypeScript · Python"),
      },
      {
        label: p("Basis", "Based in"),
        value: p(site.location, site.location),
      },
      {
        label: p("Status", "Availability"),
        value: p(site.availability, site.availabilityEn),
      },
    ] satisfies { label: CopyPair; value: CopyPair }[],
    paragraphs: [
      p(
        "Nama saya Muhammad Azzam Bayaanul Haq. Saya lahir pada 1999 dan lulus dari jurusan Otomotif di SMK Negeri 1 Gunung Sindur pada 2017.",
        "My name is Muhammad Azzam Bayaanul Haq. I was born in 1999 and graduated from the Automotive program at SMK Negeri 1 Gunung Sindur in 2017.",
      ),
      p(
        "Sejak 2018, saya bekerja di DQM (Darul Qur’an Mulia). Saya pernah menjadi operator laboratorium komputer dan kini bekerja sebagai teknisi jaringan. Saya juga sedang menempuh pendidikan S1 Manajemen Keuangan di Universitas Pamulang. Saya terus mengembangkan kemampuan dan memperdalam pengetahuan, terutama di bidang teknologi.",
        "Since 2018, I have worked at DQM (Darul Qur’an Mulia). I previously worked as a computer lab operator and now work as a network technician. I am also pursuing a bachelor’s degree in Financial Management at Universitas Pamulang. I continue to develop my skills and deepen my knowledge, especially in technology.",
      ),
      p(
        "Saya mulai mengenal pemrograman dari seorang teman sekantor. Dari proses belajar tersebut, saya mengembangkan NetDQM, produk pertama saya, beserta situs untuk mengunduhnya. Saat ini, saya terus mencoba hal-hal baru dan terbuka terhadap saran serta masukan.",
        "I first learned about programming from a colleague. Through that learning process, I built NetDQM, my first product, and created a website where people can download it. I am now exploring new ideas and welcome suggestions and feedback.",
      ),
    ],
    githubLink: p(
      "Lihat aktivitas saya di GitHub",
      "View my activity on GitHub",
    ),
  },
  contact: {
    githubCta: p("Hubungi lewat GitHub", "Connect on GitHub"),
    whatsappCta: p("Chat via WhatsApp", "Chat on WhatsApp"),
    emailCta: p("Kirim Email", "Send Email"),
    location: p("Lokasi", "Location"),
    status: p("Status", "Availability"),
    openProfile: p("Buka profil", "Open profile"),
    instagramQrAlt: (handle: string) =>
      p(
        `Kode QR Instagram @${handle}`,
        `Instagram QR code for @${handle}`,
      ),
  },
  feedback: {
    title: p("Kritik dan Saran", "Feedback"),
    description: p(
      "Bagikan masukan tentang website ini. Pesan akan disiapkan untuk dikirim secara pribadi melalui WhatsApp atau email.",
      "Share your thoughts about this website. Your message will be prepared for private delivery through WhatsApp or email.",
    ),
    nameLabel: p("Nama atau inisial", "Name or initials"),
    optional: p("Opsional", "Optional"),
    namePlaceholder: p("Contoh: Budi atau B", "e.g. Alex or A"),
    messageLabel: p("Pesan", "Message"),
    messagePlaceholder: p(
      "Tulis kritik, saran, atau pesan...",
      "Write your feedback or message...",
    ),
    messageIntro: p("Pesan dari formulir portofolio", "Message from the portfolio form"),
    whatsappCta: p("Lanjutkan via WhatsApp", "Continue via WhatsApp"),
    emailCta: p("Kirim via email", "Send via email"),
    whatsappReady: p(
      "WhatsApp terbuka dengan pesan Anda. Tekan Kirim di WhatsApp untuk mengirimnya.",
      "WhatsApp opened with your message. Press Send in WhatsApp to deliver it.",
    ),
    emailReady: p(
      "Aplikasi email terbuka dengan pesan Anda. Tekan Kirim untuk mengirimnya.",
      "Your email app opened with the message. Press Send to deliver it.",
    ),
    emailNotConfigured: p(
      "Alamat email tujuan belum diatur.",
      "The destination email address is not configured yet.",
    ),
    emailSubject: p("Pesan dari portofolio", "Message from portfolio"),
  },
  gallery: {
    label: p("Galeri foto", "Photo gallery"),
    previous: p("Foto sebelumnya", "Previous photo"),
    next: p("Foto berikutnya", "Next photo"),
    showPhoto: (index: number, count: number) =>
      p(
        `Tampilkan foto ${index} dari ${count}`,
        `Show photo ${index} of ${count}`,
      ),
    currentPhoto: (index: number, count: number) =>
      p(`Foto ${index} dari ${count}`, `Photo ${index} of ${count}`),
  },
  project: {
    visitHost: (host: string) =>
      p(
        `Kunjungi ${host} (buka di tab baru)`,
        `Visit ${host} (opens in a new tab)`,
      ),
  },
  notFound: {
    eyebrow: p("404", "404"),
    title: p("Halaman tidak ditemukan.", "Page not found."),
    description: p(
      "Tautan yang Anda buka mungkin sudah dipindahkan atau tidak pernah ada. Mari kembali ke halaman utama.",
      "The link you opened may have moved or never existed. Let’s head back home.",
    ),
    homeCta: p("Kembali ke beranda", "Back to home"),
    projectsCta: p("Lihat proyek", "View projects"),
  },
} as const;
