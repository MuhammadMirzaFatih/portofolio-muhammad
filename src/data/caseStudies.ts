import { ProjectScreenshot } from "./projects";

export type CaseStudySlug = "skillswap" | "edutrack-id" | "plusfood" | "vinix7-academy";

export interface CaseStudyMetric {
  value: string;
  label: string;
  detail: string;
  barPercent?: number;
}

export interface CaseStudyRoleBlock {
  role: string;
  focus: string;
  capabilities: string[];
}

export interface CaseStudyFinding {
  id: string;
  severity: "Mayor" | "Minor";
  area: string;
  problem: string;
  solution: string;
}

export interface CaseStudyData {
  slug: CaseStudySlug;
  indexNumber: string;
  title: string;
  subtitle: string;
  contextBadge: string;
  period: string;
  myRole: string;
  teamContext: string;
  tools: string[];
  heroImage: string;
  heroFit?: "cover" | "contain";
  prototypeUrl?: string;
  githubUrl?: string;
  metrics?: CaseStudyMetric[];
  overview: string;
  problemTitle: string;
  problemPoints: {
    heading: string;
    description: string;
  }[];
  processTitle: string;
  processDescription: string;
  designRationale?: {
    title: string;
    summary: string;
    points: string[];
  };
  roleArchitecture?: CaseStudyRoleBlock[];
  flowSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  usabilityFindings?: {
    title: string;
    subtitle: string;
    items: CaseStudyFinding[];
  };
  qualityAudit?: {
    title: string;
    summary: string;
    scores: {
      metric: string;
      before: string;
      after: string;
    }[];
  };
  gallery: ProjectScreenshot[];
  honestScope: {
    whatDone: string[];
    limitations: string[];
    learnings: string[];
  };
}

