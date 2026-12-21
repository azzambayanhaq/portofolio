import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import { pageTitle } from "@/data/pageCopy";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MatrixRain } from "@/components/MatrixRain";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SkipLink } from "@/components/SkipLink";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = pageTitle("/", "en");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.fullName}`,
  },
  description: site.heroDescriptionEn,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "software developer",
    "frontend developer",
    "portofolio",
    "Next.js",
    "TypeScript",
    "Python",
    site.fullName,
    "NetDQM",
  ],
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title,
    description: site.heroDescriptionEn,
    siteName: site.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.heroDescriptionEn,
  },
};

export const viewport: Viewport = {
  themeColor: "#062c30",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("nice-dream-theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-dvh bg-ink font-sans text-fg antialiased">
        <MatrixRain />

        <LanguageProvider>
          <SkipLink />
          <Navbar />
          <div className="relative z-10 pl-0 transition-[padding] duration-300 lg:pl-[var(--sidebar-width,5rem)]">
            {children}
            <Footer />
          </div>
        </LanguageProvider>

      </body>
    </html>
  );
}
