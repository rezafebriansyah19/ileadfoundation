import imgLead from '@/assets/6.jpeg';
import imgEdu from '@/assets/2.jpeg';
import imgOrg from '@/assets/8.jpeg';
import imgSocial from '@/assets/3.jpeg';
import imgEcon from '@/assets/4.jpeg';
import imgTech from '@/assets/5.jpeg';

export const FOCUS_AREAS_DATA = [
  {
    id: 'leadership',
    slug: 'leadership-development',
    iconName: 'Compass',
    image: imgLead,
    title: {
      id: 'Pengembangan Kepemimpinan',
      en: 'Leadership Development',
    },
    description: {
      id: 'Membina pemimpin beretika, visioner, dan berintegritas yang mampu menggerakkan perubahan positif di organisasi dan masyarakat.',
      en: 'Cultivating ethical, visionary, and high-integrity leaders capable of driving positive change across organizations and society.',
    },
    highlights: {
      id: [
        'Akademi kepemimpinan strategis bagi generasi muda',
        'Pendampingan etika pengambilan keputusan',
        'Forum kepemimpinan lintas sektor dan internasional',
      ],
      en: [
        'Strategic leadership academy for emerging leaders',
        'Ethical decision-making mentorship',
        'Cross-sector and international leadership forums',
      ],
    },
  },
  {
    id: 'education',
    slug: 'education-human-development',
    iconName: 'GraduationCap',
    image: imgEdu,
    title: {
      id: 'Pendidikan & Pengembangan SDM',
      en: 'Education & Human Development',
    },
    description: {
      id: 'Memperluas akses pembelajaran berkualitas, penguatan kapasitas, dan pengembangan potensi manusia secara inklusif.',
      en: 'Expanding access to quality learning, capacity building, and inclusive human potential development.',
    },
    highlights: {
      id: [
        'Program literasi dan beasiswa pembinaan',
        'Pelatihan keterampilan akademik dan profesional',
        'Pendampingan karakter dan kompetensi pembelajar',
      ],
      en: [
        'Literacy initiatives and mentorship scholarships',
        'Academic and professional skills workshops',
        'Character and competency mentoring',
      ],
    },
  },
  {
    id: 'organization',
    slug: 'organizational-development',
    iconName: 'Building2',
    image: imgOrg,
    title: {
      id: 'Pengembangan Organisasi',
      en: 'Organizational Development',
    },
    description: {
      id: 'Memperkuat efektivitas kelembagaan, tata kelola yang transparan, dan sistem manajemen organisasi modern.',
      en: 'Strengthening institutional effectiveness, transparent governance, and modern organizational management systems.',
    },
    highlights: {
      id: [
        'Tata kelola organisasi nirlaba yang akuntabel',
        'Perencanaan strategis dan manajemen dampak',
        'Kolaborasi lintas lembaga, NGO, dan institusi pendidikan',
      ],
      en: [
        'Accountable nonprofit governance frameworks',
        'Strategic planning and impact management',
        'Cross-institutional collaboration with NGOs and academia',
      ],
    },
  },
  {
    id: 'social',
    slug: 'social-humanitarian',
    iconName: 'HeartHandshake',
    image: imgSocial,
    title: {
      id: 'Sosial & Kemanusiaan',
      en: 'Social & Humanitarian',
    },
    description: {
      id: 'Menggerakkan solidaritas sosial, dukungan kemanusiaan, dan program ketahanan bagi komunitas yang membutuhkan.',
      en: 'Mobilizing social solidarity, humanitarian support, and resilience initiatives for underserved communities.',
    },
    highlights: {
      id: [
        'Aksi tanggap darurat dan bantuan sosial',
        'Program ketahanan komunitas lokal',
        'Jaringan relawan kemanusiaan terlatih',
      ],
      en: [
        'Emergency response and social relief actions',
        'Local community resilience programs',
        'Trained humanitarian volunteer network',
      ],
    },
  },
  {
    id: 'economic',
    slug: 'economic-empowerment',
    iconName: 'TrendingUp',
    image: imgEcon,
    title: {
      id: 'Pemberdayaan Ekonomi',
      en: 'Economic Empowerment',
    },
    description: {
      id: 'Mendorong kemandirian ekonomi masyarakat melalui kewirausahaan sosial, literasi keuangan, dan pendampingan UMKM.',
      en: 'Advancing community economic self-reliance through social entrepreneurship, financial literacy, and MSME mentoring.',
    },
    highlights: {
      id: [
        'Inkubasi wirausaha sosial berbasis komunitas',
        'Pelatihan manajemen keuangan yang transparan',
        'Akses jejaring kemitraan usaha produktif',
      ],
      en: [
        'Community-based social enterprise incubation',
        'Transparent financial management training',
        'Productive business partnership networks',
      ],
    },
  },
  {
    id: 'technology',
    slug: 'technology-innovation',
    iconName: 'Cpu',
    image: imgTech,
    title: {
      id: 'Teknologi & Inovasi',
      en: 'Technology & Innovation',
    },
    description: {
      id: 'Mengakselerasi transformasi digital organisasi serta literasi teknologi yang etis, inklusif, dan berkelanjutan.',
      en: 'Accelerating organizational digital transformation and ethical, inclusive, and sustainable technology literacy.',
    },
    highlights: {
      id: [
        'Digitalisasi tata kelola organisasi',
        'Pelatihan literasi digital untuk generasi muda',
        'Inovasi sistem informasi sosial berdampak',
      ],
      en: [
        'Digitalization of organizational governance',
        'Digital literacy bootcamps for youth',
        'Impact-driven social information systems',
      ],
    },
  },
];
