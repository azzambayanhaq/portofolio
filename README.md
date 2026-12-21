# Website Portofolio

Portofolio pribadi seorang software developer — dibangun dengan Next.js 16,
React 19, TypeScript, dan Tailwind CSS v4. Tema "Teal Ocean" dengan mode terang
dan gelap, latar hujan kode Matrix, navigasi yang ramah keyboard, serta
antarmuka dua bahasa (Indonesia/English) yang bisa diganti tanpa reload.

Portofolio pribadi di <https://portofolio.nicedream.my.id>. Situs NiceDream Production berada di <https://nicedream.my.id>.

## Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) — App Router, Turbopack, Cache Components |
| UI | React 19 |
| Bahasa | TypeScript |
| Styling | Tailwind CSS v4 (`@theme` + `@tailwindcss/turbopack`) |
| Kontak | Draf WhatsApp dan email, serta salin pesan |
| Lint | ESLint 9 (flat config, `eslint-config-next`) |
| Font | Geist & Geist Mono via `next/font` |

## Menjalankan project

Butuh **Node.js 20.9+** (project ini dikembangkan di Node 26).

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Jalankan development server |
| `npm run build` | Build production |
| `npm run start` | Jalankan hasil build |
| `npm run lint` | Cek kode dengan ESLint |

## Hosting lokal dengan Docker

Docker memakai Node.js 22 agar sesuai dengan kebutuhan Next.js 16. Jalankan
website sebagai layanan produksi di PC:

```bash
docker compose up -d --build
```

Situs tersedia lokal di <http://127.0.0.1:3000>. Port hanya dibuka pada loopback
PC. Untuk menjalankan Cloudflare Tunnel, buat tunnel remotely-managed di
dashboard Cloudflare dan atur hostname publik `portofolio.nicedream.my.id`
menuju `http://localhost:3000`. Connector memakai jaringan
host PC dan HTTP/2. Simpan token tunnel dalam file `.env` yang diabaikan Git:

```text
CLOUDFLARE_TUNNEL_TOKEN=token-dari-dashboard
```

Lalu jalankan `docker compose --profile public up -d`. Jangan membagikan atau
commit token tersebut. Pantau log dengan `docker compose logs -f portfolio`
atau `docker compose logs -f cloudflared`; hentikan layanan dengan
`docker compose down`.

## Formulir kontak

Pengunjung bisa mengisi nama atau inisial dan menulis pesan hingga 1.000 karakter.
Formulir menyiapkan draf yang perlu dikirim sendiri melalui WhatsApp atau aplikasi
email. Pengunjung juga bisa menyalin pesan jika aplikasi tersebut tidak tersedia.
Portofolio tidak menyimpan pesan atau menampilkannya sebagai komentar publik.
Formulir ini tidak memerlukan konfigurasi Supabase.

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Hero + potret melingkar. Di layar < `md`, semua section ditumpuk di bawah hero |
| `/about` | Latar belakang, fokus, dan cara kerja |
| `/projects` | Pratinjau NiceDream Production dan tautan ke situs studio |
| `/skills` | Kelompok keahlian dan alat |
| `/journey` | Timeline perjalanan belajar |
| `/contact` | WhatsApp, email, GitHub, LinkedIn, Instagram + QR, dan formulir pesan |
| Rute lain | Halaman 404 kustom, dua bahasa, dengan tautan kembali ke beranda dan proyek |

Di desktop, beranda sengaja hanya menampilkan hero; section lain punya halaman
sendiri dan diakses lewat navbar. Di mobile, semua section tetap ada di beranda
agar bisa digulir dalam satu alur.

`robots.txt` dan `sitemap.xml` dibuat otomatis dari `src/app/robots.ts` dan
`src/app/sitemap.ts`, memakai `site.url`. Gambar Open Graph dan kartu Twitter
dihasilkan oleh `src/app/opengraph-image.tsx` dan `src/app/twitter-image.tsx`
(1200 × 630, potret hero + screenshot situs).

## Struktur folder

