import evt1Img from '@/assets/2.jpeg';
import evt2Img from '@/assets/5.jpeg';
import evt3Img from '@/assets/1.jpeg';

export const EVENTS_DATA = [
  {
    id: 'evt-1',
    slug: 'international-leadership-and-governance-symposium',
    date: '2027-02-14',
    time: '09:00 - 16:00 WIB',
    location: {
      id: 'Jakarta & Daring',
      en: 'Jakarta & Online',
    },
    registrationStatus: 'open',
    registrationLabel: {
      id: 'Pendaftaran Dibuka',
      en: 'Registration Open',
    },
    image: evt1Img,
    title: {
      id: 'Simposium Kepemimpinan & Tata Kelola Organisasi Internasional',
      en: 'International Leadership & Organizational Governance Symposium',
    },
    summary: {
      id: 'Forum dialog lintas sektor membahas tata kelola organisasi modern, etika kepemimpinan, dan kolaborasi kemanusiaan global.',
      en: 'A cross-sector dialogue forum on modern organizational governance, ethical leadership, and global humanitarian collaboration.',
    },
    description: {
      id: 'Simposium tahunan I Lead Foundation yang mempertemukan akademisi, pemimpin organisasi pemuda, NGO, serta mitra kelembagaan untuk merumuskan langkah kolaborasi strategis.',
      en: 'The annual I Lead Foundation symposium bringing together scholars, youth leaders, NGOs, and institutional partners to formulate strategic collaborations.',
    },
    agenda: {
      id: [
        '09:00 — Pembukaan & Pidato Kunci Kepemimpinan Berintegritas',
        '10:30 — Panel I: Tata Kelola Organisasi yang Akuntabel',
        '13:30 — Panel II: Transformasi Digital Organisasi Sosial',
        '15:00 — Lokakarya Kemitraan Lintas Sektor',
      ],
      en: [
        '09:00 — Opening & Keynote on Ethical Leadership',
        '10:30 — Panel I: Accountable Organizational Governance',
        '13:30 — Panel II: Digital Transformation for Social Organizations',
        '15:00 — Cross-Sector Partnership Workshop',
      ],
    },
  },
  {
    id: 'evt-2',
    slug: 'ethical-tech-and-governance-workshop',
    date: '2027-03-08',
    time: '13:00 - 17:00 WIB',
    location: {
      id: 'Daring (Webinar)',
      en: 'Online (Webinar)',
    },
    registrationStatus: 'open',
    registrationLabel: {
      id: 'Pendaftaran Dibuka',
      en: 'Registration Open',
    },
    image: evt2Img,
    title: {
      id: 'Lokakarya Tata Kelola Digital & Sistem Informasi Organisasi',
      en: 'Workshop on Digital Governance & Organizational Information Systems',
    },
    summary: {
      id: 'Sesi praktis membangun transparansi pelaporan digital dan keamanan data untuk organisasi sosial dan pendidikan.',
      en: 'A practical session on building digital reporting transparency and data stewardship for social and educational organizations.',
    },
    description: {
      id: 'Lokakarya intensif bersama tim teknologi dan tata kelola I Lead Foundation mengenai arsitektur sistem informasi organisasi modern.',
      en: 'An intensive workshop with the I Lead Foundation technology and governance teams on modern organizational information system architecture.',
    },
    agenda: {
      id: [
        '13:00 — Pengantar Arsitektur Informasi Organisasi',
        '14:15 — Praktik Baik Keamanan & Privasi Data',
        '15:45 — Diskusi Interaktif & Studi Kasus',
      ],
      en: [
        '13:00 — Introduction to Organizational Information Architecture',
        '14:15 — Best Practices in Data Privacy & Security',
        '15:45 — Interactive Q&A & Case Studies',
      ],
    },
  },
  {
    id: 'evt-3',
    slug: 'community-empowerment-field-summit',
    date: '2027-04-20',
    time: '08:30 - 15:00 WIB',
    location: {
      id: 'Bandung, Jawa Barat',
      en: 'Bandung, West Java',
    },
    registrationStatus: 'upcoming',
    registrationLabel: {
      id: 'Segera Dibuka',
      en: 'Opening Soon',
    },
    image: evt3Img,
    title: {
      id: 'Temu Karya Pemberdayaan Komunitas & Relawan',
      en: 'Community Empowerment & Volunteer Field Summit',
    },
    summary: {
      id: 'Pertemuan kolaboratif relawan, penggerak pendidikan, dan mitra lokal untuk merancang program lapangan terpadu.',
      en: 'A collaborative gathering of volunteers, educators, and local partners to co-design integrated field programs.',
    },
    description: {
      id: 'Forum pertemuan lapangan untuk menyelaraskan agenda pemberdayaan pendidikan, ekonomi mikro, dan aksi kemanusiaan di tingkat daerah.',
      en: 'A field summit aligning regional agendas in educational empowerment, micro-economy support, and humanitarian action.',
    },
    agenda: {
      id: [
        '08:30 — Registrasi & Jejaring Komunitas',
        '10:00 — Sesi Pemetaan Kebutuhan Pendidikan Lokal',
        '13:00 — Perumusan Rencana Aksi Bersama',
      ],
      en: [
        '08:30 — Registration & Community Networking',
        '10:00 — Local Education Needs Mapping Session',
        '13:00 — Joint Action Plan Formulation',
      ],
    },
  },
];
