'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '@/stores/useAuthStore';
import { mockUserAdmin, mockUserGuru, mockUserSiswa } from '@/mock/seed';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState('aulia@sdnmojorejo.sch.id');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Email dan password harus diisi.');
      return;
    }

    let selectedUser = null;
    let redirectPath = '/siswa/beranda';

    if (email === 'aulia@sdnmojorejo.sch.id' && password === '123456') {
      selectedUser = mockUserSiswa;
      redirectPath = '/siswa/beranda';
    } else if (email === 'guru@sdnmojorejo.sch.id' && password === 'guru123') {
      selectedUser = mockUserGuru;
      redirectPath = '/guru/beranda';
    } else if (email === 'admin@sdnmojorejo.sch.id' && password === 'admin123') {
      selectedUser = mockUserAdmin;
      redirectPath = '/admin/beranda';
    }

    if (!selectedUser) {
      setError('Email atau password salah. Gunakan akun demo yang tersedia.');
      return;
    }

    login(`demo-token-${selectedUser.role}`, selectedUser);
    router.push(redirectPath);
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-[28px] bg-white/80 p-8 shadow-soft backdrop-blur-sm">
        <div className="mb-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-eco-darkgreen">Smart Eco-Pedagogy</p>
          <h1 className="mt-2 font-heading text-4xl text-eco-darkgreen">Masuk</h1>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-bold text-eco-brown">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-eco-darkgreen/15 bg-white px-4 py-3 outline-none ring-0"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-eco-brown">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-eco-darkgreen/15 bg-white px-4 py-3 outline-none ring-0"
            />
          </div>

          {error && <p className="text-sm font-bold text-red-500">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-2xl bg-eco-darkgreen px-4 py-3 font-bold text-white transition hover:opacity-90"
          >
            Masuk ke Dashboard
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-eco-brown">
          Belum punya akun? <Link href="/" className="font-bold text-eco-darkgreen">Kembali ke beranda</Link>
        </div>
      </div>
    </main>
  );
}
