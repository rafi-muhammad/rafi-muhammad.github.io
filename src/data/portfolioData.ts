export const PROFILE_PHOTO_URL = './images/profile.png';

export const PROFILE = {
  name: 'Rafi Muhammad',
  fullNameWithTitle: 'Rafi Muhammad, S.Kom',
  role: 'Fullstack Web Developer',
  shortRole: 'Fullstack Dev',
  educationShort: 'S1 Sistem Informasi • Telkom University',
  statusBadge: 'Fresh Graduate Sistem Informasi • Jakarta Barat',
  bio: 'Lulusan S1 Sistem Informasi dari Telkom University yang memiliki pengalaman dalam pengembangan website, mulai dari tampilan hingga backend. Pernah menggunakan React, TypeScript, dan Tailwind CSS untuk frontend, serta Laravel, Django, dan FastAPI untuk backend. Memiliki pengalaman menggunakan REST API, GraphQL, dan mengelola database.',
  whatsappNumber: '0819-1169-1793',
  whatsappUrl: 'https://wa.me/6281911691793',
  linkedinUrl: 'https://www.linkedin.com/in/rafimuhmd',
  email: 'rafimuhammad.work@gmail.com',
  githubUrl: 'https://github.com/rafi-muhammad',
};

export type WorkHighlightIcon =
  | 'users'
  | 'code'
  | 'clipboard'
  | 'diagram'
  | 'chart'
  | 'server'
  | 'database';

export interface WorkHighlightChip {
  label: string;
  icon: WorkHighlightIcon;
}

export interface ExperienceWorkItem {
  id: string;
  period: string;
  isCurrent?: boolean;
  employmentType: string;
  title: string;
  organizationName: string;
  description: string;
  highlights: WorkHighlightChip[];
  docLabel: string;
  image: string;
  imageFallback?: string;
  imageAlt: string;
  lightboxTitle: string;
  lightboxSub: string;
}

