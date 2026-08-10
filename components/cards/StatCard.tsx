import React from 'react';

interface StatCardProps {
  title: string;
  current: number;
  total: number;
  icon: string;
  colorClass: string;
}

export default function StatCard({ title, current, total, icon, colorClass }: StatCardProps) {
  return (
    <div className={`bg-eco-card rounded-3xl shadow-soft p-5 border-b-4 ${colorClass} flex items-center gap-4 transition-transform hover:-translate-y-1`}>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${colorClass.replace('border-', 'bg-').replace('-500', '/20')} bg-opacity-20`}>
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-gray-500 font-bold text-sm uppercase m-0 leading-none mb-1">{title}</h3>
        <div className="flex items-end gap-1">
          <span className="font-baloo text-3xl font-bold text-eco-brown leading-none">{current}</span>
          <span className="text-gray-400 font-bold text-lg leading-none mb-1">/ {total}</span>
        </div>
      </div>
    </div>
  );
}
