export type Role = 'siswa' | 'guru' | 'admin';

export interface User {
  id: string;
  name: string;
  role: Role;
  grade?: string;
  points?: number;
  level?: number;
  avatar?: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface StudentStats {
  comicEpisodes: number;
  comicTotal: number;
  videoMaterials: number;
  videoTotal: number;
  journalEntries: number;
  badges: Badge[];
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  topic: string;
  phase: string;
  status: 'belum_mulai' | 'proses' | 'menunggu_nilai' | 'selesai';
  deadline: string;
  instructions: string[];
  is_group: boolean;
  max_group_size: number;
}

export interface Content {
  id: string;
  title: string;
  type: 'cerita' | 'komik' | 'video' | 'modul';
  thumbnail: string;
  duration?: string;
  rating: number;
  phase: string;
  topic: string;
  isLocalContent?: boolean;
  fileUrl: string;
}

export interface Journal {
  id: string;
  date: string;
  category: string;
  title: string;
  content: string;
  mood: 'senang' | 'netral' | 'sedih' | 'antusias';
  attachment?: string;
  teacherComment?: string;
}

export interface SensorData {
  temperature: number;
  humidity: number;
  timestamp: string;
}

export interface Habit {
  id: string;
  title: string;
  category: string;
  completed: boolean;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  data: T;
  message?: string;
}
