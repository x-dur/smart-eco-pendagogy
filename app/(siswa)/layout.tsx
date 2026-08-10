'use client';
import React, { useEffect } from 'react';
import TopNavPills from '@/components/layout/TopNavPills';
import { useAuthStore } from '@/stores/useAuthStore';
import { useRouter } from 'next/navigation';

export default function SiswaLayout({ children }: { children: React.ReactNode }) {
  const { checkAuth, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    checkAuth();
    // Di aplikasi nyata, jika !isAuthenticated redirect ke login.
    // Middleware sudah menangani ini sebagian besar.
  }, [checkAuth]);

  return (
    <div className="min-h-screen relative pb-20">
      {/* Dekorasi Awan di Background */}
      <div className="fixed top-10 left-10 text-white/50 text-6xl select-none -z-10 animate-pulse">☁️</div>
      <div className="fixed top-20 right-20 text-white/40 text-8xl select-none -z-10 animate-pulse delay-1000">☁️</div>
      
      <TopNavPills />
      
      <main className="max-w-4xl mx-auto px-4 mt-6">
        {children}
      </main>
    </div>
  );
}
