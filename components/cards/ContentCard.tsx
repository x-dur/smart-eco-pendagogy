import React from 'react';
import { PlayCircle, BookOpen, FileText, MapPin, Award } from 'lucide-react';
import type { Content } from '@/types';

export default function ContentCard({ content, onClick }: { content: Content; onClick?: () => void }) {
  const getIcon = () => {
    switch (content.type) {
      case 'video':
        return <PlayCircle size={24} className="text-nav-red" />;
      case 'komik':
        return <BookOpen size={24} className="text-nav-purple" />;
      case 'cerita':
        return <FileText size={24} className="text-nav-blue" />;
      case 'modul':
        return <BookOpen size={24} className="text-nav-green" />;
      default:
        return <BookOpen size={24} className="text-nav-blue" />;
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-3xl overflow-hidden shadow-soft border-2 border-white hover:border-nav-yellow transition-all cursor-pointer group flex flex-col"
    >
      <div className="relative h-40 w-full bg-eco-sky/30 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20 group-hover:scale-110 transition-transform">
          {content.type === 'video' ? '🎬' : content.type === 'komik' ? '📚' : '📝'}
        </div>

        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {content.isLocalContent && (
            <span className="bg-nav-orange text-white text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
              <MapPin size={10} /> Kota Batu
            </span>
          )}
          {(content.topic === 'Sampah' || content.title.includes('Takakura')) && (
            <span className="bg-nav-green text-white text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
              <Award size={10} /> Modul 3R / Takakura
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div className="bg-gray-100 p-1.5 rounded-xl">{getIcon()}</div>
          <span className="text-xs font-bold text-gray-400">{content.duration}</span>
        </div>
        <h3 className="font-baloo text-lg text-eco-brown leading-tight mb-1">{content.title}</h3>
        <p className="text-xs font-bold text-gray-400 mt-auto pt-2">{content.phase} • {content.topic}</p>
      </div>
    </div>
  );
}
