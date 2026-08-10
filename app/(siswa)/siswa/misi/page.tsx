'use client';
import React, { useState } from 'react';
import { Target, Filter } from 'lucide-react';
import MissionCard from '@/components/cards/MissionCard';
import { mockMissions } from '@/mock/seed';

export default function DaftarMisi() {
  const [filter, setFilter] = useState('semua');

  const filteredMissions = mockMissions.filter((m) => {
    if (filter === 'semua') return true;
    return m.status === filter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-nav-orange text-white rounded-2xl flex items-center justify-center shadow-md">
            <Target size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-baloo text-eco-brown m-0 leading-none">Misi Ekologi</h1>
            <p className="text-sm font-bold text-gray-500 m-0">Selesaikan proyek dan kumpulkan poin!</p>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {['semua', 'belum_mulai', 'proses', 'selesai'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                filter === f ? 'bg-nav-orange text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {f === 'semua' ? 'Semua Misi' : f.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMissions.map((mission) => (
          <MissionCard key={mission.id} mission={mission} />
        ))}
        {filteredMissions.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 font-bold">Tidak ada misi dalam kategori ini.</div>
        )}
      </div>
    </div>
  );
}
