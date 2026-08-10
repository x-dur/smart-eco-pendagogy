'use client';

import React, { useEffect, useState } from 'react';
import HeaderBar from '@/components/layout/HeaderBar';
import StatCard from '@/components/cards/StatCard';
import ProgressBar from '@/components/ui/ProgressBar';
import ProgressRing from '@/components/ui/ProgressRing';
import Link from 'next/link';
import { mockStudentStats } from '@/mock/seed';
import type { StudentStats } from '@/types';
import { ArrowRight, Trophy, Target } from 'lucide-react';
import Mascot from '@/components/mascots/Mascot';

export default function BerandaSiswa() {
  const [stats, setStats] = useState<StudentStats | null>(null);

  useEffect(() => {
    setStats(mockStudentStats);
  }, []);

  if (!stats) return <div className="text-center font-bold text-xl py-20 text-eco-brown animate-pulse">Memuat Petualangan...</div>;

  const totalProgress = Math.round(
    ((stats.comicEpisodes / stats.comicTotal) +
      (stats.videoMaterials / stats.videoTotal)) /
      2 *
      100
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <HeaderBar />

      <section className="bg-gradient-to-r from-[#90E0EF] to-[#00B4D8] rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between shadow-soft text-white relative overflow-hidden border-4 border-white">
        <div className="absolute right-[-20px] bottom-[-30px] opacity-20">
          <Mascot type="burung-hantu" className="text-9xl" />
        </div>
        <div className="z-10 mb-6 md:mb-0 max-w-md">
          <span className="bg-white/30 text-white font-bold px-3 py-1 rounded-full text-sm mb-3 inline-block uppercase tracking-wide">Pemberitahuan Baru</span>
          <h2 className="text-3xl font-baloo text-white mb-2 leading-tight drop-shadow-md">Jelajahi petualangan lingkungan yang seru!</h2>
          <p className="font-bold text-white/90">Ada misi Detektif Sampah menunggu kelompokmu hari ini.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 z-10 w-full md:w-auto">
          <Link href="/siswa/misi" className="bg-nav-orange hover:bg-orange-500 text-white font-baloo font-bold py-3 px-6 rounded-full text-center transition-all shadow-md transform hover:scale-105">
            Lihat Misi
          </Link>
          <Link href="/siswa/pustaka" className="bg-white text-[#00B4D8] hover:bg-gray-100 font-baloo font-bold py-3 px-6 rounded-full text-center transition-all shadow-md transform hover:scale-105">
            Lihat Pustaka
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Episode Komik" current={stats.comicEpisodes} total={stats.comicTotal} icon="📚" colorClass="border-nav-yellow" />
        <StatCard title="Materi Video" current={stats.videoMaterials} total={stats.videoTotal} icon="🎬" colorClass="border-nav-red" />
        <StatCard title="Catatan Refleksi" current={stats.journalEntries} total={50} icon="📝" colorClass="border-nav-blue" />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-eco-card rounded-3xl p-6 shadow-soft border-2 border-white">
          <h2 className="text-2xl text-eco-brown mb-6 flex items-center gap-2">
            <Trophy className="text-nav-orange" /> Progress Belajar
          </h2>
          <ProgressBar progress={totalProgress} label="Penyelesaian Materi" className="mb-6" colorClass="bg-gradient-to-r from-nav-green to-nav-blue" />

          <div className="mt-6 pt-6 border-t-2 border-gray-100">
            <h3 className="font-bold text-gray-500 mb-4 uppercase text-sm">Lencana Terbaru</h3>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
              {stats.badges.slice(0, 3).map((badge) => (
                <div key={badge.id} className="flex flex-col items-center flex-shrink-0 bg-white p-3 rounded-2xl shadow-sm border border-gray-100 min-w-[90px]" title={badge.description}>
                  <span className="text-3xl mb-1">{badge.icon}</span>
                  <span className="text-xs font-bold text-eco-brown text-center leading-tight">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-eco-card rounded-3xl p-6 shadow-soft border-2 border-white flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl text-eco-brown mb-2 w-full text-left flex items-center gap-2">
            <Target className="text-nav-red" /> Misi Mingguan
          </h2>
          <p className="text-gray-500 font-bold text-sm mb-6 w-full text-left">Selesaikan misi untuk mendapatkan poin tambahan!</p>

          <ProgressRing progress={65} size={150} color="#F2994A" label="Selesai" />

          <Link href="/siswa/misi" className="mt-6 text-nav-blue font-bold flex items-center gap-1 hover:underline">
            Lanjutkan Misi <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="bg-white rounded-3xl p-6 shadow-soft mb-8">
        <h2 className="text-2xl font-baloo text-eco-brown mb-4">Akses Cepat</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/siswa/sensor" className="bg-eco-sky/30 hover:bg-eco-sky/50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors">
            <span className="text-3xl">🌡️</span>
            <span className="font-bold text-eco-brown text-sm">Cek Sensor</span>
          </Link>
          <Link href="/siswa/pembiasaan" className="bg-eco-grass/50 hover:bg-eco-grass/70 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors">
            <span className="text-3xl">✅</span>
            <span className="font-bold text-eco-brown text-sm">Checklist Hari Ini</span>
          </Link>
          <Link href="/siswa/jurnal" className="bg-nav-blue/10 hover:bg-nav-blue/20 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors">
            <span className="text-3xl">📓</span>
            <span className="font-bold text-eco-brown text-sm">Tulis Jurnal</span>
          </Link>
          <Link href="/siswa/kuis" className="bg-nav-purple/10 hover:bg-nav-purple/20 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors">
            <span className="text-3xl">🧠</span>
            <span className="font-bold text-eco-brown text-sm">Latihan Kuis</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
