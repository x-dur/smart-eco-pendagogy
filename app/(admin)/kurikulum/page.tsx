'use client';
import React from 'react';
import { BookOpen } from 'lucide-react';

export default function AdminKurikulum() {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-baloo text-slate-800 m-0">Manajemen Kurikulum</h1>
          <p className="text-sm font-bold text-slate-500">Kelola struktur materi, fase, dan topik kurikulum.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 text-center text-slate-600">
        <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-800">Halaman Kurikulum Admin</h2>
        <p className="mt-3 text-sm leading-relaxed max-w-2xl mx-auto">
          Di sini akan ditampilkan tabel kurikulum lengkap dengan opsi untuk menambah, mengedit, dan menonaktifkan materi sesuai fase, topik, dan standar kompetensi.
        </p>
      </div>
    </div>
  );
}