export const WORK_EXPERIENCES: ExperienceWorkItem[] = [
  {
    id: 'asisten-praktikum',
    period: 'Sep 2023 - Juni 2025',
    isCurrent: true,
    employmentType: 'Part-time • Bandung',
    title: 'Asisten Praktikum',
    organizationName: 'Telkom University',
    description:
      'Mendampingi praktikum Pengembangan Aplikasi Berbasis Web, Algoritma & Pemrograman, serta Pengolahan Basis Data melalui studi kasus langsung.',
    highlights: [
      { label: '200+ Mahasiswa', icon: 'users' },
      { label: '3 Mata Kuliah', icon: 'code' },
      { label: 'Code Review & Mentoring', icon: 'clipboard' },
    ],
    docLabel: 'Dokumentasi Kelas',
    image: './assets/exp_asisten_praktikum.png',
    imageFallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrDHbHLz1SBeRRkZz19k7zGsokcgQDzXYKkrkQAKpuQVbPSCsogALGmGSboJ1MnJbiErcFv0YFOQGQhyOg51A1olRdnrDy4rjHkrtlLXBPpio3ec1qStaOANWVOIdlUp-jEp8g3Ss70-1HAVdV_0vsRnTQGbZ85_0n4ZQPWt60qCtrvERTuAMORDwYRlB83YtVRhMU16s6piMGg-PPGiQKJqsMo4TOhjlu4jSisvUtdhPGRL4Lh4LRv64w',
    imageAlt: 'Dokumentasi Asisten Praktikum Telkom University',
    lightboxTitle: 'Asisten Praktikum',
    lightboxSub: 'Telkom University • Sep 2023 - Juni 2025',
  },
  {
    id: 'system-analyst',
    period: 'Jan 2024 - Agu 2024',
    employmentType: 'Internship • Bandung',
    title: 'System Analyst',
    organizationName: 'CoE Smart City Telkom University',
    description:
      'Merancang kebutuhan sistem, pemetaan proses bisnis, serta alur reservasi wisata untuk pengembangan website Keraton Kasepuhan Cirebon.',
    highlights: [
      { label: 'SRS & UML', icon: 'diagram' },
      { label: 'Business Process', icon: 'clipboard' },
      { label: 'Usability Testing', icon: 'chart' },
    ],
    docLabel: 'Dokumentasi Riset',
    image: './assets/exp_system_analyst.png',
    imageFallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrApaQw5-pQi4aCbjwY3lkQC6_3KiS7GE-8kpHCw7ylMFagj2b_IE18qE0pj_puoYLsgmnvlR0ovjqqwfERDmz2b5mKQO0XckQZcuMf07wMUZfyW3JFxqoMGUhixvD6jNGW1uuYq5iEbbVldiiWRmr__v5nEJaCQSophoFs2dFurRhPMCcRtqGi4ITBzwSxfbx2WFouylN2yRqCfOzr-lSgTsZQsdXvu0oxzivswWrcaT5yUa3QrnwEI-kg',
    imageAlt: 'Dokumentasi System Analyst CoE Smart City',
    lightboxTitle: 'System Analyst',
    lightboxSub: 'CoE Smart City Telkom University • Jan 2024 - Agu 2024',
  },
  {
    id: 'backend-dev',
    period: 'Sep 2023 - Des 2023',
    employmentType: 'Internship',
    title: 'Back End Developer',
    organizationName: 'Sagara Technology',
    description:
      'Mengembangkan website kursus sertifikasi IT serta REST API yang skalabel menggunakan Django dan Python untuk fitur autentikasi dan alur transaksi.',
    highlights: [
      { label: 'Django & Python', icon: 'code' },
      { label: 'REST API', icon: 'server' },
      { label: 'Optimasi Query DB', icon: 'database' },
    ],
    docLabel: 'Dokumentasi Proyek',
    image: './assets/exp_backend_dev.png',
    imageFallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrD77-HqBij01ULPIfgd7UyFZU2jhVcgb8jOMN8cuDcnBT0-jeJt7liHkQAJwOlhm7F2TJKc9b4-e-rdRLDxmONBT6w1c66Lk2Zbokgu_5G5UaZ7PybNliutEzfEbHP2dno4e8DtFWupeiMMGqvBlnle54UX-QaMJTVr9Ef4nqGzRmynK6_08EUNhScYm1ZhyCNyUW3Eu313whvFIICWNwfQTPeXiGK2_9DdGdxnHehbRy8_0wEmpJriEu0',
    imageAlt: 'Dokumentasi Back End Developer Sagara Technology',
    lightboxTitle: 'Back End Developer',
    lightboxSub: 'Sagara Technology • Sep 2023 - Des 2023',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  period: string;
  issuer: string;
  issuerShort: string;
  credentialId: string;
  description: string;
  logoType: 'bnsp' | 'dts' | 'google';
  logoUrl?: string;
  logoFallbackUrl?: string;
  logoTitle: string;
  certImage?: string;
  certImageFallback?: string;
  certImageAlt?: string;
  footerOrg?: string;
  footerCategory?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'bnsp-cwdev',
    title: 'Certified Web Developer (CWDev) - BNSP',
    period: 'Nov 2025 - Nov 2028',
    issuer: 'Badan Nasional Sertifikasi Profesi (LSP Informatika) • ID: 620192513600366622025',
    issuerShort: 'BNSP • LSP Informatika',
    credentialId: '620192513600366622025',
    description:
      'Kompetensi desain UX, pemrograman terstruktur & OOP, SQL & basis data, debugging, code review, static testing, hingga pemeliharaan perangkat lunak.',
    logoType: 'bnsp',
    logoUrl: './assets/logo_bnsp.png',
    logoFallbackUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA_-3PcL5NbRSLjCcGZ2Ql8agKTl5Jv6b_OauwfctxTIWqGNJRKVeCvd3snEJul5e8MCUJIPo2gPGWgtgZEROqNkP6X2ygTjEqgd--ALXb7n4zA8bxabkR7OLqAvhZSO44_LzEoLUGpMqau37W2cE0XIUVvwBbqEHrd8GUP2ZOZkm5Iy1xFeQgIGm2RE_MKC7bzarO8_-oBxPip0mb3LXr4-_OPXGjJLiCWZiow4SieDPEy',
    logoTitle: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    certImage: './assets/cert_bnsp_cwdev.png',
    certImageFallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrB7YPi-FeTmxas44LzjD1TVO8EjK1jItIVImTXhqNCmbHHr-oWl2HfngDt8DAJ5ATPoss1oRdmg4vUvokKmAfyq5r36BFuLW7NrwgEvsxp-MX59VuKB613n74zGwT4pXuYVIcqEFbmHCNPVbwSLEw0XV99ie799VIGN1cnJD_Nrz8uK03G4i0Se2lZPRt8ejc4sbf_sDI1HsOchlb2wHKwn4CTtjHp6atDDBvH_GvIbTNy2RbAFK6MB',
    certImageAlt: 'Sertifikat BNSP Certified Web Developer (CWDev)',
  },
  {
    id: 'google-it-support',
    title: 'IT Support Google',
    period: 'Des 2022',
    issuer: 'Coursera • Google Career Certificates • ID: H5M8HWGZXMN8',
    issuerShort: 'Coursera • Google',
    credentialId: 'H5M8HWGZXMN8',
    description:
      'Mencakup Network Protocols, Encryption Algorithms and Techniques, troubleshooting sistem, serta administrasi infrastruktur TI.',
    logoType: 'google',
    logoTitle: 'Google Career Certificates',
    certImage: './assets/cert_it_support_google.png',
    certImageFallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrBoS2EEXPu2k-M-Eqnlp0cME8h-bNyWudOAz9F1R_dmy9hOCxwQMGf4qJ-XMF6e9VvwkbdHI96UJyFHVoyac9ekloYld5_PVc6VKbA89EQelWKZgiUp2NYcef2ykAeUp14Xh9BQC-_BHZ9l56iXrIlR9rQBYwTECxjXaqUf4zm6FdybtdDYOkvOM-hZwl9E_cCGl5Ac2AvydJVISdAUfouFM7pxGHn0v5guXTxA28fI4Zt2on2kNSj5CXf1UvWn5_s',
    certImageAlt: 'Sertifikat IT Support Google Coursera',
  },
  {
    id: 'dts-intermediate',
    title: 'Intermediate Data Science',
    period: 'Agu 2025',
    issuer: 'Digital Talent Scholarship (DTS) • ID: 19510809840-1209',
    issuerShort: 'Digital Talent Scholarship (DTS)',
    credentialId: '19510809840-1209',
    description:
      'Sertifikasi kompetensi lanjutan dalam pengolahan data dan pemodelan analitik untuk mendukung integrasi fitur berbasis data dan API cerdas.',
    logoType: 'dts',
    logoUrl: './assets/logo_dts.png',
    logoFallbackUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBS7bj8phPsl02yS80Qb7wjdOOBwmfg2oC3Myikwm5vtEyBB06fHpcV-ZR0LIqPSq5vjKFxc9YqA-fxZL_sBu8d3Z9lGmFSYravmsCZbCBzxwy-FdGCuQQ6emxQ9SZFuOrjjG6wovHPKHnIh2-I0Jrchk6PayOwAnyTUaO3WJhG8TMj-C0Iuab_TOSNJIgEQesiDHS3FkTP2Vlz5IjhqXjVeY5aeQj1pSDk24ERND66sOw',
    logoTitle: 'Digital Talent Scholarship (DTS) - Kominfo',
    footerOrg: 'Kominfo',
    footerCategory: 'Data Science',
  },
  {
    id: 'dts-fundamental',
    title: 'Fundamental Data Science',
    period: 'Jul 2025',
    issuer: 'Digital Talent Scholarship (DTS) • ID: 19510439840-5041',
    issuerShort: 'Digital Talent Scholarship (DTS)',
    credentialId: '19510439840-5041',
    description:
      'Sertifikasi dasar pengolahan data, eksplorasi dataset, dan pemahaman alur kerja analitik data.',
    logoType: 'dts',
    logoUrl: './assets/logo_dts.png',
    logoFallbackUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBS7bj8phPsl02yS80Qb7wjdOOBwmfg2oC3Myikwm5vtEyBB06fHpcV-ZR0LIqPSq5vjKFxc9YqA-fxZL_sBu8d3Z9lGmFSYravmsCZbCBzxwy-FdGCuQQ6emxQ9SZFuOrjjG6wovHPKHnIh2-I0Jrchk6PayOwAnyTUaO3WJhG8TMj-C0Iuab_TOSNJIgEQesiDHS3FkTP2Vlz5IjhqXjVeY5aeQj1pSDk24ERND66sOw',
    logoTitle: 'Digital Talent Scholarship (DTS) - Kominfo',
    footerOrg: 'Kominfo',
    footerCategory: 'Data Analytics',
  },
];

