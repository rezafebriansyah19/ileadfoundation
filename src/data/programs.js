import prog1Img from '@/assets/8.jpeg';
import prog2Img from '@/assets/5.jpeg';
import prog3Img from '@/assets/4.jpeg';
import prog4Img from '@/assets/3.jpeg';

export const PROGRAMS_DATA = [
  {
    id: 'prog-1',
    slug: 'youth-leadership-fellowship',
    categoryId: 'leadership',
    category: {
      id: 'Pengembangan Kepemimpinan',
      en: 'Leadership Development',
    },
    status: 'active',
    statusLabel: {
      id: 'Program Aktif',
      en: 'Active Program',
    },
    image: prog1Img,
    duration: {
      id: '6 Bulan — Hibrida',
      en: '6 Months — Hybrid',
    },
    location: {
      id: 'Jakarta & Daring',
      en: 'Jakarta & Online',
    },
    title: {
      id: 'I Lead Youth Leadership Fellowship',
      en: 'I Lead Youth Leadership Fellowship',
    },
    summary: {
      id: 'Program pembinaan intensif bagi calon pemimpin muda untuk mengasah integritas, tata kelola organisasi, dan visi kolaborasi global.',
      en: 'An intensive mentorship program for emerging leaders to strengthen integrity, organizational governance, and global collaboration.',
    },
    description: {
      id: 'Program unggulan ini menghadirkan kurikulum pembinaan kepemimpinan berjenjang yang memadukan etika kepemimpinan universal, manajemen organisasi modern, serta proyek dampak sosial di komunitas masing-masing.',
      en: 'This flagship program delivers a structured leadership curriculum combining universal ethical principles, modern organizational management, and community impact projects.',
    },
    objectives: {
      id: [
        'Membekali pemimpin muda dengan kerangka kepemimpinan strategis.',
        'Meningkatkan kapasitas tata kelola dan transparansi organisasi.',
        'Mendorong lahirnya proyek kolaborasi sosial lintas daerah.',
      ],
      en: [
        'Equip emerging leaders with strategic leadership frameworks.',
        'Strengthen organizational governance and accountability.',
        'Foster cross-regional social collaboration projects.',
      ],
    },
  },
  {
    id: 'prog-2',
    slug: 'community-digital-transformation-lab',
    categoryId: 'technology',
    category: {
      id: 'Teknologi & Inovasi',
      en: 'Technology & Innovation',
    },
    status: 'upcoming',
    statusLabel: {
      id: 'Batch Baru',
      en: 'New Cohort',
    },
    image: prog2Img,
    duration: {
      id: '12 Minggu — Lokakarya',
      en: '12 Weeks — Workshop',
    },
    location: {
      id: 'Nasional (Daring)',
      en: 'National (Online)',
    },
    title: {
      id: 'Laboratorium Transformasi Digital Organisasi',
      en: 'Organizational Digital Transformation Lab',
    },
    summary: {
      id: 'Pendampingan adopsi sistem informasi, transparansi data, dan literasi digital bagi lembaga pendidikan, NGO, dan komunitas.',
      en: 'Guidance on adopting information systems, data transparency, and digital literacy for educational institutions, NGOs, and communities.',
    },
    description: {
      id: 'Inisiatif teknologi strategis untuk membantu organisasi sosial dan publik membangun infrastruktur digital yang efisien, aman, dan inklusif.',
      en: 'A strategic technology initiative helping social and public organizations build efficient, secure, and inclusive digital infrastructure.',
    },
    objectives: {
      id: [
        'Asesmen kesiapan digital bagi organisasi mitra.',
        'Pelatihan pengelolaan data dan komunikasi publik digital.',
        'Penerapan perangkat kolaborasi berbasis cloud.',
      ],
      en: [
        'Digital readiness assessment for partner organizations.',
        'Training on data stewardship and digital public communications.',
        'Deployment of cloud-based collaboration workflows.',
      ],
    },
  },
  {
    id: 'prog-3',
    slug: 'social-entrepreneurship-empowerment',
    categoryId: 'economic',
    category: {
      id: 'Pemberdayaan Ekonomi',
      en: 'Economic Empowerment',
    },
    status: 'active',
    statusLabel: {
      id: 'Program Aktif',
      en: 'Active Program',
    },
    image: prog3Img,
    duration: {
      id: '4 Bulan — Inkubasi',
      en: '4 Months — Incubation',
    },
    location: {
      id: 'Bandung & Sekitarnya',
      en: 'Bandung & Surrounding Areas',
    },
    title: {
      id: 'Inkubator Wirausaha Sosial & Kemandirian Komunitas',
      en: 'Social Entrepreneurship & Community Resilience Incubator',
    },
    summary: {
      id: 'Penguatan kapasitas pelaku usaha mikro berbasis komunitas agar berkelanjutan secara ekonomi dan berdampak sosial.',
      en: 'Strengthening community-based micro-entrepreneurs to achieve economic sustainability and measurable social impact.',
    },
    description: {
      id: 'Program inkubasi usaha sosial terpadu mulai dari validasi model bisnis, tata kelola keuangan yang akuntabel, hingga akses jejaring kemitraan pasar.',
      en: 'An integrated social enterprise incubation track covering business model validation, accountable financial governance, and market partnership access.',
    },
    objectives: {
      id: [
        'Pendampingan pelaku UMKM binaan komunitas.',
        'Pelatihan pencatatan keuangan yang transparan.',
        'Fasilitasi temu mitra dan akses pasar.',
      ],
      en: [
        'Mentorship for community-supported MSMEs.',
        'Training in transparent financial recordkeeping.',
        'Partner matchmaking and market access facilitation.',
      ],
    },
  },
  {
    id: 'prog-4',
    slug: 'humanitarian-volunteer-corps',
    categoryId: 'social',
    category: {
      id: 'Sosial & Kemanusiaan',
      en: 'Social & Humanitarian',
    },
    status: 'open',
    statusLabel: {
      id: 'Pendaftaran Terbuka',
      en: 'Open Registration',
    },
    image: prog4Img,
    duration: {
      id: 'Berkelanjutan',
      en: 'Ongoing',
    },
    location: {
      id: 'Indonesia',
      en: 'Indonesia',
    },
    title: {
      id: 'Korps Relawan Kemanusiaan & Aksi Sosial',
      en: 'Humanitarian & Social Action Volunteer Corps',
    },
    summary: {
      id: 'Mobilisasi relawan terlatih lintas latar belakang untuk aksi kemanusiaan, pendidikan masyarakat, dan tanggap darurat sosial.',
      en: 'Mobilizing trained volunteers across diverse backgrounds for humanitarian relief, community education, and social emergency response.',
    },
    description: {
      id: 'Menghubungkan relawan lintas disiplin dalam kegiatan pengabdian masyarakat yang terstruktur, aman, dan berorientasi dampak jangka panjang.',
      en: 'Connecting multidisciplinary volunteers in structured, safe, and long-term impact-oriented community service initiatives.',
    },
    objectives: {
      id: [
        'Pelatihan standar kesiapsiagaan relawan.',
        'Distribusi dukungan pendidikan dan logistik sosial.',
        'Kemitraan respons cepat bersama komunitas lokal.',
      ],
      en: [
        'Standardized volunteer readiness training.',
        'Distribution of educational and social relief support.',
        'Rapid-response partnerships with local communities.',
      ],
    },
  },
];
