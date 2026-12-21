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
    sourceCode: p("Kode situs", "Website code"),
    visitWebsite: p("Cek websitenya", "Visit website"),
    preview: p("Pratinjau", "Preview"),
    present: p("Sekarang", "Present"),
  },
  skipLink: {
    label: p("Lewati ke konten utama", "Skip to main content"),
  },
  nav: {
    home: p("ke beranda", "back to home"),
    navigation: p("Navigasi", "Navigation"),
    mainNavigation: p("Navigasi utama", "Main navigation"),
    chooseLanguage: p("Pilih bahasa", "Choose language"),
    switchToEnglish: p("Ganti bahasa ke Inggris", "Switch language to English"),
    switchToIndonesian: p("Ganti bahasa ke Indonesia", "Switch language to Indonesian"),
    chooseTheme: p("Pilih tema", "Choose theme"),
    lightMode: p("Aktifkan mode terang", "Switch to light mode"),
    darkMode: p("Aktifkan mode gelap", "Switch to dark mode"),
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
    projectsCta: p("Lihat Proyek", "View Project"),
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
        "Dari lab komputer ke pengembangan aplikasi.",
        "From the computer lab to building software.",
      ),
    },
    projects: {
      eyebrow: p("Proyek Pilihan", "Featured Project"),
      title: p("Galeri karya tim kami.", "A home for our team’s work."),
    },
    skills: {
      eyebrow: p("Keahlian", "Skills"),
      title: p(
        "Perangkat yang saya pakai sehari-hari.",
        "Tools I use every day.",
      ),
      description: p(
        "Saya memakai React dan TypeScript untuk web, serta Python dan PySide6 untuk aplikasi desktop.",
        "I use React and TypeScript for the web, and Python and PySide6 for desktop apps.",
      ),
    },
    journey: {
      eyebrow: p("Perjalanan", "Journey"),
      title: p(
        "Pengalaman kerja dan proyek saya.",
        "My work experience and projects.",
      ),
      description: p(
        "Perjalanan saya mengenal teknologi, dari mengelola lab hingga merilis NetDQM.",
        "How I got into technology, from running a computer lab to releasing NetDQM.",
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
        value: p("Aplikasi web & desktop", "Web & desktop apps"),
      },
      {
        label: p("Stack utama", "Main stack"),
        value: p("TypeScript · Python", "TypeScript · Python"),
      },
      {
        label: p("Lokasi", "Based in"),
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
    openProfile: p("Buka profil", "Open profile"),
    instagramQrAlt: (handle: string) =>
      p(
        `Kode QR Instagram @${handle}`,
        `Instagram QR code for @${handle}`,
      ),
  },
  feedback: {
    title: p("Pesan dan saran", "Messages and feedback"),
    description: p(
      "Tulis pesan, lalu pilih WhatsApp atau email. Anda bisa meninjau dan mengirimnya di aplikasi pilihan Anda.",
      "Write a message, then choose WhatsApp or email. Review and send it in your preferred app.",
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
    emailCta: p("Lanjutkan via email", "Continue via email"),
    copyMessage: p("Salin pesan", "Copy message"),
    copied: p("Pesan disalin.", "Message copied."),
    whatsappReady: p(
      "Tekan Kirim di WhatsApp. Jika chat tidak terbuka, salin pesan dan gunakan nomor di atas.",
      "Press Send in WhatsApp. If the chat doesn’t open, copy your message and use the number above.",
    ),
    emailReady: p(
      "Tekan Kirim di aplikasi email. Jika aplikasi tidak terbuka, salin pesan dan gunakan alamat email di atas.",
      "Press Send in your email app. If it doesn’t open, copy your message and use the email address above.",
    ),
    manualCopy: p(
      "Pilih dan salin teks di bawah ini secara manual.",
      "Select and copy the text below manually.",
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
    projectsCta: p("Lihat proyek", "View project"),
  },
} as const;
