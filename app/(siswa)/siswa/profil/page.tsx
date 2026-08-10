'use client';
import React from 'react';
import { useAuthStore } from '@/stores/useAuthStore';
import { mockBadges } from '@/mock/seed';
import { LogOut, Settings, Award, Star } from 'lucide-react';
import Mascot from '@/components/mascots/Mascot';
import { useRouter } from 'next/navigation';

export default function ProfilSiswa() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="bg-white rounded-3xl p-8 shadow-soft border-2 border-white text-center relative overflow-hidden">
        <div className="absolute top-[-20px] left-[-20px] opacity-10">
          <Mascot type="tupai" className="text-9xl" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-32 h-32 bg-eco-sky rounded-full border-8 border-white shadow-md flex items-center justify-center text-6xl mb-4">
            {user?.avatar || '👦'}
          </div>
          <h1 className="text-3xl font-baloo text-eco-brown m-0">{user?.name || 'Siswa'}</h1>
          <p className="font-bold text-gray-500 bg-gray-100 px-4 py-1 rounded-full mt-2">
            {user?.grade || 'Kelas 3'} • SDN Mojorejo 02
          </p>

          <div className="flex gap-4 mt-6">
            <div className="bg-nav-yellow/20 border-2 border-nav-yellow px-6 py-3 rounded-2xl flex flex-col items-center min-w-[120px]">
              <Star className="text-nav-yellow fill-nav-yellow mb-1" size={24} />
              <span className="font-baloo text-2xl text-eco-brown leading-none">{user?.points || 0}</span>
              <span className="text-xs font-bold text-gray-500 uppercase mt-1">Total Poin</span>
            </div>
            <div className="bg-nav-purple/10 border-2 border-nav-purple px-6 py-3 rounded-2xl flex flex-col items-center min-w-[120px]">
              <Award className="text-nav-purple mb-1" size={24} />
              <span className="font-baloo text-2xl text-eco-brown leading-none">Lv {user?.level || 1}</span>
              <span className="text-xs font-bold text-gray-500 uppercase mt-1">Level Petualang</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
          <h2 className="text-xl font-baloo text-eco-brown mb-4 flex items-center gap-2">
            <Award className="text-nav-orange" /> Lencana Kamu
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {mockBadges.map((badge) => (
              <div key={badge.id} className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col items-center text-center hover:bg-white hover:shadow-sm transition-all cursor-help" title={badge.description}>
                <span className="text-4xl mb-2 drop-shadow-sm">{badge.icon}</span>
                <span className="text-xs font-bold text-gray-600 leading-tight">{badge.name}</span>
              </div>
            ))}
            <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-4 flex items-center justify-center text-gray-300">
              <Award size={32} />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
            <h2 className="text-xl font-baloo text-eco-brown mb-4 flex items-center gap-2">
              <Star className="text-nav-yellow" /> Papan Peringkat Kelas
            </h2>
            <div className="space-y-3">
              {[
                { rank: 1, name: 'Bima', pts: 1500, emoji: '🥇' },
                { rank: 2, name: 'Aulia', pts: 1250, emoji: '🥈' },
                { rank: 3, name: 'Siti', pts: 1100, emoji: '🥉' },
                { rank: 4, name: 'Doni', pts: 950, emoji: '' },
              ].map((lb) => (
                <div key={lb.rank} className={`flex items-center justify-between p-3 rounded-xl border ${lb.name === user?.name ? 'bg-nav-yellow/10 border-nav-yellow' : 'bg-gray-50 border-transparent'}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-baloo text-lg w-6 text-center text-gray-400">{lb.emoji || `${lb.rank}.`}</span>
                    <span className="font-bold text-gray-700">{lb.name}</span>
                  </div>
                  <span className="font-baloo text-eco-brown">{lb.pts} pts</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button className="bg-white p-4 rounded-2xl border-2 border-white shadow-sm font-bold text-gray-600 flex items-center gap-3 hover:border-gray-200 transition-colors text-left w-full">
              <Settings className="text-gray-400" /> Edit Profil
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-50 p-4 rounded-2xl border-2 border-red-100 shadow-sm font-bold text-red-500 flex items-center gap-3 hover:bg-red-100 transition-colors text-left w-full"
            >
              <LogOut /> Keluar / Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
