import kurniaImg from '@/assets/Kurnia.jpeg';
import okkaImg from '@/assets/Okka.jpeg';
import farhanImg from '@/assets/Farhan.jpeg';
import rezaImg from '@/assets/Reza.jpeg';

export const FOUNDERS_DATA = [
  {
    id: 'founder-kurnia',
    isMainFounder: true,
    name: 'Kurnia Rahman, S.E.',
    photo: kurniaImg,
    role: {
      id: 'Pendiri Utama & Ketua (Founder & Chairman)',
      en: 'Founder & Chairman',
    },
    summary: {
      id: 'Memimpin arah strategis, pengembangan kelembagaan, serta koordinasi visi bersama para pendiri.',
      en: 'Leads strategic direction, institutional development, and collective vision coordination among founders.',
    },
    responsibilities: {
      id: [
        'Kepemimpinan strategis yayasan',
        'Penentuan arah organisasi',
        'Pengembangan visi dan kelembagaan',
        'Koordinasi antar pendiri',
        'Pengambilan keputusan strategis',
      ],
      en: [
        'Strategic leadership',
        'Organizational direction',
        'Vision and institutional development',
        'Coordination among founders',
        'Strategic decision-making',
      ],
    },
  },
  {
    id: 'founder-okka',
    isMainFounder: false,
    name: 'Okka Aditya, S.H.',
    photo: okkaImg,
    role: {
      id: 'Co-Founder & Legal Affairs',
      en: 'Co-Founder & Legal Affairs',
    },
    summary: {
      id: 'Mengawal pengembangan tata kelola hukum, administrasi kelembagaan, dan kepatuhan regulasi.',
      en: 'Oversees legal and governance development, institutional administration, and regulatory compliance.',
    },
    responsibilities: {
      id: [
        'Pengembangan hukum dan tata kelola',
        'Administrasi kelembagaan',
        'Kepatuhan regulasi organisasi',
        'Koordinasi dokumentasi hukum',
      ],
      en: [
        'Legal and governance development',
        'Institutional administration',
        'Organizational compliance',
        'Legal documentation coordination',
      ],
    },
  },
  {
    id: 'founder-farhan',
    isMainFounder: false,
    name: 'Abdul Fatah Farhan',
    photo: farhanImg,
    role: {
      id: 'Co-Founder & Director of Programs',
      en: 'Co-Founder & Director of Programs',
    },
    summary: {
      id: 'Merancang, mengoordinasikan, melaksanakan, dan mengevaluasi seluruh inisiatif program yayasan.',
      en: 'Designs, coordinates, implements, and evaluates foundation program initiatives.',
    },
    responsibilities: {
      id: [
        'Perencanaan program',
        'Pengembangan kurikulum & inisiatif program',
        'Koordinasi pelaksanaan kegiatan',
        'Implementasi dan evaluasi program',
      ],
      en: [
        'Program planning',
        'Program development',
        'Activity coordination',
        'Program implementation and evaluation',
      ],
    },
  },
  {
    id: 'founder-reza',
    isMainFounder: false,
    name: 'Muhammad Reza. FR',
    photo: rezaImg,
    role: {
      id: 'Co-Founder & Director of Technology',
      en: 'Co-Founder & Director of Technology',
    },
    summary: {
      id: 'Mendorong strategi digital, sistem informasi, infrastruktur teknologi, dan inovasi digital yayasan.',
      en: 'Drives digital strategy, information systems, technology infrastructure, and digital innovation.',
    },
    responsibilities: {
      id: [
        'Strategi digital yayasan',
        'Pengembangan situs web resmi',
        'Sistem informasi organisasi',
        'Inovasi teknologi & infrastruktur digital',
      ],
      en: [
        'Digital strategy',
        'Website development',
        'Information systems',
        'Technology innovation & digital infrastructure',
      ],
    },
  },
];
