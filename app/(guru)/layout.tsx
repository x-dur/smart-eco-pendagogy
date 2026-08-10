'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  Users,
  Target,
  BookHeart,
  BrainCircuit,
  FileBarChart,
  Bell,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import Mascot from '@/components/mascots/Mascot';

export default function GuruLayout({ children }: { children: React.ReactNode }) {
  const { checkAuth, logout, user } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const navItems = [
    { path: '/guru/beranda', label: 'Dasbor', icon: Home, color: 'text-nav-blue' },
    { path: '/guru/kelas', label: 'Data Kelas', icon: Users, color: 'text-nav-orange' },
    { path: '/guru/misi', label: 'Manajemen Misi', icon: Target, color: 'text-nav-red' },
    { path: '/guru/jurnal', label: 'Review Jurnal', icon: BookHeart, color: 'text-nav-purple' },
    { path: '/guru/kuis', label: 'Evaluasi Kuis', icon: BrainCircuit, color: 'text-nav-yellow' },
    { path: '/guru/laporan', label: 'Laporan', icon: FileBarChart, color: 'text-nav-green' },
    { path: '/guru/reminder', label: 'Pengingat', icon: Bell, color: 'text-nav-blue' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 p-6 border-b-2 border-white/50">
        <Mascot type="burung-hantu" className="text-4xl" />
        <div>
          <h2 className="font-baloo text-xl text-eco-brown leading-tight m-0">Portal Guru</h2>
          <span className="text-xs font-bold text-gray-500 bg-white/50 px-2 py-0.5 rounded-md">Smart Eco-Pedagogy</span>
        </div>
      </div>

      <div className="p-4 flex items-center gap-3 bg-white/40 mx-4 mt-4 rounded-2xl border border-white">
        <div className="w-10 h-10 bg-nav-blue text-white rounded-full flex items-center justify-center font-baloo text-xl">
          {user?.name?.charAt(0) || 'G'}
        </div>
        <div>
          <p className="font-bold text-sm text-eco-brown leading-none">{user?.name || 'Bpk/Ibu Guru'}</p>
          <p className="text-xs font-bold text-gray-500">{user?.grade || 'Fase B'}</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto hide-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.path);
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all ${
                isActive
                  ? 'bg-white shadow-sm border-2 border-white text-eco-brown'
                  : 'text-gray-500 hover:bg-white/50 border-2 border-transparent'
              }`}
            >
              <Icon size={20} className={isActive ? item.color : 'text-gray-400'} strokeWidth={isActive ? 3 : 2} />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t-2 border-white/50">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-colors"
        >
          <LogOut size={20} />
          <span className="text-sm">Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-eco-sky to-eco-grass">
      <aside className="hidden lg:block w-72 h-screen sticky top-0 bg-eco-card/80 backdrop-blur-xl border-r-4 border-white shadow-lg">
        <SidebarContent />
      </aside>

      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-eco-card border-b-2 border-white shadow-sm z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Mascot type="burung-hantu" className="text-3xl" />
          <span className="font-baloo text-lg text-eco-brown">Portal Guru</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-eco-brown bg-gray-100 rounded-xl">
          <Menu size={24} />
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="w-72 max-w-[80%] h-full bg-eco-card relative shadow-2xl animate-in slide-in-from-left duration-300">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-2 bg-gray-100 text-gray-500 rounded-full"
            >
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <main className="flex-1 w-full p-4 md:p-8 pt-20 lg:pt-8 min-h-screen overflow-x-hidden">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
