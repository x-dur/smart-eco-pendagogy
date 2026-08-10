'use client';
import React, { useState } from 'react';
import { CheckCircle2, Flame, Calendar as CalIcon } from 'lucide-react';
import type { Habit } from '@/types';
import Mascot from '@/components/mascots/Mascot';

const mockHabits: Habit[] = [
  { id: 'h1', title: 'Buang sampah pada tempatnya (Sesuai jenis)', category: 'Harian', completed: true },
  { id: 'h2', title: 'Siram tanaman di pot sekolah', category: 'Harian', completed: false },
  { id: 'h3', title: 'Bawa botol minum sendiri (Tumbler)', category: 'Harian', completed: false },
  { id: 'h4', title: 'Matikan keran air setelah cuci tangan', category: 'Harian', completed: true },
  { id: 'h5', title: 'Bersihkan laci meja dari sampah', category: 'Mingguan', completed: false },
];

export default function Pembiasaan() {
  const [habits, setHabits] = useState(mockHabits);
  const streak = 5;

  const toggleHabit = (id: string) => {
    setHabits((current) => current.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)));
  };

  const heatmap = [true, true, false, true, true, true, true];
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  return (
    <div className="space-y-6 animate-in slide-in-from-left duration-500">
      <div className="bg-gradient-to-r from-nav-orange to-[#F2C94C] rounded-3xl p-6 md:p-8 shadow-soft text-white flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-baloo mb-1">Lembar Pembiasaan</h1>
          <p className="font-bold text-white/90">Ayo jadi pahlawan lingkungan setiap hari!</p>
        </div>
        <div className="relative z-10 bg-white/20 px-4 py-3 rounded-2xl border-2 border-white/30 flex items-center gap-3 backdrop-blur-sm">
          <Flame size={32} className="text-red-500 fill-red-500" />
          <div>
            <span className="block text-xs font-bold uppercase tracking-wide">Streak Kamu</span>
            <span className="font-baloo text-2xl">{streak} Hari</span>
          </div>
        </div>
        <div className="absolute right-0 bottom-[-20px] opacity-30 pointer-events-none">
          <Mascot type="rubah" className="text-8xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-baloo text-eco-brown flex items-center gap-2 mb-4">
            <CheckCircle2 className="text-nav-green" /> Misi Harian & Mingguan
          </h2>

          {habits.map((habit) => (
            <div
              key={habit.id}
              onClick={() => toggleHabit(habit.id)}
              className={`p-4 rounded-2xl border-2 cursor-pointer flex items-center gap-4 transition-all shadow-sm ${
                habit.completed ? 'bg-eco-grass border-nav-green/50 opacity-80' : 'bg-white border-gray-100 hover:border-nav-green'
              }`}
            >
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                habit.completed ? 'bg-nav-green border-nav-green text-white' : 'border-gray-300 text-transparent'
              }`}>
                <CheckCircle2 size={20} />
              </div>
              <div>
                <h3 className={`font-bold text-sm ${habit.completed ? 'text-gray-500 line-through' : 'text-eco-brown'}`}>
                  {habit.title}
                </h3>
                <span className="text-[10px] font-bold text-gray-400 uppercase">{habit.category}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
            <h3 className="font-baloo text-lg text-eco-brown mb-4 flex items-center gap-2">
              <CalIcon className="text-nav-blue" size={20} /> Aktivitas 7 Hari Terakhir
            </h3>
            <div className="flex justify-between gap-1">
              {heatmap.map((isActive, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <span className="text-[10px] font-bold text-gray-400">{days[idx]}</span>
                  <div className={`w-8 h-8 rounded-lg ${isActive ? 'bg-nav-green shadow-sm' : 'bg-gray-100'}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-eco-sky/30 p-6 rounded-3xl border-2 border-eco-sky text-center">
            <div className="text-4xl mb-2">🏅</div>
            <h3 className="font-baloo text-lg text-eco-brown mb-1">Lencana Pahlawan</h3>
            <p className="text-xs font-bold text-gray-500">
              Selesaikan semua habit harian selama 7 hari berturut-turut untuk mendapatkan lencana khusus dan +500 Poin!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