export const caseStudiesData: Record<CaseStudySlug, CaseStudyData> = {
  skillswap: {
    slug: "skillswap",
    indexNumber: "01",
    title: "SkillSwap",
    subtitle:
      "Menjaga konsistensi visual dan pengalaman mahasiswa dalam ekosistem micro-volunteering berbasis TimeCoin.",
    contextBadge: "Finalis International UI/UX Competition (Gayatama 5)",
    period: "2026",
    myRole: "UI Designer — Seluruh Alur Layar POV Mahasiswa di Figma (70 Frame)",
    teamContext: "Proyek tim kompetisi bersaing dengan 36 tim (poster ekosistem & peran lain dikerjakan anggota tim).",
    tools: ["Figma", "Canva"],
    heroImage: "/projects/skillswap/01-onboarding-portfolio.png",
    heroFit: "contain",
    prototypeUrl:
      "https://www.figma.com/proto/2KWFxbPmWK6vQRAXCBtAqs/SKILLSWAP?node-id=248-2551&t=nCCyW0VvAtfPWZmr-1&scaling=min-zoom&content-scaling=fixed&page-id=112%3A4405&starting-point-node-id=389%3A2039&show-proto-sidebar=1",
    metrics: [
      {
        value: "36 Tim",
        label: "Peserta Kompetisi",
        detail: "Lolos sebagai Finalis International UI/UX Competition (Gayatama 5) UNESA.",
      },
      {
        value: "25+ Layar",
        label: "Alur POV Mahasiswa",
        detail: "Mencakup onboarding, verifikasi KTM, gig detail, workspace, hingga reward hub.",
      },
      {
        value: "70 Frame",
        label: "Prototipe Interaktif",
        detail: "Lengkap dengan variasi state, feedback status TimeCoin, dan navigasi prototipe.",
      },
    ],
    overview:
      "SkillSwap adalah rancangan aplikasi mobile ekosistem tiga peran — Mahasiswa, Mitra UMKM, dan Mentor Ahli — yang menggantikan transaksi uang dengan ekonomi TimeCoin untuk micro-volunteering dan barter keahlian, hingga portofolio mahasiswa terbentuk otomatis setelah menyelesaikan tugas.",
    problemTitle: "Tantangan: Menyatukan 3 Peran dalam Satu Alur TimeCoin yang Jelas",
    problemPoints: [
      {
        heading: "Kesenjangan Pengalaman Nyata Mahasiswa",
        description:
          "Mahasiswa butuh proyek mikro nyata untuk membangun portofolio terverifikasi sebelum lulus, namun sulit menembus kesempatan kerja penuh waktu.",
      },
      {
        heading: "Kebutuhan UMKM & Bimbingan Terarah",
        description:
          "Mitra UMKM membutuhkan bantuan keahlian digital/operasional ringan, sementara Mentor Ahli berperan meninjau kualitas hasil kerja mahasiswa.",
      },
      {
        heading: "Menjaga Kohesi Antarmuka Lintas Peran",
        description:
          "Karena dikerjakan secara tim dengan pembagian peran desain, tampilan POV Mahasiswa harus menyatu mulus dengan POV Mentor Ahli dan POV Mitra UMKM.",
      },
    ],
    processTitle: "Alur Kerja Mahasiswa End-to-End di Figma",
    processDescription:
      "Berfokus penuh pada perjalanan pengguna Mahasiswa (Student) dari pertama membuka aplikasi, memilih gig, bekerja di ruang sesi bersama mentor, hingga mendapatkan TimeCoin dan portofolio otomatis.",
    designRationale: {
      title: "Alasan Keputusan Desain: Menyelaraskan POV Mahasiswa ke POV Mentor & POV UMKM",
      summary:
        "Dalam pembagian kerja tim, rekan saya terlebih dahulu menyusun rancangan tampilan untuk POV Mentor Ahli dan POV Mitra UMKM. Tugas saya di sisi POV Mahasiswa adalah menerjemahkan bahasa visual tersebut agar seluruh aplikasi terasa dirancang sebagai satu produk yang utuh.",
      points: [
        "Mengikuti sistem warna, radius kartu, dan hierarki tipografi yang telah ditetapkan pada layar POV Mentor dan POV UMKM sehingga perpindahan antar-peran tetap konsisten.",
        "Menonjolkan status TimeCoin dan progres verifikasi mentor di layar utama Mahasiswa agar pengguna langsung paham imbal balik non-moneter dari setiap gig.",
        "Menutup perjalanan tugas dengan layar Auto-Portfolio & Reward Hub agar mahasiswa melihat hasil akhir kerja mereka langsung tersimpan sebagai bukti karya.",
      ],
    },
    roleArchitecture: [
      {
        role: "Mahasiswa (Fokus Desain Saya)",
        focus: "Menjelajahi gig, mengerjakan tugas di workspace, dan membangun portofolio otomatis.",
        capabilities: [
          "Onboarding menuju auto-portfolio",
          "Eksplorasi detail tugas & syarat",
          "Ruang sesi, kirim karya, dan reward TimeCoin",
        ],
      },
      {
        role: "Mitra UMKM (Rancangan Tim)",
        focus: "Mengajukan kebutuhan bantuan keahlian mikro berbasis TimeCoin.",
        capabilities: [
          "Pembuatan brief tugas untuk mahasiswa",
          "Peninjauan progres & penyelesaian transaksi TimeCoin",
        ],
      },
      {
        role: "Mentor Ahli (Rancangan Tim)",
        focus: "Mendampingi dan memvalidasi kualitas hasil kerja mahasiswa.",
        capabilities: [
          "Review hasil kerja di session workspace",
          "Validasi kualitas sebelum TimeCoin cair",
        ],
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Onboarding Auto-Portfolio",
        detail:
          "Memperkenalkan konsep barter waktu & keahlian sejak layar pembuka dengan penekanan bahwa setiap tugas terverifikasi otomatis menjadi portofolio.",
      },
      {
        step: "02",
        title: "Gig Detail & Pengambilan Tugas",
        detail:
          "Menyajikan kebutuhan Mitra UMKM, estimasi TimeCoin, tenggat waktu, serta peran Mentor pendamping secara ringkas agar mudah diputuskan.",
      },
      {
        step: "03",
        title: "Session Workspace & Submit Work",
        detail:
          "Ruang kolaborasi terstruktur untuk mengunggah progres karya, menerima masukan Mentor, hingga pengiriman final.",
      },
      {
        step: "04",
        title: "Reward Hub & Transaksi TimeCoin",
        detail:
          "Konfirmasi pencairan TimeCoin yang transparan beserta riwayat kredit waktu yang dapat ditukarkan dengan sesi belajar atau layanan keahlian lain.",
      },
    ],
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
    honestScope: {
      whatDone: [
        "Merancang seluruh alur layar POV Mahasiswa (70 frame / 25+ layar unik) dan prototipe interaktif di Figma.",
        "Menjaga kohesi komponen dan tata bahasa visual terhadap desain POV Mentor & POV UMKM dari anggota tim.",
        "Mengantarkan tim bersaing di antara 36 tim hingga menjadi Finalis International UI/UX Competition (Gayatama 5) UNESA 2026.",
      ],
      limitations: [
        "Proyek diselesaikan dalam lingkup kompetisi tim tanpa sesi wawancara pengguna atau usability testing formal.",
        "Poster ekosistem dan layar untuk peran selain Mahasiswa dikerjakan oleh anggota tim lain.",
      ],
      learnings: [
        "Mendesain di dalam tim menuntut kepekaan membaca pola desain peran lain supaya sistem visual tidak terpecah.",
        "Menyederhanakan alur transaksi non-uang (TimeCoin) butuh feedback visual yang eksplisit di tiap transisi status.",
      ],
    },
  },

  "edutrack-id": {
    slug: "edutrack-id",
    indexNumber: "02",
    title: "EduTrack.id",
    subtitle:
      "Menyatukan pengelolaan tugas, penilaian guru, dan rapor digital siswa dalam satu portal web tiga peran.",
    contextBadge: "Magang UI/UX Designer Intern · VINIX7",
    period: "Mei – Juni 2026",
    myRole: "UI/UX Designer (Empathy Map, 3 User Persona & 11 Layar Figma)",
    teamContext: "Proyek perancangan web portal akademik hingga 11 layar high-fidelity di Figma.",
    tools: ["Figma"],
    heroImage: "/projects/edutrack/02-dashboard-siswa.jpg",
    heroFit: "contain",
    prototypeUrl:
      "https://www.figma.com/design/ZWbeQoVHWWYJPb7qqRomFS/LMS--EDUTRACK.ID--FIX?node-id=0-1",
    metrics: [
      {
        value: "11 Layar",
        label: "High-Fidelity Web UI",
        detail: "Halaman Login serta workspace lengkap Admin, Guru, dan Siswa di Figma.",
      },
      {
        value: "3 Persona",
        label: "Persona & Empathy Map",
        detail: "Pemetaan pain points & goals untuk Andi (Siswa), Pak Budi (Guru), dan Siti (Admin).",
      },
      {
        value: "3 Peran",
        label: "Arsitektur Terintegrasi",
        detail: "Menyatukan data master, manajemen tugas, penilaian, dan Rapor Digital.",
      },
    ],
    overview:
      "EduTrack.id adalah portal web pendidikan yang dirancang untuk menyederhanakan alur pengelolaan tugas dan penilaian akademik bagi tiga peran utama — Admin, Guru, dan Siswa — dilengkapi Empathy Map, 3 User Persona, serta fitur Rapor Digital yang transparan.",
    problemTitle: "Masalah Akademik yang Dihadapi Sekolah & Guru",
    problemPoints: [
      {
        heading: "Sistem Akademik Belum Terintegrasi",
        description:
          "Pengelolaan daftar kelas, pembagian tugas, hingga rekap nilai sering tersebar di alur yang terpisah sehingga menyulitkan koordinasi.",
      },
      {
        heading: "Antarmuka Portal Kurang Intuitif",
        description:
          "Banyak portal edukasi konvensional memiliki navigasi rumit yang membuat guru lambat memantau pengumpulan dan siswa bingung melihat nilai.",
      },
      {
        heading: "Kebutuhan Transparansi Penilaian",
        description:
          "Siswa dan guru membutuhkan tampilan ringkasan perkembangan nilai per semester yang mudah dibaca tanpa harus mengolah tabel manual.",
      },
    ],
    processTitle: "Pemetaan Persona, Arsitektur 3 Peran & 11 Layar Figma",
    processDescription:
      "Dimulai dari menyusun Empathy Map dan 3 User Persona (Andi untuk Siswa, Pak Budi untuk Guru, dan Siti untuk Admin), memetakan arsitektur informasi dashboard, hingga merakit 11 layar high-fidelity dan komponen reusable di Figma.",
    roleArchitecture: [
      {
        role: "Admin Sekolah",
        focus: "Pusat kendali data master dan pemantauan ringkasan sistem.",
        capabilities: [
          "Statistik ringkas total siswa, guru, dan kelas",
          "Kelola data siswa (tambah, edit, hapus)",
          "Kelola data guru, mata pelajaran, dan daftar kelas",
        ],
      },
      {
        role: "Guru",
        focus: "Efisiensi pembuatan tugas, pemantauan pengumpulan, dan penilaian.",
        capabilities: [
          "Monitoring kelas diajar, tugas aktif, dan tugas belum dinilai",
          "Form Buat Tugas Baru (judul, deskripsi, mapel, kelas, deadline)",
          "Daftar pengumpulan siswa & input nilai beserta feedback",
        ],
      },
      {
        role: "Siswa",
        focus: "Kejelasan tenggat tugas, jadwal pelajaran, dan Rapor Digital.",
        capabilities: [
          "Ringkasan tugas belum dikerjakan, terkumpul, & rata-rata nilai",
          "Jadwal pelajaran mingguan langsung di dashboard",
          "Rapor Digital dengan grafik perbandingan nilai antar-semester",
        ],
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Login Berbasis Peran",
        detail:
          "Satu halaman masuk bersih untuk mengarahkan Admin, Guru, dan Siswa ke workspace masing-masing tanpa membingungkan navigasi.",
      },
      {
        step: "02",
        title: "Guru Membuat & Membagikan Tugas",
        detail:
          "Form terstruktur dengan mata pelajaran, kelas target, deadline, serta lampiran soal agar tugas langsung muncul di beranda siswa.",
      },
      {
        step: "03",
        title: "Pemantauan Pengumpulan & Penilaian",
        detail:
          "Guru melihat status pengumpulan siswa per tugas secara terpusat lalu memberikan nilai dan umpan balik langsung.",
      },
      {
        step: "04",
        title: "Rapor Digital Siswa",
        detail:
          "Menyajikan rata-rata nilai, nilai tertinggi/terendah, tabel per mata pelajaran, dan grafik perbandingan semester lalu vs semester ini.",
      },
    ],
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
    honestScope: {
      whatDone: [
        "Menyusun Empathy Map, 3 User Persona (Andi, Pak Budi, Siti), user flow, dan arsitektur informasi untuk Admin, Guru, serta Siswa.",
        "Merancang 11 layar utama high-fidelity dan komponen reusable di Figma untuk menjaga konsistensi sidebar, kartu metrik, dan tabel.",
      ],
      limitations: [
        "Ruang lingkup proyek berhenti di tahap perancangan UI/UX di Figma (belum mencakup implementasi back-end maupun database).",
        "Validasi awal baru berupa pemetaan Empathy Map & User Persona; belum dilakukan wawancara pengguna langsung atau usability testing pasca-desain.",
      ],
      learnings: [
        "Perbedaan peran (Admin vs Guru vs Siswa) membutuhkan porsi hierarki yang berbeda: Admin butuh tabel padat, Guru butuh aksi cepat menilai, Siswa butuh kejelasan tenggat.",
        "Menstandarkan komponen kartu metrik dan sidebar di Figma mempercepat perancangan lintas 11 layar.",
      ],
    },
  },

  plusfood: {
    slug: "plusfood",
    indexNumber: "03",
    title: "PlusFood",
    subtitle:
      "Marketplace makanan surplus kampus dengan arsitektur Dual-Perspective, riset lapangan, dan validasi Microsoft Clarity.",
    contextBadge: "Proyek Utama Studi Independen MSIB Batch 5 · VINIX7",
    period: "Agustus – Desember 2026",
    myRole: "UI/UX Drafter (~50% Layar Final di Figma), UX Researcher, Kontributor Back-End & QA",
    teamContext: "Proyek kolaboratif 10 minggu bersama rekan tim (Laravel 11/13, Vue.js 3, Inertia.js, Tailwind CSS, Supabase).",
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
    heroImage: "/projects/plusfood/01-beranda.jpg",
    heroFit: "cover",
    githubUrl: "https://github.com/arya27Q/PlusFood-app",
    metrics: [
      {
        value: "100%",
        label: "Task Success Rate",
        detail: "Seluruh 3 penguji lapangan menuntaskan skenario utama tanpa bimbingan.",
      },
      {
        value: "6,0 / 7",
        label: "Skor SEQ Rata-rata",
        detail: "Kategori Baik/Mudah (rincian penguji: 6/7, 5/7, dan 7/7).",
      },
      {
        value: "83 → 100",
        label: "Lighthouse Accessibility",
        detail: "Peningkatan aksesibilitas & SEO POV Mahasiswa mobile menjadi zona hijau.",
      },
    ],
    overview:
      "PlusFood menghubungkan mahasiswa hemat dengan UMKM kuliner sekitar kampus melalui flash-sale makanan surplus diskon 60%–80% dan mekanisme QR self-pickup, dibangun secara Dual-Perspective untuk kebutuhan pembeli mobile-first dan kasir UMKM.",
    problemTitle: "Dua Masalah Nyata & Insight Wawancara Lapangan",
    problemPoints: [
      {
        heading: "Krisis Mahasiswa Kos (Agus & Riko — Mahasiswa Rantau)",
        description:
          "Dengan anggaran makan ketat sekitar Rp11.000–Rp15.000/hari, mahasiswa sering menghabiskan 15–30 menit berkeliling malam hari tanpa kepastian stok makanan murah.",
      },
      {
        heading: "Kerugian Surplus UMKM (Mas Danu — Kantin Greenwood UNESA)",
        description:
          "Gerai UMKM menanggung estimasi kerugian ~Rp40.000/outlet/minggu akibat stok makanan tak terjual, sementara promo manual lewat IG Story lambat dan tanpa reservasi instan.",
      },
      {
        heading: "Solusi Terintegrasi (Triple Impact)",
        description:
          "Kepastian porsi lewat reservasi kunci stok & tiket QR untuk mahasiswa, pemulihan modal harian tanpa potongan komisi bagi UMKM, serta pengurangan food waste kampus.",
      },
    ],
    processTitle: "Arsitektur Dual-POV & Alur Self-Pickup",
    processDescription:
      "Merancang sekitar 50% layar final di Figma bersama tim untuk memisahkan pengalaman mobile-first mahasiswa dari dashboard kasir operasional Mitra UMKM.",
    roleArchitecture: [
      {
        role: "POV Mahasiswa (Mobile-First)",
        focus: "Jelajah cepat tanpa login paksa di awal hingga terbit tiket QR pickup.",
        capabilities: [
          "Filter radius zona kampus, harga, diet & catatan alergi",
          "Mode jelajah bebas login (browse-first) & lock stok instan",
          "Opsi wadah ramah lingkungan (bawa wadah sendiri Rp0) & QR Ticket",
        ],
      },
      {
        role: "POV Mitra UMKM (Kasir Desktop & Mobile)",
        focus: "Unggah surplus kilat (< 1 menit) dan validasi tiket anti-klaim ganda.",
        capabilities: [
          "Smart Recovery Assistant menghitung persentase balik modal",
          "Monitoring pesanan real-time tanpa reload halaman",
          "Scan QR kamera/input token 3 digit dengan proteksi double-claim",
        ],
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Browse-First Tanpa Terhalang Login",
        detail:
          "Pada perangkat mobile, mahasiswa langsung masuk ke beranda katalog tanpa splash screen atau login wajib di awal untuk memangkas friksi.",
      },
      {
        step: "02",
        title: "Filter Zona Kampus & Catatan Alergi",
        detail:
          "Mahasiswa menyaring porsi berdasarkan kampus, harga hemat, preferensi diet, lalu memilih kemasan ramah lingkungan sebelum checkout.",
      },
      {
        step: "03",
        title: "Tiket QR & Token 3 Digit",
        detail:
          "Pemesanan mengunci kuota stok otomatis dan menerbitkan tiket QR unik untuk ditunjukkan saat penjemputan di kasir warung.",
      },
      {
        step: "04",
        title: "Validasi Kasir & Pelacak Pemulihan Modal",
        detail:
          "Mitra memindai QR (< 3 detik) dengan proteksi anti-klaim ganda; saldo pemulihan modal dan estimasi CO2e langsung terakumulasi.",
      },
    ],
    usabilityFindings: {
      title: "Temuan Usability Testing (Think-Aloud + Microsoft Clarity)",
      subtitle:
        "Diujikan tanpa bimbingan (No Guidance) kepada 3 penguji lapangan: Andika (Mahasiswa, 6/7), Raka (Mahasiswa, 5/7), dan Mas Danu (Mitra UMKM, 7/7) pada lingkungan deployment uji.",
      items: [
        {
          id: "U-01",
          severity: "Mayor",
          area: "Katalog & Kartu Menu (POV Mahasiswa)",
          problem:
            "Rekaman Microsoft Clarity mendeteksi 3 dead clicks (detik 1:28–1:34) karena penguji mengklik foto produk dan label harga, padahal hanya judul kartu yang bisa diklik.",
          solution:
            "Membungkus seluruh area kartu menu dalam satu area klik terpadu dengan efek hover dan indikator panah aksi yang jelas.",
        },
        {
          id: "U-02",
          severity: "Minor",
          area: "Detail Produk Mobile",
          problem:
            "Label Halal/Vegetarian sempat disangka tombol filter dan tampilan informasi detail di layar HP memicu scroll berlebihan.",
          solution:
            "Mengubah label menjadi badge statis non-interaktif dan merapikan informasi lewat chunking sehingga tinggi scroll berkurang >60%.",
        },
        {
          id: "U-03",
          severity: "Minor",
          area: "Onboarding Mobile",
          problem:
            "Splash screen awal di perangkat mobile terasa sempit dan pengguna harus masuk ulang setelah mendaftar.",
          solution:
            "Menghapus splash screen khusus mobile dan menggantinya dengan alur browse-first (frictionless UX) di mana login hanya diminta saat reservasi.",
        },
      ],
    },
    qualityAudit: {
      title: "Hasil Audit Chrome Lighthouse (POV Mahasiswa Mobile)",
      summary:
        "Selain usability testing, dilakukan optimasi performa gambar WebP (eager + fetchpriority='high'), penyesuaian rasio kontras warna >= 5,2:1, atribut aria-label, serta isolasi hak akses peran (RBAC). Portal POV Mitra UMKM mencapai skor 100 di seluruh parameter.",
      scores: [
        { metric: "Performance (Mobile)", before: "81", after: "91" },
        { metric: "Accessibility (Mobile)", before: "83", after: "100" },
        { metric: "SEO (Mobile)", before: "92", after: "100" },
        { metric: "Best Practices", before: "100", after: "100" },
      ],
    },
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
    honestScope: {
      whatDone: [
        "Merancang sekitar 50% layar final di Figma bersama tim pada fase UI/UX, lalu melakukan wawancara kebutuhan pengguna dan Usability Testing (Think-Aloud + Microsoft Clarity).",
        "Membantu implementasi di stack Laravel, Vue.js, Inertia.js, Tailwind CSS dengan bantuan Antigravity serta pengujian QA dan audit RBAC.",
      ],
      limitations: [
        "Mekanisme pembayaran masih menggunakan Sandbox Payment Simulator (belum terhubung ke gateway QRIS/perbankan nyata).",
        "Pengujian lapangan dilakukan dalam skala uji coba terarah pada 3 penguji representatif sebelum paket hosting pengujian berakhir; source code diarsipkan lengkap di GitHub.",
      ],
      learnings: [
        "Session recording & heatmap Microsoft Clarity langsung membongkar masalah nyata (dead clicks pada gambar kartu) yang sering luput saat desainer mengetes desainnya sendiri.",
        "Alur tanpa splash screen di mobile terbukti memangkas hambatan pengguna sebelum mereka berniat membeli.",
      ],
    },
  },

  "vinix7-academy": {
    slug: "vinix7-academy",
    indexNumber: "04",
    title: "VINIX7 Academy",
    subtitle:
      "Membangun Design System code-first dan antarmuka LMS 10 modul dengan progressive gating KKM 80 hingga lolos Lighthouse Performance 100/97.",
    contextBadge: "Proyek Akhir Studi Independen MSIB Mandiri · Kelompok 4 VINIX7",
    period: "November 2026",
    myRole: "Frontend Specialist (Code-First Design System, Slicing UI & Integrasi API)",
    teamContext:
      "Proyek akhir 4 spesialis: Frontend (saya), Backend (Kevin N.H.), Database & DevOps (Aurora P.R.P.), dan QA & Technical Writer (Natasya C.A.).",
    tools: [
      "React",
      "Vite",
      "Tailwind CSS",
      "React Context API",
      "Node.js",
      "Express.js",
      "Supabase",
      "Antigravity",
      "Vercel",
    ],
    heroImage: "/projects/vinix-academy/01-beranda.jpg",
    heroFit: "cover",
    prototypeUrl: "https://vinix-academy.vercel.app/",
    metrics: [
      {
        value: "10 Modul",
        label: "450 Bank Soal Otomatis",
        detail: "30 PG + 15 Essay studi kasus per modul; wajib lulus KKM 80 untuk membuka modul berikutnya.",
        barPercent: 100,
      },
      {
        value: "100 / 97",
        label: "Lighthouse Performance",
        detail: "Skor Google Lighthouse 100 di Desktop & 97 di Mobile dengan Core Web Vitals LCP & CLS zona hijau.",
        barPercent: 97,
      },
      {
        value: "6 / 6 Lulus",
        label: "Skenario Uji QA Internal",
        detail: "Seluruh test case TC-01 s.d. TC-06 lulus pada alur gating, cooldown 60 detik, & keamanan payload API.",
        barPercent: 100,
      },
    ],
    overview:
      "VINIX7 Interactive Mini-Course & Assessment Platform dibangun untuk mengatasi rendahnya ketuntasan belajar mandiri (median MOOC hanya 12,6% menurut Jordan, 2015). Saya menyusun design system langsung secara code-first dan mengimplementasikan seluruh antarmuka responsif di React, Vite, dan Tailwind CSS v4 dengan bantuan Antigravity.",
    problemTitle: "Celah Pembelajaran Satu Arah & Persona \"Si Penonton Tutorial\"",
    problemPoints: [
      {
        heading: "Materi Terpisah & Checklist Manual",
        description:
          "Sistem pembelajaran daring yang hanya menyajikan rekaman sesi, slide PPT, dan checklist manual membuat peserta bisa menandai modul selesai tanpa validasi pemahaman nyata.",
      },
      {
        heading: "Rasa Sudah Paham (Illusion of Competence)",
        description:
          "Persona 'Si Penonton Tutorial' (mahasiswa pemula UI/UX & Web Dev) kerap menonton tutorial di malam hari dengan koneksi bervariasi namun bingung urutan kurikulum dan jarang diuji.",
      },
      {
        heading: "Kebutuhan Evaluasi Terukur & Anti-Curang",
        description:
          "Diperlukan mekanisme progressive gating (KKM 80), rotasi paket soal (Set A/B/C), jeda cooldown 60 detik, dan penyimpanan kunci jawaban sepenuhnya di sisi server.",
      },
    ],
    designRationale: {
      title: "Pendekatan Code-First Design System: Langsung dari Token Tailwind v4 ke SPA",
      summary:
        "Berbeda dari SkillSwap dan EduTrack.id yang dimulai di Figma, proyek sprint 2 minggu ini dikerjakan langsung secara code-first di React + Tailwind CSS v4 (dibantu Antigravity) agar integrasi REST API dan pengiriman fitur ke tim Back-End berjalan paralel sejak hari pertama.",
      points: [
        "Menstandarkan token visual (warna semantik status terkunci/terbuka/lulus, tipografi, jarak, dan radius kartu) di Tailwind CSS v4 agar konsisten dari lebar mobile 360 px hingga desktop.",
        "Merancang komponen reusable khusus ujian: panel navigasi 15 nomor soal, indikator jawaban sementara, hitung mundur cooldown 60 detik, serta diagnosa topik lemah pasca-ujian.",
        "Menyediakan panel Evaluator Controls ('Buka Semua Gembok' & 'Reset Ulang Progres') yang terhubung ke database Supabase untuk memudahkan demo mentor dan penguji.",
      ],
    },
    processTitle: "Kolaborasi 4 Spesialis & Arsitektur LMS Full-Stack",
    processDescription:
      "Pengerjaan dimulai dari perumusan PRD dan kontrak REST API bersama tim, dilanjutkan pengembangan paralel antara Front-End SPA (React Context API), Back-End Express.js, dan database PostgreSQL Supabase (9 tabel + RLS).",
    roleArchitecture: [
      {
        role: "Frontend Specialist (Peran Saya)",
        focus: "Code-first design system, slicing responsif, state management, & integrasi API.",
        capabilities: [
          "Token visual & komponen reusable React + Tailwind CSS v4 (360 px – desktop)",
          "Manajemen AuthContext, ProgressContext, & UX state (Idle, Loading, Empty, Error)",
          "Ruang ujian interaktif, diagnosa topik lemah, halaman /history, & Evaluator Controls",
        ],
      },
      {
        role: "Backend & Database / DevOps (Tim)",
        focus: "Mesin penilaian berbobot, gating server-side, skema PostgreSQL, & CI/CD.",
        capabilities: [
          "Scoring Engine berbobot (60% PG + 40% Essay keyword matching) & rotasi Set A/B/C",
          "Skema 9 tabel PostgreSQL Supabase, RLS, serta seeding 10 modul & 450 bank soal",
          "Docker Compose & GitHub Actions (node --check dan npm run build otomatis)",
        ],
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Katalog 10 Modul dengan Progressive Gating",
        detail:
          "Peserta baru langsung mendapat akses Modul 1, sementara Modul 2–10 terkunci hingga nilai ujian modul sebelumnya mencapai KKM minimal 80.",
      },
      {
        step: "02",
        title: "Pembaca Materi Terstruktur",
        detail:
          "Setiap modul menyajikan Bagian 1, Bagian 2, dan Referensi Tambahan dengan pelacak progres baca yang tersinkron real-time ke server.",
      },
      {
        step: "03",
        title: "Ujian Akhir & Rotasi Paket Soal (10 PG + 5 Essay)",
        detail:
          "Sistem merotasi Set A, Set B, dan Set C pada 3 percobaan awal (dan mengacak soal pada percobaan ke-4+) dengan konfirmasi pengiriman bila ada nomor kosong.",
      },
      {
        step: "04",
        title: "Umpan Balik Skor, Topik Lemah & Cooldown 60 Detik",
        detail:
          "Jika lulus (>= 80), modul berikutnya terbuka otomatis; jika di bawah 80, muncul diagnosa topik lemah, pembahasan, riwayat di /history, dan cooldown 60 detik.",
      },
    ],
    qualityAudit: {
      title: "Validasi Kualitas Google Lighthouse & Uji Internal Tim (QA TC-01 – TC-06)",
      summary:
        "Seluruh 6 skenario QA fungsional (TC-01 s.d. TC-06) lolos pengujian internal tim termasuk keamanan payload GET /exam/start tanpa kebocoran kunci jawaban. Pada validasi Google Lighthouse Desktop & Mobile, performa mencapai 100/97, WCAG Accessibility 91, dan uji Agentic Browsing 2/2.",
      scores: [
        { metric: "Performance (Desktop)", before: "100", after: "100" },
        { metric: "Performance (Mobile)", before: "97", after: "97" },
        { metric: "Accessibility (WCAG)", before: "91", after: "91" },
        { metric: "QA Test Cases (TC-01–06)", before: "100", after: "100" },
      ],
    },
    gallery: [
      { src: "/projects/vinix-academy/01-beranda.jpg", label: "Beranda Dashboard" },
      { src: "/projects/vinix-academy/02-katalog-modul.jpg", label: "Katalog 10 Modul Progressive Gating" },
      { src: "/projects/vinix-academy/03-halaman-materi.jpg", label: "Halaman Materi & Slide Modul" },
      { src: "/projects/vinix-academy/04-ujian-modul.jpg", label: "Evaluasi Akhir Modul" },
      { src: "/projects/vinix-academy/05-umpan-balik-skor.jpg", label: "Umpan Balik Skor & Cooldown" },
      { src: "/projects/vinix-academy/06-analisis-pembahasan.jpg", label: "Analisis Topik Lemah & Pembahasan" },
      { src: "/projects/vinix-academy/07-tampilan-ponsel.jpg", label: "Tampilan Responsif Ponsel", fit: "contain" },
    ],
    honestScope: {
      whatDone: [
        "Menyusun design system langsung secara code-first dan melakukan slicing antarmuka responsif di React, Vite, serta Tailwind CSS v4 dengan bantuan Antigravity.",
        "Mengintegrasikan REST API autentikasi, progres belajar, riwayat ujian (/history), serta Evaluator Controls bersama tim Back-End, Database/DevOps, dan QA.",
      ],
      limitations: [
        "Perancangan antarmuka dikerjakan langsung secara code-first di kode (tanpa membuat file mockup Figma terlebih dahulu).",
        "Pengujian masih terbatas pada skenario QA internal tim (TC-01 s.d. TC-06) serta audit Google Lighthouse; belum dilakukan usability testing ke pengguna eksternal di luar tim maupun penerbitan sertifikat otomatis pasca-10 modul.",
      ],
      learnings: [
        "Menyepakati kontrak REST API & PRD sejak awal memungkinkan Frontend SPA (dengan mock JSON) dikembangkan paralel tanpa menunggu Back-End selesai.",
        "Validasi kunci jawaban, rubrik essay, dan status gating di sisi server jauh lebih penting dibanding mengandalkan state lokal browser.",
      ],
    },
  },
};
