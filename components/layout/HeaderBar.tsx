'use client';
import React from 'react';
import { Star } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import Mascot from '../mascots/Mascot';

export default function HeaderBar() {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="flex flex-col md:flex-row justify-between items-center bg-eco-card rounded-3xl shadow-soft p-6 mb-8 border-2 border-white">
      <div className="flex items-center gap-4 mb-4 md:mb-0">
        <Mascot type="rubah" className="text-5xl" />
        <div>
          <h1 className="text-3xl md:text-4xl text-eco-brown m-0 leading-tight">Halo, {user?.name || "Kawan"}!</h1>
          <p className="text-gray-500 font-bold m-0 text-sm md:text-base">Siap untuk petualangan seru hari ini?</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">{user?.grade || "Fase B"}</span>
          <div className="flex items-center gap-2 bg-nav-yellow/20 px-4 py-2 rounded-full mt-1 border-2 border-nav-yellow">
            <Star className="text-nav-yellow fill-nav-yellow" size={20} />
            <span className="font-baloo font-bold text-xl text-eco-brown">{user?.points || 0} Poin</span>
          </div>
        </div>
        <div className="w-16 h-16 bg-nav-purple text-white rounded-full flex items-center justify-center font-baloo font-bold text-2xl shadow-md border-4 border-white">
          Lvl {user?.level || 1}
        </div>
      </div>
    </header>
  );
}
