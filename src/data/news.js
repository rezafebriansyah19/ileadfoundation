import news1Img from '@/assets/7.webp';
import news2Img from '@/assets/5.jpeg';
import news3Img from '@/assets/2.jpeg';
import news4Img from '@/assets/3.jpeg';

export const NEWS_DATA = [
  {
    id: 'news-1',
    slug: 'building-ethical-leadership-for-modern-organizations',
    isFeatured: true,
    date: '2026-12-20',
    categoryKey: 'leadership',
    category: {
      id: 'Kepemimpinan',
      en: 'Leadership',
    },
    author: {
      id: 'Tim Editorial I Lead Foundation',
      en: 'I Lead Foundation Editorial Team',
    },
    image: news1Img,
    title: {
      id: 'Membangun Kepemimpinan Beretika untuk Organisasi Modern',
      en: 'Building Ethical Leadership for Modern Organizations',
    },
    excerpt: {
      id: 'Refleksi tentang pentingnya integritas, transparansi tata kelola, dan kesiapan generasi muda dalam memimpin perubahan sosial.',
      en: 'Reflections on the importance of integrity, transparent governance, and youth readiness in leading social change.',
    },
    content: {
      id: [
        'Kepemimpinan dalam organisasi sosial dan publik masa kini menuntut keseimbangan antara keteguhan nilai moral, kompetensi manajerial, serta keterbukaan terhadap kolaborasi lintas sektor.',
        'I Lead Foundation memandang bahwa regenerasi pemimpin muda harus ditopang oleh sistem pembinaan yang terukur, budaya organisasi yang akuntabel, dan standar transparansi yang dapat dipertanggungjawabkan kepada publik.',
        'Melalui kerangka pengembangan SDM yang terstruktur, organisasi dapat memastikan estafet kepemimpinan berlangsung sehat dan berorientasi pada dampak jangka panjang bagi masyarakat.',
      ],
      en: [
        'Leadership in contemporary social and public organizations requires balancing moral integrity, managerial competence, and openness to cross-sector collaboration.',
        'I Lead Foundation believes youth leadership succession must be backed by measurable mentorship, an accountable organizational culture, and publicly verifiable transparency standards.',
        'Through structured human development frameworks, organizations can ensure healthy leadership continuity oriented toward long-term community impact.',
      ],
    },
  },
  {
    id: 'news-2',
    slug: 'digital-readiness-in-community-foundations',
    isFeatured: false,
    date: '2026-12-15',
    categoryKey: 'technology',
    category: {
      id: 'Teknologi',
      en: 'Technology',
    },
    author: {
      id: 'Tim Editorial I Lead Foundation',
      en: 'I Lead Foundation Editorial Team',
    },
    image: news2Img,
    title: {
      id: 'Kesiapan Digital sebagai Pilar Transparansi Lembaga Sosial',
      en: 'Digital Readiness as a Pillar of Social Institution Transparency',
    },
    excerpt: {
      id: 'Bagaimana sistem informasi yang tertata membantu yayasan meningkatkan akuntabilitas program dan jangkauan kolaborasi.',
      en: 'How well-structured information systems help foundations improve program accountability and collaborative reach.',
    },
    content: {
      id: [
        'Transformasi digital bukan sekadar penggunaan perangkat lunak, melainkan budaya kerja yang mendorong keterbukaan informasi, efisiensi operasional, dan kemudahan akses bagi mitra maupun penerima manfaat.',
        'Dengan infrastruktur digital yang tepat, yayasan dapat mendokumentasikan setiap program dan menyajikannya secara transparan kepada seluruh pemangku kepentingan.',
      ],
      en: [
        'Digital transformation is not merely about software adoption, but a work culture that fosters information openness, operational efficiency, and accessibility for partners and beneficiaries.',
        'With the right digital infrastructure, foundations can document every program and present outcomes transparently to all stakeholders.',
      ],
    },
  },
  {
    id: 'news-3',
    slug: 'community-education-collaboration-outlook',
    isFeatured: false,
    date: '2026-12-10',
    categoryKey: 'education',
    category: {
      id: 'Pendidikan',
      en: 'Education',
    },
    author: {
      id: 'Tim Editorial I Lead Foundation',
      en: 'I Lead Foundation Editorial Team',
    },
    image: news3Img,
    title: {
      id: 'Kolaborasi Pendidikan untuk Memperluas Akses Pemberdayaan Pemuda',
      en: 'Educational Collaboration to Expand Youth Empowerment Access',
    },
    excerpt: {
      id: 'Sinergi antara pendidik, komunitas lokal, dan lembaga sosial dalam menciptakan ekosistem belajar yang inklusif.',
      en: 'Synergy between educators, local communities, and social institutions in creating inclusive learning ecosystems.',
    },
    content: {
      id: [
        'Pendidikan nonformal dan pendampingan karakter memegang peran krusial dalam menjembatani kesenjangan keterampilan generasi muda di berbagai wilayah.',
        'Kolaborasi lintas lembaga memungkinkan materi pembelajaran, mentor berpengalaman, dan dukungan beasiswa menjangkau lebih banyak komunitas.',
      ],
      en: [
        'Non-formal education and character mentorship play a vital role in bridging youth skill gaps across regions.',
        'Cross-institutional collaboration enables learning resources, experienced mentors, and scholarship support to reach more communities.',
      ],
    },
  },
  {
    id: 'news-4',
    slug: 'strengthening-humanitarian-volunteer-networks',
    isFeatured: false,
    date: '2026-12-02',
    categoryKey: 'community',
    category: {
      id: 'Komunitas',
      en: 'Community',
    },
    author: {
      id: 'Tim Editorial I Lead Foundation',
      en: 'I Lead Foundation Editorial Team',
    },
    image: news4Img,
    title: {
      id: 'Memperkuat Jejaring Relawan untuk Dampak Sosial Berkelanjutan',
      en: 'Strengthening Volunteer Networks for Sustainable Social Impact',
    },
    excerpt: {
      id: 'Peran strategis relawan terlatih dalam menjaga keberlangsungan program sosial dan kemanusiaan di tingkat akar rumput.',
      en: 'The strategic role of trained volunteers in sustaining grassroots social and humanitarian initiatives.',
    },
    content: {
      id: [
        'Relawan adalah ujung tombak gerakan sosial yang membutuhkan dukungan pelatihan, koordinasi yang jelas, serta tata kelola kerja lapangan yang aman.',
        'I Lead Foundation terus mengembangkan standar pembinaan relawan agar setiap kontribusi menghasilkan manfaat nyata bagi masyarakat.',
      ],
      en: [
        'Volunteers are the frontline of social action who require proper training, clear coordination, and safe field operations.',
        'I Lead Foundation continues to develop volunteer training standards so every contribution delivers tangible benefits for communities.',
      ],
    },
  },
];
