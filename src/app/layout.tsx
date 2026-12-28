import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Muhammad Mirza Fatih | UI/UX & Front-End",
  description:
    "Portofolio Muhammad Mirza Fatih — Mahasiswa Sistem Informasi UNESA (Semester 6) & Finalis Gayatama 5 yang terbuka untuk magang UI/UX Design, UX Research, Front-End & Product Engineer.",
  keywords: [
    "Muhammad Mirza Fatih",
    "Mirza Fatih",
    "UI/UX Designer",
    "Front-End Developer",
    "Sistem Informasi UNESA",
    "Finalis Gayatama 5",
    "Portofolio UI/UX",
    "Magang UI/UX & Front-End",
    "Studi Kasus UI/UX",
    "Figma",
    "Sidoarjo",
    "Surabaya"
  ],
  authors: [{ name: "Muhammad Mirza Fatih" }],
  creator: "Muhammad Mirza Fatih",
  metadataBase: new URL("https://portofolio-muhammad.vercel.app"),
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://portofolio-muhammad.vercel.app",
    title: "Muhammad Mirza Fatih | UI/UX & Front-End",
    description:
      "Mahasiswa Sistem Informasi UNESA (Semester 6) | UI/UX & Front-End | Finalis Gayatama 5. Studi kasus SkillSwap, EduTrack.id, PlusFood, serta prototipe interaktif di Figma.",
    siteName: "Portofolio Muhammad Mirza Fatih",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Mirza Fatih | UI/UX & Front-End",
    description:
      "Mahasiswa Sistem Informasi UNESA (Semester 6) | UI/UX & Front-End | Finalis Gayatama 5 — Terbuka untuk magang UI/UX & Front-End.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="icon" href="/mirza-avatar.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-paper-50 text-ink-900 antialiased selection:bg-studio-100 selection:text-studio-700 overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