export interface TrainingItem {
  id: string;
  title: string;
  date: string;
  isRecent?: boolean;
  credentialId: string;
  tag: string;
}

export const DICODING_LOGO_URL = './assets/logo_dicoding.png';
export const DICODING_LOGO_FALLBACK_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCzfm4QdXb6taLlVNJq-iZK5IZeZjZJyJaSuDiX7ChpBq3EY9TZV0suRUA6dX3-mgmPCnN7RP_DztuJeTAS8kSFDKxZw3rqAzqXsmMGooWcTrZm8HpeH6bsd-YCEIKgSZlsevo4KnRFOfaW7Oxr9zdjyk0uCmo_1k6rLPnqfzUk3na6PElSOBMmPsf34ft15NGuNt_w_qdOD4Dm203I2C_9bAQ0boQibvBWRblFzTvGGyCZgsNKkCMiow';

export const TRAININGS: TrainingItem[] = [
  {
    id: 'ml-pemula',
    title: 'Belajar Machine Learning untuk Pemula',
    date: 'Sep 2026',
    isRecent: true,
    credentialId: 'GRX509RV2Z0M',
    tag: 'Machine Learning',
  },
  {
    id: 'ms-fabric',
    title: 'Belajar Penerapan Data Science dengan Microsoft Fabric',
    date: 'Agu 2026',
    isRecent: true,
    credentialId: '4EXGJYYREXRL',
    tag: 'Microsoft Fabric',
  },
  {
    id: 'gen-ai-azure',
    title: 'Membangun Aplikasi Gen AI dengan Microsoft Azure',
    date: 'Agu 2026',
    isRecent: true,
    credentialId: 'EYX4OR72JXDL',
    tag: 'Microsoft Azure',
  },
  {
    id: 'dasar-ai',
    title: 'Belajar Dasar AI',
    date: 'Jan 2026',
    isRecent: true,
    credentialId: 'GRX50GN8RZ0M',
    tag: 'Artificial Intelligence (AI)',
  },
  {
    id: 'dasar-sql',
    title: 'Belajar Dasar Structured Query Language (SQL)',
    date: 'Jan 2026',
    isRecent: true,
    credentialId: 'QLZ9N8D59Z5D',
    tag: 'SQL',
  },
  {
    id: 'python',
    title: 'Memulai Pemrograman dengan Python',
    date: 'Jan 2026',
    isRecent: true,
    credentialId: 'NVP7WGYD4ZR0',
    tag: 'Python',
  },
  {
    id: 'dasar-ds',
    title: 'Belajar Dasar Data Science',
    date: 'Jan 2026',
    isRecent: true,
    credentialId: '1RXYD4N93XVM',
    tag: 'Data Science',
  },
  {
    id: 'dasar-web',
    title: 'Belajar Dasar Pemrograman Web',
    date: 'Jul 2025',
    isRecent: false,
    credentialId: '98XWO67M9ZM3',
    tag: 'Web Development',
  },
];

