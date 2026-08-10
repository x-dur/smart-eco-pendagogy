'use client';
import React from 'react';

interface GaugeCardProps {
  title: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  icon: string;
}

export default function GaugeCard({ title, value, unit, min, max, icon }: GaugeCardProps) {
  const percentage = Math.min(Math.max((value - min) / (max - min), 0), 1);
  const angle = percentage * 180;

  let statusText = 'IDEAL';
  let statusColor = 'text-nav-green';
  if (percentage < 0.3) {
    statusText = 'RENDAH';
    statusColor = 'text-nav-blue';
  } else if (percentage > 0.7) {
    statusText = 'TINGGI';
    statusColor = 'text-nav-red';
  }

  return (
    <div className="bg-white rounded-3xl p-6 shadow-soft border-2 border-white flex flex-col items-center">
      <h3 className="font-baloo text-xl text-eco-brown mb-2 flex items-center gap-2">
        <span className="text-2xl">{icon}</span> {title}
      </h3>

      <div className="relative w-48 h-24 overflow-hidden mt-4">
        {/* Setengah lingkaran background */}
        <div className="absolute w-48 h-48 rounded-full border-[20px] border-gray-100" />
        <div
          className="absolute w-48 h-48 rounded-full border-[20px] border-transparent"
          style={{
            borderTopColor: '#56CCF2',
            borderRightColor: '#F26D6D',
            borderLeftColor: '#56CCF2',
            borderBottomColor: '#F26D6D',
            clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)',
            transform: 'rotate(-45deg)',
          }}
        />

        <svg viewBox="0 0 100 50" className="absolute top-0 left-0 w-full h-full">
          <path d="M 10 50 A 40 40 0 0 1 30 15" fill="none" stroke="#56CCF2" strokeWidth="15" />
          <path d="M 30 15 A 40 40 0 0 1 70 15" fill="none" stroke="#6FCF97" strokeWidth="15" />
          <path d="M 70 15 A 40 40 0 0 1 90 50" fill="none" stroke="#F26D6D" strokeWidth="15" />
        </svg>

        <div
          className="absolute bottom-0 left-1/2 w-1 h-20 bg-eco-brown origin-bottom rounded-full transition-transform duration-1000 ease-out"
          style={{ transform: `translateX(-50%) rotate(${angle - 90}deg)` }}
        >
          <div className="absolute -top-2 -left-1.5 w-4 h-4 bg-nav-orange rounded-full" />
        </div>

        <div className="absolute bottom-[-8px] left-1/2 w-6 h-6 bg-eco-brown rounded-full transform -translate-x-1/2" />
      </div>

      <div className="text-center mt-2">
        <div className="font-baloo text-4xl text-eco-brown leading-none">
          {value.toFixed(1)}<span className="text-xl text-gray-400">{unit}</span>
        </div>
        <div className={`text-sm font-bold mt-1 ${statusColor}`}>
          Status: {statusText}
        </div>
      </div>
    </div>
  );
}