```text
src/
├── app/
│   ├── layout.tsx          # Root layout: font, metadata, tema pre-paint, Navbar, Footer
│   ├── page.tsx            # Beranda: Hero (+ semua section di layar kecil)
│   ├── globals.css         # Token @theme, tema terang, animasi, utilitas
│   ├── opengraph-image.tsx # Gambar OG 1200×630 (potret + screenshot situs)
│   ├── twitter-image.tsx   # Memakai ulang gambar OG untuk kartu Twitter
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── skills/page.tsx
│   ├── journey/page.tsx
│   ├── contact/page.tsx
│   ├── not-found.tsx       # Halaman 404 kustom
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── Navbar.tsx          # Navigasi halaman, menu mobile, tombol tema & bahasa
│   ├── SectionLink.tsx     # Tautan ke bagian beranda di ponsel dan rute di desktop
│   ├── Footer.tsx
│   ├── NotFound.tsx        # Isi halaman 404 (dua bahasa, mengikuti tema)
│   ├── LanguageProvider.tsx# State bahasa, sinkronisasi <html lang>, judul, deskripsi
│   ├── SkipLink.tsx        # Tautan lompat ke konten utama (ikut bahasa aktif)
│   ├── MatrixRain.tsx      # Latar hujan kode (canvas) + lapisan awan mode terang
│   ├── PhotoGallery.tsx    # Galeri screenshot: panah, titik, swipe, keyboard
│   ├── ProjectCard.tsx     # Kartu proyek
│   ├── ProjectThumbnail.tsx
│   ├── Feedback.tsx        # Draf pesan WhatsApp atau email dan tombol salin
│   ├── Reveal.tsx          # Animasi scroll reveal (IntersectionObserver)
│   ├── SectionHeading.tsx  # Judul section; <h2> di beranda, <h1> di subpage
│   └── icons.tsx           # Ikon SVG inline, tanpa dependensi
├── sections/               # Tiap halaman merender satu section
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   └── Contact.tsx
├── data/                   # Semua konten terpusat di sini
│   ├── site.ts             # Identitas, sosial, WhatsApp, URL produksi, navItems
│   ├── content.ts          # Teks antarmuka & section dalam pasangan ID/EN
│   ├── pageCopy.ts         # Judul + deskripsi metadata per rute (ID/EN)
│   ├── gallery.ts          # Potret hero
│   ├── projects.ts         # Proyek + screenshot
│   ├── skills.ts
│   └── experience.ts
└── lib/
    ├── cn.ts               # Penggabung className
    ├── metadata.ts         # Metadata per halaman dari pageCopy
    └── supabase.ts         # Klien lama untuk komentar, tidak dipakai formulir

public/
├── gallery/                # Potret hero
├── og/portfolio-preview.png# Screenshot untuk gambar OG
├── projects/<slug>/        # Screenshot proyek (.png/.webp)
└── contact/instagram-qr.png

supabase/feedback.sql       # Arsip skema komentar lama
```

## Kustomisasi

Hampir semua konten berada di `src/data/`, jadi tidak perlu menyentuh komponen.

### Identitas dan tautan — `src/data/site.ts`

Nama, peran, lokasi, status ketersediaan, tautan sosial, WhatsApp, email,
URL portofolio, URL studio, dan `navItems`. Nomor WhatsApp ditulis dalam
format lokal (`08…`) dan otomatis diubah menjadi tautan `wa.me/62…`.

### Potret hero — `src/data/gallery.ts` + `public/gallery/`

1. Simpan foto ke `public/gallery/` (huruf kecil, tanda hubung, tanpa spasi).
2. Perbarui `src`, `alt`, dan `altEn` pada `portrait` di `src/data/gallery.ts`.

Bingkai hero berbentuk lingkaran dan memakai `object-cover`, jadi rasio lain akan
terpotong. Ukuran yang disarankan: 1200 × 1200 px, di bawah ±250 KB. Foto ini
juga dipakai sebagai bahan gambar Open Graph.

### Proyek — `src/data/projects.ts` + `public/projects/<slug>/`

Hanya proyek dengan `featured: true` yang tampil di halaman Proyek dan beranda
ponsel. Saat ini hanya NiceDream Production yang ditampilkan.
Setiap proyek punya `slug`, `title`, `category`, `description`, `monogram`, dan
`accent`. Kolom `year`, `stack`, `highlights`, `liveUrl`, `repoUrl`, dan `images`
bersifat opsional. Versi Inggris memakai `titleEn`, `categoryEn`, `descriptionEn`,
`highlightsEn`, dan `altEn` per gambar; jika tidak diisi, teks Indonesia yang
dipakai. Tombol demo/repo hanya dirender jika URL diisi, jadi tidak ada tombol
mati. Jika `images` berisi lebih dari satu screenshot, panah dan titik navigasi
muncul otomatis; autoplay dimatikan di kartu proyek.