export interface EducationOrgItem {
  id: string;
  title: string;
  period: string;
  subtitle: string;
  isHighlight?: boolean;
  description: string;
}

export const EDUCATION_AND_ORG: EducationOrgItem[] = [
  {
    id: 's1-si',
    title: 'S1 Sistem Informasi - Telkom University',
    period: 'Sep 2024 - Agu 2026',
    subtitle: 'IPK 3.49 / 4.00 • Bandung',
    isHighlight: true,
    description:
      'Fokus pada rekayasa perangkat lunak, arsitektur sistem informasi perusahaan, pengembangan aplikasi web fullstack, serta integrasi AI & Computer Vision.',
  },
  {
    id: 'd3-si',
    title: 'D3 Sistem Informasi - Telkom University',
    period: 'Sep 2021 - Jul 2024',
    subtitle: 'IPK 3.82 / 4.00 • Bandung',
    isHighlight: true,
    description:
      'Lulusan dengan predikat sangat memuaskan, mendalami pemrograman web terapan, basis data relasional, analisis sistem, dan praktik pengembangan aplikasi industri.',
  },
  {
    id: 'hdsi',
    title: 'Anggota Divisi Keilmuan',
    period: '2022',
    subtitle: 'Himpunan D3 Sistem Informasi (HDSI) • Telkom University',
    isHighlight: false,
    description:
      'Berperan aktif dalam divisi keilmuan untuk mendukung program akademik, sesi berbagi pengetahuan pengembangan sistem informasi, dan kolaborasi antar mahasiswa.',
  },
];

