export interface ProjectScreenshot {
  src: string;
  label: string;
  fit?: "cover" | "contain";
}

export interface ProjectMetric {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  featured: boolean;
  caseStudySlug?: "skillswap" | "edutrack-id" | "plusfood" | "vinix7-academy";
  filterGroups: ("uiux" | "dev")[];
  role: string;
  period: string;
  tools: string[];
  summary: string;
  coverImage: string;
  mediaFit?: "cover" | "contain";
  gallery?: ProjectScreenshot[];
  metrics?: ProjectMetric[];
  prototypeUrl?: string;
  githubUrl?: string;
}

/** Mengembalikan label tombol yang tepat berdasarkan jenis tautan eksternal proyek. */
export function getExternalActionLabel(
  url: string,
  variant: "card" | "caseStudy" = "card"
): string {
  const isCaseStudy = variant === "caseStudy";
  if (url.includes("figma.com/design")) {
    return isCaseStudy ? "Buka Figma" : "Lihat Figma";
  }
  if (url.includes("figma.com")) {
    return isCaseStudy ? "Buka Prototipe" : "Lihat Prototipe";
  }
  return isCaseStudy ? "Buka Live Demo" : "Lihat Live Demo";
}

export const projectsData: ProjectItem[] = [
  {
    id: "skillswap",
    indexLabel: "01",
    title: "SkillSwap",
    category: "Desain UI Aplikasi Mobile · Finalis Gayatama 5",
    featured: true,
    caseStudySlug: "skillswap",
    filterGroups: ["uiux"],
    role: "UI Designer (Seluruh Alur Layar POV Mahasiswa di Figma)",
    period: "2026",
    tools: ["Figma", "Canva"],
    summary:
      "Kompetisi International UI/UX (bersaing dengan 36 tim) untuk ekosistem tiga peran (Mahasiswa, Mitra UMKM, Mentor Ahli) berbasis TimeCoin hingga portofolio terbentuk otomatis. Saya merancang seluruh alur antarmuka POV Mahasiswa (70 frame / 25+ layar unik) dalam prototipe interaktif Figma agar selaras dengan sistem visual peran tim lainnya.",
    coverImage: "/projects/skillswap/01-onboarding-portfolio.png",
    mediaFit: "contain",
    gallery: [
      { src: "/projects/skillswap/01-onboarding-portfolio.png", label: "Onboarding Auto-Portfolio" },
      { src: "/projects/skillswap/02-dashboard-mahasiswa.png", label: "Home Dashboard Mahasiswa" },
      { src: "/projects/skillswap/03-gig-detail.png", label: "Detail Tugas (Student)" },
      { src: "/projects/skillswap/04-project-workspace.png", label: "Project Workspace Mahasiswa" },
      { src: "/projects/skillswap/05-submit-work.png", label: "Kirim Hasil Kerja" },
      { src: "/projects/skillswap/06-mission-success.png", label: "Mission Accomplished (+5 TimeCoins)" },
      { src: "/projects/skillswap/07-my-portfolio.png", label: "My Portfolio & Skill Graph" },
      { src: "/projects/skillswap/08-reward-hub.png", label: "Reward Hub TimeCoin" },
      { src: "/projects/skillswap/09-poster-ekosistem.jpg", label: "Poster Ekosistem (Karya Anggota Tim)" },
    ],
    metrics: [
      { value: 36, label: "Tim Kompetisi" },
      { value: 25, suffix: "+", label: "Layar POV Mahasiswa" },
      { value: 70, label: "Frame Prototipe Figma" },
    ],
    prototypeUrl:
      "https://www.figma.com/proto/2KWFxbPmWK6vQRAXCBtAqs/SKILLSWAP?node-id=248-2551&t=nCCyW0VvAtfPWZmr-1&scaling=min-zoom&content-scaling=fixed&page-id=112%3A4405&starting-point-node-id=389%3A2039&show-proto-sidebar=1",
  },
  {
    id: "edutrack-id",
    indexLabel: "02",
    title: "EduTrack.id",
    category: "Portal Web Pendidikan · Magang UI/UX VINIX7",
    featured: true,
    caseStudySlug: "edutrack-id",
    filterGroups: ["uiux"],
    role: "UI/UX Designer (Empathy Map, 3 User Persona & 11 Layar Figma)",
    period: "Mei – Juni 2026",
    tools: ["Figma"],
    summary:
      "Portal web pendidikan untuk tiga peran (Admin, Guru, Siswa) guna menyederhanakan alur tugas, penilaian, dan Rapor Digital. Saya menyusun Empathy Map, 3 User Persona, alur pengguna, arsitektur informasi dashboard, wireframe, 11 layar high-fidelity, hingga pustaka komponen reusable di Figma.",
    coverImage: "/projects/edutrack/01-login.jpg",
    mediaFit: "contain",
    gallery: [
      { src: "/projects/edutrack/01-login.jpg", label: "Halaman Login Portal" },
      { src: "/projects/edutrack/02-dashboard-siswa.jpg", label: "Dashboard Siswa" },
      { src: "/projects/edutrack/03-rapor-digital-siswa.jpg", label: "Rapor Digital Siswa" },
      { src: "/projects/edutrack/04-dashboard-guru.jpg", label: "Dashboard Guru" },
      { src: "/projects/edutrack/05-manajemen-tugas-guru.png", label: "Manajemen Tugas Guru" },
      { src: "/projects/edutrack/06-buat-tugas-guru.png", label: "Buat Tugas Baru (Guru)" },
      { src: "/projects/edutrack/07-detail-tugas-guru.jpg", label: "Detail Tugas & Penilaian" },
      { src: "/projects/edutrack/08-dashboard-admin.png", label: "Dashboard Admin" },
      { src: "/projects/edutrack/08-admin-daftar-siswa.png", label: "Admin · Kelola Data Siswa" },
      { src: "/projects/edutrack/09-admin-daftar-guru.png", label: "Admin · Kelola Data Guru" },
      { src: "/projects/edutrack/10-admin-daftar-kelas.png", label: "Admin · Kelola Data Kelas" },
    ],
    prototypeUrl:
      "https://www.figma.com/design/ZWbeQoVHWWYJPb7qqRomFS/LMS--EDUTRACK.ID--FIX?node-id=0-1",
    metrics: [
      { value: 3, label: "Peran Pengguna" },
      { value: 3, label: "User Persona" },
      { value: 11, label: "Layar High-Fidelity" },
    ],
  },
  {
    id: "plusfood",
    indexLabel: "03",
    title: "PlusFood",
    category: "Marketplace Makanan Surplus · MSIB Batch 5 VINIX7",
    featured: true,
    caseStudySlug: "plusfood",
    filterGroups: ["uiux", "dev"],
    role: "UI/UX Drafter (~50% Layar Final), UX Researcher, Kontributor Back-End & QA",
    period: "Agustus – Desember 2026",
    tools: [
      "Figma",
      "UX Research",
      "Microsoft Clarity",
      "Antigravity",
      "Laravel",
      "Vue.js",
      "Inertia.js",
      "Tailwind CSS",
      "Supabase",
    ],
    summary:
      "Marketplace makanan surplus untuk mahasiswa dan UMKM kuliner sekitar kampus dengan fitur QR self-pickup. Saya merancang sekitar 50% layar final di Figma, menjalankan UX Research serta Usability Testing (Think-Aloud & Microsoft Clarity pada 3 penguji lapangan), serta berkontribusi di pengembangan dan QA.",
    coverImage: "/projects/plusfood/01-beranda.jpg",
    gallery: [
      { src: "/projects/plusfood/01-beranda.jpg", label: "Beranda Mahasiswa" },
      { src: "/projects/plusfood/02-katalog.jpg", label: "Katalog Surplus" },
      { src: "/projects/plusfood/03-checkout.jpg", label: "Checkout & Jadwal Ambil" },
      { src: "/projects/plusfood/04-wadah-alergi.jpg", label: "Pilihan Wadah & Catatan Alergi" },
      { src: "/projects/plusfood/05-dashboard-mitra.jpg", label: "Dashboard Mitra UMKM" },
      { src: "/projects/plusfood/06-input-surplus.jpg", label: "Kelola & Input Surplus Kilat" },
      { src: "/projects/plusfood/07-scan-qr.jpg", label: "Scan QR Code Mahasiswa" },
      { src: "/projects/plusfood/08-validasi-sukses.jpg", label: "Validasi Tiket Kasir" },
    ],
    metrics: [
      { value: 3, label: "Penguji Lapangan" },
      { value: 100, suffix: "%", label: "Task Success Rate" },
      { value: 6.0, decimals: 1, suffix: " / 7", label: "Skor SEQ" },
    ],
    githubUrl: "https://github.com/arya27Q/PlusFood-app",
  },
  {
    id: "vinix7-academy",
    indexLabel: "04",
    title: "VINIX7 Academy",
    category: "Platform LMS & Penilaian · Proyek Akhir MSIB VINIX7",
    featured: true,
    caseStudySlug: "vinix7-academy",
    filterGroups: ["uiux", "dev"],
    role: "Frontend Specialist (Code-First Design System, Slicing UI & Integrasi API)",
    period: "November 2026",
    tools: ["React", "Vite", "Tailwind CSS", "Node.js", "Supabase", "Antigravity", "Vercel"],
    summary:
      "Platform mini-course dan penilaian interaktif 10 modul (450 bank soal) dengan progressive gating (KKM 80), rotasi paket soal PG & essay, cooldown 60 detik, serta analisis topik lemah. Saya menyusun design system langsung secara code-first dan slicing UI di React, Vite, & Tailwind CSS v4 hingga lolos Lighthouse Performance 100/97.",
    coverImage: "/projects/vinix-academy/01-beranda.jpg",
    gallery: [
      { src: "/projects/vinix-academy/01-beranda.jpg", label: "Beranda Dashboard" },
      { src: "/projects/vinix-academy/02-katalog-modul.jpg", label: "Katalog 10 Modul Progressive Gating" },
      { src: "/projects/vinix-academy/03-halaman-materi.jpg", label: "Halaman Materi & Slide Modul" },
      { src: "/projects/vinix-academy/04-ujian-modul.jpg", label: "Evaluasi Akhir Modul" },
      { src: "/projects/vinix-academy/05-umpan-balik-skor.jpg", label: "Umpan Balik Skor & Cooldown" },
      { src: "/projects/vinix-academy/06-analisis-pembahasan.jpg", label: "Analisis Topik Lemah & Pembahasan" },
      { src: "/projects/vinix-academy/07-tampilan-ponsel.jpg", label: "Tampilan Responsif Ponsel", fit: "contain" },
    ],
    metrics: [
      { value: 10, label: "Modul · KKM 80" },
      { value: 450, label: "Bank Soal" },
      { value: 97, suffix: " / 100", label: "Lighthouse Mobile" },
    ],
    prototypeUrl: "https://vinix-academy.vercel.app/",
  },
  {
    id: "bolaku",
    indexLabel: "05",
    title: "Bolaku",
    category: "Desain UI Aplikasi Pemesanan Lapangan",
    featured: false,
    filterGroups: ["uiux"],
    role: "UI Designer (Gaya Visual, Halaman Beranda & Profil beserta Submenu)",
    period: "April – Mei 2025",
    tools: ["Figma"],
    summary:
      "Tugas kuliah UI/UX secara berkelompok untuk merancang aplikasi pemesanan lapangan. Saya bertanggung jawab menentukan gaya visual serta merancang halaman Beranda dan Profil beserta submenu-nya di Figma, sementara layar lainnya dan desain logo dikerjakan anggota tim.",
    coverImage: "/projects/bolaku/01-beranda.jpg",
    mediaFit: "contain",
    gallery: [
      { src: "/projects/bolaku/01-beranda.jpg", label: "Halaman Beranda (Karya Saya)" },
      { src: "/projects/bolaku/02-profil.png", label: "Halaman Profil (Karya Saya)" },
      { src: "/projects/bolaku/03-bantuan-dukungan.png", label: "Submenu Bantuan & Dukungan (Karya Saya)" },
      { src: "/projects/bolaku/04-edit-profil.png", label: "Submenu Edit Profil (Karya Saya)" },
      { src: "/projects/bolaku/05-order.png", label: "Halaman Order (Anggota Tim)" },
      { src: "/projects/bolaku/06-record-pesanan.jpg", label: "Record Pesanan (Anggota Tim)" },
    ],
    prototypeUrl:
      "https://www.figma.com/proto/wpM2O4gSN8pDB8kDSFQrrr/Bolaku-Prototype?node-id=7-6467&p=f&t=U8KYcfXPs9oLXpW8-1&scaling=scale-down&content-scaling=fixed&page-id=2%3A6&starting-point-node-id=7%3A6439&show-proto-sidebar=1",
  },
  {
    id: "recynect",
    indexLabel: "06",
    title: "RecyNect",
    category: "Smart Matching Engine Daur Ulang · Lomba Web App Logicodix",
    featured: false,
    filterGroups: ["dev"],
    role: "Core Logic & Full-Stack Developer (Matching Engine & Modul Pengelola)",
    period: "November 2026",
    tools: ["Express.js", "TypeScript", "Next.js", "Prisma ORM", "MySQL", "Antigravity"],
    summary:
      "Aplikasi web Smart Matching Engine untuk lomba web app Logicodix yang menghubungkan masyarakat dengan mitra pengelola sampah daur ulang. Saya mengimplementasikan 4 sub-algoritma inti matching engine beserta sistem penilaian rute, serta mengintegrasikan CRUD material harga beli dan profil dinamis mitra pengelola (Next.js, Express.js, TypeScript, Prisma ORM, MySQL) dengan dukungan Antigravity.",
    coverImage: "/projects/recynect/01-beranda.jpg",
    gallery: [
      { src: "/projects/recynect/01-beranda.jpg", label: "Beranda RecyNect" },
      { src: "/projects/recynect/02-keunggulan.jpg", label: "Keunggulan Mesin Pencocokan" },
      { src: "/projects/recynect/03-formulir-pencocokan.jpg", label: "Formulir Pencocokan Sampah" },
      { src: "/projects/recynect/04-prioritas-rekomendasi.jpg", label: "Pilihan Prioritas Rekomendasi" },
      { src: "/projects/recynect/05-hasil-peta-rute.jpg", label: "Hasil Pencocokan & Peta Rute" },
      { src: "/projects/recynect/06-direktori-pengelola.jpg", label: "Direktori Pengelola Sampah" },
      { src: "/projects/recynect/07-detail-mitra.jpg", label: "Detail Mitra & Daftar Harga" },
      { src: "/projects/recynect/08-kategori-sampah.jpg", label: "Kategori Sampah & Standar Mutu" },
    ],
    githubUrl: "https://github.com/arya27Q/logicodix-web-app--RecyNect",
  },
  {
    id: "jenjang",
    indexLabel: "07",
    title: "Jenjang",
    category: "Aplikasi Mobile Analisis Kesenjangan Keterampilan · Tugas Besar Individu",
    featured: false,
    filterGroups: ["dev"],
    role: "Mobile Developer & Perancang Sistem (Individu, Dibantu Antigravity)",
    period: "November – Desember 2026",
    tools: ["Flutter", "Antigravity"],
    summary:
      "Tugas besar individu mata kuliah Pemrograman Aplikasi Bergerak berupa aplikasi mobile Flutter untuk peran pengguna dan admin. Menghadirkan analisis kesenjangan keterampilan berbobot berbasis aturan serta roadmap belajar mingguan otomatis dengan pengembangan kode dibantu Antigravity.",
    coverImage: "/projects/jenjang/01-beranda-pengguna.jpg",
    mediaFit: "contain",
    gallery: [
      { src: "/projects/jenjang/01-beranda-pengguna.jpg", label: "Beranda Pengguna" },
      { src: "/projects/jenjang/02-analisis-kesenjangan.jpg", label: "Analisis Kesenjangan" },
      { src: "/projects/jenjang/03-grafik-keterampilan.png", label: "Grafik Tingkat Keterampilan" },
      { src: "/projects/jenjang/04-roadmap-mingguan.jpg", label: "Roadmap Mingguan" },
      { src: "/projects/jenjang/05-bukti-saya.png", label: "Bukti Kompetensi" },
      { src: "/projects/jenjang/06-mode-gelap.jpg", label: "Mode Gelap (Dark Mode)" },
      { src: "/projects/jenjang/07-panel-admin.jpg", label: "Panel Admin (Kelola Karier)" },
      { src: "/projects/jenjang/08-masuk.png", label: "Halaman Masuk" },
    ],
    githubUrl: "https://github.com/MuhammadMirzaFatih/Jenjang",
  },
];
