 'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, Users, Folders, BookOpen, 
  ActivitySquare, Settings, LogOut, Menu, X 
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import Mascot from '@/components/mascots/Mascot';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { checkAuth, logout, user } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => { checkAuth(); }, [checkAuth]);

  const navItems = [
    { path: '/admin/beranda', label: 'Dasbor Admin', icon: LayoutDashboard },
    { path: '/admin/pengguna', label: 'Manajemen Pengguna', icon: Users },
    { path: '/admin/konten', label: 'Konten Pustaka', icon: Folders },
    { path: '/admin/kurikulum', label: 'Data Kurikulum', icon: BookOpen },
    { path: '/admin/sensor', label: 'Konfigurasi Sensor', icon: ActivitySquare },
    { path: '/admin/pengaturan', label: 'Pengaturan Sistem', icon: Settings },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-800 text-slate-100">
      <div className="flex items-center gap-3 p-6 border-b border-slate-700">
        <div className="w-10 h-10 bg-nav-blue rounded-xl flex items-center justify-center text-2xl">🛡️</div>
        <div>
          <h2 className="font-baloo text-xl leading-tight m-0">Admin Panel</h2>
          <span className="text-[10px] font-bold text-slate-400 tracking-wider">SMART ECO-PEDAGOGY</span>
        </div>
      </div>

      <div className="p-4 flex items-center gap-3 bg-slate-900/50 mx-4 mt-4 rounded-xl">
        <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center font-bold">
          {user?.name?.charAt(0) || 'A'}
        </div>
        <div>
          <p className="font-bold text-sm leading-none">{user?.name || 'Administrator'}</p>
          <p className="text-xs text-slate-400">System Admin</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto hide-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.path);
          const Icon = item.icon;
          return (
            <Link 
              key={item.path} 
              href={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                isActive 
                  ? 'bg-nav-blue text-white shadow-md' 
                  : 'text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              <Icon size={18} />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button 
          onClick={() => { logout(); router.push('/login'); }}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
        >
          <LogOut size={18} /> Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 font-nunito">
      <aside className="hidden lg:block w-72 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-800 border-b border-slate-700 shadow-sm z-40 flex items-center justify-between px-4 text-white">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🛡️</span>
          <span className="font-baloo text-lg">Admin Panel</span>
        </div>
        <button onClick={() => setIsMobileOpen(true)} className="p-2 bg-slate-700 rounded-lg">
          <Menu size={20} />
        </button>
      </div>

      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileOpen(false)} />
          <aside className="w-72 max-w-[80%] h-full relative animate-in slide-in-from-left duration-200">
            <button onClick={() => setIsMobileOpen(false)} className="absolute top-4 right-4 p-2 text-white bg-slate-700 rounded-full z-10">
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <main className="flex-1 w-full p-4 md:p-8 pt-20 lg:pt-8 min-h-screen text-slate-800">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
