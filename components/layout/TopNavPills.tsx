'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Target, BookOpen, Activity, BookHeart, UserCircle } from 'lucide-react';
import { clsx } from "clsx";

export default function TopNavPills() {
  const pathname = usePathname();

  const navItems = [
    { path: '/siswa/beranda', label: 'Beranda', icon: Home, color: 'bg-nav-red', ring: 'ring-nav-red' },
    { path: '/siswa/misi', label: 'Misi', icon: Target, color: 'bg-nav-orange', ring: 'ring-nav-orange' },
    { path: '/siswa/pustaka', label: 'Pustaka', icon: BookOpen, color: 'bg-nav-yellow', ring: 'ring-nav-yellow' },
    { path: '/siswa/sensor', label: 'Sensor', icon: Activity, color: 'bg-nav-green', ring: 'ring-nav-green' },
    { path: '/siswa/jurnal', label: 'Jurnal', icon: BookHeart, color: 'bg-nav-blue', ring: 'ring-nav-blue' },
    { path: '/siswa/profil', label: 'Profil', icon: UserCircle, color: 'bg-nav-purple', ring: 'ring-nav-purple' },
  ];

  return (
    <nav className="sticky top-0 z-50 py-4 px-2 w-full max-w-4xl mx-auto flex justify-center gap-2 md:gap-4 overflow-x-auto hide-scrollbar">
      {navItems.map((item) => {
        const isActive = pathname.startsWith(item.path);
        const Icon = item.icon;
        return (
          <Link 
            key={item.path} 
            href={item.path}
            className={clsx(
              "flex flex-col md:flex-row items-center gap-1 md:gap-2 px-4 py-2 md:py-3 rounded-full text-white font-baloo font-bold transition-all shadow-md shrink-0",
              item.color,
              isActive ? `ring-4 ring-offset-2 ring-offset-[#E8F7EE] ${item.ring} scale-105` : "opacity-90 hover:opacity-100 hover:-translate-y-1"
            )}
          >
            <Icon size={24} strokeWidth={3} />
            <span className="text-xs md:text-base hidden sm:block">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