### Bahasa (ID/EN) — `src/components/LanguageProvider.tsx`

- Bahasa bawaan adalah **English**. Pilihan disimpan di `localStorage` dengan
  kunci `nice-dream-language`; tekan **ID** untuk memakai Bahasa Indonesia dan
  pilihan itu bertahan saat halaman dimuat ulang.
- Saat bahasa berganti, `LanguageProvider` memperbarui `document.documentElement.lang`,
  `document.title`, dan `meta[name="description"]`. Sebuah `MutationObserver`
  memasang kembali nilai itu bila navigasi klien Next.js menimpa metadata server.
- Teks antarmuka dan section ada di `src/data/content.ts` sebagai pasangan
  `[Indonesia, English]`; judul/deskripsi metadata per rute ada di
  `src/data/pageCopy.ts`.
- Metadata yang dirender server (untuk crawler dan preview media sosial) memakai
  Bahasa Inggris. Setelah hydration, pengunjung yang memilih ID mendapat judul
  dan deskripsi Bahasa Indonesia. Untuk preview media sosial versi Indonesia
  perlu rute terpisah, mis. `/id/...`.

### Keahlian dan perjalanan

- `src/data/skills.ts` — kelompok keahlian (`skillGroups`).
- `src/data/experience.ts` — timeline (`timeline`), urut dari awal hingga sekarang.

### Tema dan warna — `src/app/globals.css`

Palet gelap ada di blok `@theme`, palet terang di `html[data-theme="light"]`.
Ubah satu nilai di sana untuk mengganti warna seluruh situs, termasuk warna
hujan Matrix (`--color-matrix-primary`, `--color-matrix-secondary`).

Tema awal selalu gelap. Pilihan pengunjung disimpan di `localStorage` dengan
kunci `nice-dream-theme`. Sebuah skrip inline kecil di `<head>` (`layout.tsx`)
memasang tema sebelum paint agar tidak ada kedipan; `Navbar.tsx` lalu
menyelaraskan `theme-color` dan state tombol setelah React aktif. Di mode
terang, canvas hujan disembunyikan dan diganti lapisan awan dekoratif.

### Latar hujan kode — `src/components/MatrixRain.tsx`

Parameter di bagian atas file:

| Konstanta | Arti |
| --- | --- |
| `CHARACTERS` | Kumpulan karakter yang dijatuhkan |
| `FONT_SIZE` | Tinggi huruf sekaligus jarak baris (px) |
| `COLUMN_DENSITY` | Jarak kolom; makin besar makin rapat |
| `FALL_SPEED` | Kecepatan dalam **baris per detik** (bukan per frame) |
| `TRAIL_ROWS` | Panjang jejak tiap tetesan |
| `OPACITY` | Opasitas ekor tetesan |
| `TARGET_FPS` | Batas frame (30 fps) agar layar 120/144 Hz tidak boros |

Hujan berhenti saat mode terang, tab tidak terlihat, atau pengunjung meminta
animasi dikurangi (saat itu hanya satu frame statis yang digambar).

## Aksesibilitas

- Skip link ke konten utama, semua section memakai `aria-labelledby`.
- Satu `<h1>` per halaman dan urutan heading menurun tanpa lompatan level.
- Menu mobile memakai `aria-expanded`/`aria-controls`, bisa ditutup dengan
  `Escape`, dan tidak dapat difokuskan saat tersembunyi.
- Galeri bisa dioperasikan dengan tombol panah kiri/kanan, swipe di layar
  sentuh, dan tombol titik navigasi; tombol titik punya area sentuh 24 × 24 px.
- `prefers-reduced-motion` mematikan reveal, animasi ping, hujan Matrix, dan
  smooth scroll.
- `html[lang]` mengikuti bahasa aktif, dan pesan status formulir memakai
  `role="status"`.

## Deploy

Untuk memakai Vercel, impor repositori GitHub dan pilih `main` sebagai cabang
produksi. Hubungkan subdomain `portofolio.nicedream.my.id` ke proyek ini.

Alternatif: `npm run build` lalu `npm run start` di server sendiri.

## Catatan

- Konten situs ditulis dalam Bahasa Indonesia dan Bahasa Inggris, dan sengaja
  tidak memuat proyek, pengalaman, atau angka yang tidak nyata.
- `next.config.ts` mengaktifkan Cache Components, partial prefetching, dan
  header keamanan dasar (`X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`).
