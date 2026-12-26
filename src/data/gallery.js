import gal1 from '@/assets/1.jpeg';
import gal2 from '@/assets/2.jpeg';
import gal3 from '@/assets/3.jpeg';
import gal4 from '@/assets/4.jpeg';
import gal5 from '@/assets/5.jpeg';
import gal6 from '@/assets/6.jpeg';
import gal7 from '@/assets/7.webp';
import gal8 from '@/assets/8.jpeg';

export const GALLERY_ALBUMS = [
  {
    id: 'all',
    label: { id: 'Semua Dokumentasi', en: 'All Documentation' },
  },
  {
    id: 'leadership',
    label: { id: 'Kepemimpinan & Forum', en: 'Leadership & Forums' },
  },
  {
    id: 'community',
    label: { id: 'Kegiatan Komunitas', en: 'Community Activities' },
  },
  {
    id: 'education',
    label: { id: 'Pendidikan & Pelatihan', en: 'Education & Training' },
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    albumId: 'leadership',
    type: 'photo',
    src: gal1,
    title: {
      id: 'Sesi Diskusi Kepemimpinan (Dokumentasi Kegiatan)',
      en: 'Leadership Discussion Session (Activity Documentation)',
    },
    caption: {
      id: 'Dokumentasi kegiatan pembinaan dan diskusi strategis.',
      en: 'Documentation of mentorship and strategic discussion activities.',
    },
  },
  {
    id: 'gal-2',
    albumId: 'community',
    type: 'photo',
    src: gal2,
    title: {
      id: 'Kebersamaan & Koordinasi Komunitas',
      en: 'Community Engagement & Coordination',
    },
    caption: {
      id: 'Kolaborasi bersama anggota dan penggerak komunitas.',
      en: 'Collaboration with community members and organizers.',
    },
  },
  {
    id: 'gal-3',
    albumId: 'education',
    type: 'photo',
    src: gal3,
    title: {
      id: 'Lokakarya Pengembangan Kapasitas',
      en: 'Capacity Building Workshop',
    },
    caption: {
      id: 'Sesi pembelajaran terstruktur untuk peserta program.',
      en: 'Structured learning session for program participants.',
    },
  },
  {
    id: 'gal-4',
    albumId: 'leadership',
    type: 'photo',
    src: gal4,
    title: {
      id: 'Forum Koordinasi Tim & Pengurus',
      en: 'Team & Board Coordination Forum',
    },
    caption: {
      id: 'Penyelarasan agenda dan program kerja organisasi.',
      en: 'Aligning organizational agendas and work programs.',
    },
  },
  {
    id: 'gal-5',
    albumId: 'community',
    type: 'photo',
    src: gal5,
    title: {
      id: 'Aksi Sosial & Pemberdayaan Masyarakat',
      en: 'Social Action & Community Empowerment',
    },
    caption: {
      id: 'Kegiatan lapangan bersama relawan dan warga.',
      en: 'Field activities alongside volunteers and residents.',
    },
  },
  {
    id: 'gal-6',
    albumId: 'education',
    type: 'photo',
    src: gal6,
    title: {
      id: 'Pelatihan Kepemimpinan Pemuda',
      en: 'Youth Leadership Training',
    },
    caption: {
      id: 'Pembinaan keterampilan komunikasi dan organisasi.',
      en: 'Communication and organizational skills mentoring.',
    },
  },
  {
    id: 'gal-7',
    albumId: 'community',
    type: 'photo',
    src: gal7,
    title: {
      id: 'Sinergi Lintas Lembaga',
      en: 'Cross-Institutional Synergy',
    },
    caption: {
      id: 'Pertemuan kemitraan untuk perluasan dampak sosial.',
      en: 'Partnership meeting for expanding social impact.',
    },
  },
  {
    id: 'gal-8',
    albumId: 'education',
    type: 'photo',
    src: gal8,
    title: {
      id: 'Pendampingan Program Lapangan',
      en: 'Field Program Mentoring',
    },
    caption: {
      id: 'Evaluasi dan pendampingan langsung di lokasi kegiatan.',
      en: 'On-site evaluation and direct mentoring.',
    },
  },
];
