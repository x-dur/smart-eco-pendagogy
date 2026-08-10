import type { Badge, Content, Journal, Mission, SensorData, StudentStats, User } from '@/types';

export const mockUserSiswa: User = {
  id: 'STD-001',
  name: 'Aulia',
  role: 'siswa',
  grade: 'Kelas 3',
  points: 1250,
  level: 5,
  avatar: '👧',
};

export const mockUserGuru: User = {
  id: 'GR-001',
  name: 'Pak Budi',
  role: 'guru',
  grade: 'Fase B',
  avatar: '👨‍🏫',
};

export const mockUserAdmin: User = {
  id: 'ADM-001',
  name: 'Ibu Sari',
  role: 'admin',
  avatar: '🛡️',
};

export const mockBadges: Badge[] = [
  { id: 'B1', name: 'Pahlawan Air', icon: '💧', description: 'Menghemat air selama 7 hari' },
  { id: 'B2', name: 'Penanam Pohon', icon: '🌱', description: 'Menyelesaikan modul Takakura' },
  { id: 'B3', name: 'Eco-Explorer', icon: '🔍', description: 'Membaca 10 episode komik' },
  { id: 'B4', name: 'Recycling Master', icon: '♻️', description: 'Lulus kuis 3R' },
  { id: 'B5', name: 'Garden Keeper', icon: '🌻', description: 'Mencatat sensor 5 hari berturut-turut' },
];

export const mockStudentStats: StudentStats = {
  comicEpisodes: 8,
  comicTotal: 10,
  videoMaterials: 5,
  videoTotal: 8,
  journalEntries: 24,
  badges: mockBadges,
};

export const mockSensorData: SensorData = {
  temperature: 26,
  humidity: 78,
  timestamp: new Date().toISOString(),
};

export const mockMissions: Mission[] = [
  {
    id: 'M1',
    title: 'Detektif Sampah Sekolah',
    description: 'Temukan dan pisahkan 5 jenis sampah organik dan anorganik di area sekolah.',
    points: 100,
    topic: 'Sampah',
    phase: 'Fase A',
    status: 'proses',
    deadline: '2026-08-15T23:59:00Z',
    instructions: [
      'Siapkan kantong plastik atau karung kecil.',
      'Kelilingi area kantin dan taman sekolah.',
      'Kumpulkan 5 sampah organik dan 5 anorganik.',
      'Foto hasil kumpulanmu dan unggah ke sini.',
    ],
    is_group: true,
    max_group_size: 3,
  },
  {
    id: 'M2',
    title: 'Pembuat Kompos Takakura',
    description: 'Praktekkan pembuatan kompos metode Takakura bersama kelompokmu.',
    points: 250,
    topic: 'Kebersihan',
    phase: 'Fase B',
    status: 'belum_mulai',
    deadline: '2026-08-20T23:59:00Z',
    instructions: [
      'Siapkan keranjang Takakura.',
      'Masukkan sekam dan starter kompos.',
      'Masukkan sisa makanan (sayur/buah) hari ini.',
      'Tutup rapat dan catat suhu awalnya.',
    ],
    is_group: true,
    max_group_size: 5,
  },
];

export const mockContents: Content[] = [
  {
    id: 'C1',
    title: 'Petualangan Banyu di Kota Batu',
    type: 'komik',
    thumbnail: '/assets/comic-banyu.jpg',
    duration: '10 Episode',
    rating: 4.8,
    phase: 'Fase A',
    topic: 'Ekosistem',
    isLocalContent: true,
    fileUrl: '/assets/books/banyu.epub',
  },
  {
    id: 'C2',
    title: 'Keajaiban Daur Ulang 3R',
    type: 'video',
    thumbnail: '/assets/video-3r.jpg',
    duration: '15 Menit',
    rating: 4.9,
    phase: 'Fase B',
    topic: 'Sampah',
    isLocalContent: false,
    fileUrl: '/assets/videos/3r.mp4',
  },
];

export const mockJournals: Journal[] = [
  {
    id: 'J1',
    date: '2026-08-09T08:00:00Z',
    category: 'Observasi Sensor',
    title: 'Suhu Pagi Ini Sangat Sejuk!',
    content:
      'Hari ini aku mengecek sensor di taman sekolah. Suhunya 26 derajat dan kelembabannya 78%. Tanaman pasti senang karena tidak terlalu panas.',
    mood: 'senang',
    teacherComment: 'Hebat Aulia! Observasi yang sangat baik. Terus pantau ya!',
  },
  {
    id: 'J2',
    date: '2026-08-08T10:00:00Z',
    category: 'Kerja Kelompok',
    title: 'Membuat Keranjang Takakura',
    content: 'Kelompok kami berhasil membuat lapisan pertama Takakura. Bau starternya agak unik tapi seru!',
    mood: 'antusias',
  },
];
