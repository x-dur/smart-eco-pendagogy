import React from 'react';
import Link from 'next/link';
import { Target, Users, Clock, Star } from 'lucide-react';
import type { Mission } from '@/types';

export default function MissionCard({ mission }: { mission: Mission }) {
  const getStatusColor = (status: Mission['status']) => {
    switch (status) {
      case 'belum_mulai':
        return 'bg-gray-100 text-gray-500 border-gray-200';
      case 'proses':
        return 'bg-nav-blue/10 text-nav-blue border-nav-blue';
      case 'menunggu_nilai':
        return 'bg-nav-yellow/20 text-yellow-700 border-nav-yellow';
      case 'selesai':
        return 'bg-nav-green/20 text-green-700 border-nav-green';
      default:
        return 'bg-gray-100 text-gray-500';
    }
  };

  const getStatusText = (status: Mission['status']) => {
    return status
      .split('_')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  return (
    <Link href={`/siswa/misi/${mission.id}`} className="block group">
      <div className="bg-eco-card rounded-3xl p-5 shadow-soft border-2 border-white hover:border-nav-orange transition-all transform hover:-translate-y-1 h-full flex flex-col relative overflow-hidden">
        <div className="absolute -right-6 -top-6 text-6xl opacity-10 group-hover:scale-110 transition-transform">
          {mission.topic === 'Sampah' ? '???' : mission.topic === 'Kebersihan' ? '??' : '??'}
        </div>

        <div className="flex justify-between items-start mb-3 z-10">
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusColor(mission.status)}`}>
            {getStatusText(mission.status)}
          </span>
          <div className="flex items-center gap-1 bg-nav-yellow/20 text-yellow-700 px-2 py-1 rounded-lg border border-nav-yellow text-sm font-bold">
            <Star size={14} className="fill-nav-yellow text-nav-yellow" /> {mission.points} Pts
          </div>
        </div>

        <h3 className="text-xl font-baloo text-eco-brown leading-tight mb-2 z-10">{mission.title}</h3>
        <p className="text-gray-500 text-sm font-bold line-clamp-2 mb-4 flex-grow z-10">{mission.description}</p>

        <div className="flex items-center gap-4 text-xs font-bold text-gray-400 mt-auto pt-4 border-t-2 border-gray-50 z-10">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{new Date(mission.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span>
          </div>
          {mission.is_group && (
            <div className="flex items-center gap-1 text-nav-blue">
              <Users size={14} />
              <span>Kelompok ({mission.max_group_size})</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