export type ProjectCategory = 'all' | 'fullstack' | 'ai' | 'data';

export interface ProjectGalleryImage {
  src: string;
  fallbackSrc?: string;
  alt?: string;
}

export interface ProjectItem {
  id: 'laporpak' | 'starbucks' | 'wealthdash' | 'resep-ibu';
  categories: Exclude<ProjectCategory, 'all'>[];
  eyebrow: string;
  title: string;
  subtitle: string;
  cardSubtitle: string;
  period: string;
  showPeriodInBanner?: boolean;
  cardGradient: string;
  hoverBorder: string;
  cardDescription: string;
  cardTags: string[];
  image: string;
  imageFallback?: string;
  images?: ProjectGalleryImage[];
  role: string;
  access: string;
  descParagraphs: string[];
  challenge: string;
  solution: string;
  features: string[];
  tags: string[];
  ctaText: string;
  ctaUrl: string;
  iconKey: 'road' | 'coffee' | 'wallet' | 'utensils';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'laporpak',
    categories: ['fullstack', 'ai'],
    eyebrow: 'PWA & Computer Vision',
    title: 'LaporPak!',
    subtitle: 'Crowdsensing & Road Damage Detection Platform',
    cardSubtitle: 'Crowdsensing & Road Damage Detection',
    period: 'Sep 2025 – Mei 2026',
    cardGradient: 'from-blue-600 to-indigo-800',
    hoverBorder: 'hover:border-blue-400/60 dark:hover:border-blue-500/60',
    cardDescription:
      'Progressive Web App (PWA) berbasis Laravel dan crowdsensing untuk mendeteksi serta memetakan kerusakan jalan (retak, tambalan, lubang) secara otomatis menggunakan model YOLOv8m (6.559 citra) dan REST API FastAPI di Hugging Face Spaces.',
    cardTags: ['Laravel', 'YOLOv8m', 'FastAPI', 'PWA'],
    image: './images/proj_laporpak_1.png',
    images: [
      {
        src: './images/proj_laporpak_1.png',
        alt: 'LaporPak! — Halaman Utama Platform Pelaporan Infrastruktur Kota (Desktop & Mobile)',
      },
      {
        src: './images/proj_laporpak_2.png',
        alt: 'LaporPak! — Dashboard Admin, Manajemen Pengguna, Daftar Akun, Detail Laporan & Form Pengaduan',
      },
    ],
    role: 'Fullstack & AI Integration',
    access: 'Web App (PWA) • Online',
    descParagraphs: [
      'LaporPak! adalah platform Progressive Web App (PWA) berbasis Laravel dan crowdsensing partisipatif yang dirancang untuk membantu masyarakat melaporkan serta memetakan kondisi kerusakan infrastruktur jalan secara cepat dan terstruktur.',
      'Pada sisi kecerdasan buatan, sistem ini mengintegrasikan model deteksi objek YOLOv8m yang dilatih menggunakan 6.559 citra jalan untuk mengenali berbagai kategori kerusakan seperti retak memanjang, retak buaya, tambalan, dan lubang jalan secara otomatis dari foto yang diunggah pengguna.',
      'Proses inferensi dijalankan melalui layanan microservice REST API berbasis FastAPI yang di-deploy di Hugging Face Spaces, sehingga aplikasi web utama tetap ringan, responsif, dan mampu menyimpan hasil deteksi beserta koordinat GPS langsung ke dalam basis data untuk dipantau melalui dashboard admin.',
    ],
    challenge:
      'Pelaporan kerusakan jalan secara konvensional kerap memakan waktu lama, tidak memiliki titik koordinat lokasi yang akurat, serta menyulitkan petugas lapangan dalam memilah tingkat urgensi kerusakan dari laporan foto mentah.',
    solution:
      'Membangun aplikasi web PWA dengan Laravel yang terhubung langsung ke REST API FastAPI + YOLOv8m untuk klasifikasi otomatis, disertai penandaan titik lokasi pada peta interaktif dan pelacakan status penanganan laporan.',
    features: [
      'Akses lintas perangkat berbasis Progressive Web App (PWA) tanpa instalasi wajib',
      'Deteksi otomatis retak, tambalan, dan lubang jalan dengan model YOLOv8m',
      'Microservice REST API FastAPI di Hugging Face Spaces untuk inferensi real-time',
      'Pemetaan titik koordinat lokasi kerusakan secara presisi pada peta interaktif',
      'Dashboard verifikasi dan pemantauan progres perbaikan untuk admin',
    ],
    tags: ['Laravel', 'YOLOv8m', 'FastAPI', 'PWA', 'Hugging Face Spaces', 'MySQL'],
    ctaText: 'Kunjungi Website',
    ctaUrl: 'https://laporpak.id/',
    iconKey: 'road',
  },
  {
    id: 'starbucks',
    categories: ['data'],
    eyebrow: 'BI & Data Analytics',
    title: 'Starbucks Beverage Insights',
    subtitle: 'Dashboard Analisis Nutrisi & Produk Global',
    cardSubtitle: 'Dashboard Analisis Nutrisi & Produk',
    period: '2025',
    cardGradient: 'from-emerald-600 to-teal-800',
    hoverBorder: 'hover:border-emerald-400/60 dark:hover:border-emerald-500/60',
    cardDescription:
      'Dashboard interaktif untuk menganalisis karakteristik dan kandungan nutrisi minuman Starbucks (kalori, gula, kafein, distribusi kategori) lengkap dengan filter rentang protein, jenis susu, dan visualisasi kehadiran global.',
    cardTags: ['Power BI', 'Microsoft Excel', 'Data Viz'],
    image: './images/proj_starbucks.png',
    role: 'BI & Dashboard Developer',
    access: 'Power BI • Interactive Report',
    descParagraphs: [
      'Starbucks Beverage Insights adalah proyek eksplorasi dan visualisasi data interaktif yang dirancang untuk membedah profil nutrisi ratusan varian minuman Starbucks, mulai dari minuman berbasis espresso, teh, hingga Frappuccino.',
      'Dataset mentah terlebih dahulu dibersihkan, dinormalisasi, dan dikategorikan menggunakan Microsoft Excel agar setiap satuan saji, jenis susu, serta kandungan kalori, gula, protein, dan kafein dapat dibandingkan secara konsisten.',
      'Hasil pengolahan tersebut kemudian disajikan dalam dashboard Power BI dengan tata letak analitik yang intuitif, memungkinkan pengguna mengeksplorasi korelasi antar nutrisi serta melihat distribusi gerai dan kategori produk secara visual.',
    ],
    challenge:
      'Data nutrisi minuman memiliki banyak dimensi yang saling berkaitan (ukuran porsi, pilihan susu, kadar gula, kafein, dan protein) sehingga sulit dianalisis dan dibandingkan secara cepat jika hanya dilihat dalam tabel statis.',
    solution:
      'Merancang dashboard Power BI dengan slicer dinamis untuk rentang protein, jenis susu, dan kategori minuman, dilengkapi kartu KPI ringkas serta grafik distribusi nutrisi yang responsif terhadap filter.',
    features: [
      'Filter interaktif berdasarkan rentang protein, jenis susu, dan kategori minuman',
      'Komparasi metrik kalori, gula, dan kafein antar varian produk secara instan',
      'Visualisasi distribusi kategori produk dan kehadiran gerai secara global',
      'Pipeline pembersihan dan standardisasi dataset menggunakan Microsoft Excel',
    ],
    tags: ['Power BI', 'Microsoft Excel', 'Data Visualization', 'Data Cleaning'],
    ctaText: 'Lihat Repositori',
    ctaUrl: 'https://github.com/rafi-muhammad',
    iconKey: 'coffee',
  },
  {
    id: 'wealthdash',
    categories: ['fullstack'],
    eyebrow: 'Fullstack Monorepo',
    title: 'WealthDash',
    subtitle: 'Privacy-First Personal Finance Management App',
    cardSubtitle: 'Personal Finance Management App',
    period: '2025',
    cardGradient: 'from-slate-800 to-blue-900',
    hoverBorder: 'hover:border-blue-400/60 dark:hover:border-blue-500/60',
    cardDescription:
      'Aplikasi keuangan pribadi berbasis privacy-first & offline-first dengan penyimpanan SQLite lokal. Mendukung multi-wallet, pelacakan net worth & saham (P&L), budgeting, ekspor spreadsheet, serta pengujian Vitest & Playwright.',
    cardTags: ['React 19 & TS', 'Node / Express', 'SQLite'],
    image: './images/proj_wealthdash.png',
    role: 'Fullstack Web Developer',
    access: 'Web App • Offline-First SQLite',
    descParagraphs: [
      'WealthDash adalah aplikasi web manajemen keuangan pribadi berbasis monorepo yang dibangun dengan pendekatan privacy-first dan offline-first. Seluruh data keuangan pengguna disimpan secara aman di database SQLite lokal tanpa ketergantungan pada layanan cloud pihak ketiga.',
      'Antarmuka frontend dikembangkan menggunakan React 19 dan TypeScript untuk menghadirkan pengalaman pencatatan transaksi yang cepat, pengelolaan multi-wallet (tunai, rekening bank, e-wallet), serta visualisasi grafik pertumbuhan net worth dan portofolio saham lengkap dengan perhitungan Profit & Loss (P&L).',
      'Di sisi backend, layanan API dibangun dengan Node.js dan Express untuk menangani persistensi data, kalkulasi anggaran bulanan, fitur ekspor spreadsheet, serta dilengkapi cakupan pengujian otomatis menggunakan Vitest dan Playwright.',
    ],
    challenge:
      'Banyak aplikasi pencatatan keuangan mewajibkan sinkronisasi cloud dan belum menyatukan pelacakan kas harian, multi-dompet, anggaran bulanan, serta portofolio saham dalam satu sistem yang privat dan cepat.',
    solution:
      'Mengimplementasikan arsitektur monorepo fullstack React 19 + TypeScript dan Node.js/Express dengan penyimpanan SQLite lokal, lengkap dengan ekspor spreadsheet dan automated testing Vitest & Playwright.',
    features: [
      'Arsitektur privacy-first & offline-first dengan penyimpanan SQLite lokal',
      'Pengelolaan multi-wallet dan pelacakan arus kas pemasukan maupun pengeluaran',
      'Pelacakan net worth dan kalkulasi profit/loss (P&L) portofolio saham',
      'Perencanaan anggaran (budgeting) dan ekspor laporan ke format spreadsheet',
      'Pengujian unit dan end-to-end otomatis menggunakan Vitest & Playwright',
    ],
    tags: ['React 19', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'Vitest', 'Playwright'],
    ctaText: 'Lihat Repositori',
    ctaUrl: 'https://github.com/rafi-muhammad/Wealthdash',
    iconKey: 'wallet',
  },
  {
    id: 'resep-ibu',
    categories: ['fullstack'],
    eyebrow: 'Fullstack Web App',
    title: 'Resep Ibu',
    subtitle: 'Website Resep Masakan Rumahan Indonesia',
    cardSubtitle: 'Website Resep Masakan Rumahan Indonesia',
    period: '2025',
    cardGradient: 'from-amber-500 to-orange-600',
    hoverBorder: 'hover:border-amber-400/60 dark:hover:border-amber-500/60',
    cardDescription:
      'Platform inspirasi masakan rumahan Indonesia berbasis fullstack dengan fitur pencarian & filter kategori, detail bahan dan langkah memasak, simpan resep favorit, berbagi resep, autentikasi pengguna, serta dashboard admin menggunakan React 19, Laravel, dan MySQL.',
    cardTags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Laravel', 'MySQL'],
    image: './images/proj_resep_ibu_1.png',
    images: [
      {
        src: './images/proj_resep_ibu_1.png',
        alt: 'Resep Ibu — Halaman Utama, Eksplorasi Resep & Kisah Dapur',
      },
      {
        src: './images/proj_resep_ibu_2.png',
        alt: 'Resep Ibu — Panel Admin (Dasbor Utama, Pesan Masuk & Kelola Pengguna)',
      },
    ],
    role: 'Fullstack Web Developer',
    access: 'Web App • React & Laravel',
    descParagraphs: [
      'Resep Ibu adalah website resep masakan rumahan Indonesia berbasis fullstack yang membantu pengunjung menemukan inspirasi memasak sehari-hari dengan antarmuka yang bersih, hangat, dan mudah dinavigasi di berbagai ukuran layar.',
      'Pengguna dapat mencari dan menyaring resep berdasarkan kategori masakan, melihat daftar bahan beserta takaran serta langkah memasak secara terstruktur, menyimpan resep ke daftar favorit, hingga berbagi resep. Aplikasi ini juga dilengkapi sistem akun pengguna dan dashboard admin untuk pengelolaan konten resep.',
      'Dibangun dengan arsitektur fullstack menggunakan React 19, TypeScript, Vite, dan Tailwind CSS pada sisi frontend serta REST API Laravel dan database MySQL pada sisi backend untuk pengelolaan data resep, autentikasi pengguna, dan manajemen konten yang terintegrasi.',
    ],
    challenge:
      'Menyajikan katalog resep masakan rumahan dengan struktur bahan, tahapan memasak, fitur favorit, autentikasi pengguna, serta dashboard admin dalam arsitektur fullstack yang cepat, responsif, dan ramah aksesibilitas.',
    solution:
      'Membangun frontend modular berbasis React 19, TypeScript, Vite, dan Tailwind CSS yang terintegrasi penuh dengan REST API Laravel dan database MySQL untuk penyimpanan serta pengelolaan data resep secara real-time.',
    features: [
      'Pencarian resep cepat dan penyaringan berdasarkan kategori masakan',
      'Halaman detail resep lengkap dengan daftar bahan dan langkah memasak',
      'Fitur simpan resep favorit dan berbagi resep dengan pengguna lain',
      'Desain responsif dengan perhatian pada aksesibilitas antarmuka',
      'Sistem autentikasi akun pengguna dan dashboard admin untuk pengelolaan konten resep',
    ],
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Laravel', 'MySQL'],
    ctaText: 'Lihat Repositori',
    ctaUrl: 'https://github.com/rafi-muhammad/resep-ibu',
    iconKey: 'utensils',
  },
];
