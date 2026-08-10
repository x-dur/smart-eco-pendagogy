'use client';
import React from 'react';
import { Users, FileDown, Plus } from 'lucide-react';

export default function ManajemenPenggunaAdmin() {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-baloo text-slate-800 m-0">Pengguna Sistem</h1>
          <p className="text-sm font-bold text-slate-500">Kelola akun Siswa, Guru, dan role Admin.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-300 text-slate-600 px-4 py-2 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 flex items-center gap-2">
            <FileDown size={18} /> Bulk Import (CSV)
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-sm hover:bg-blue-700 flex items-center gap-2">
            <Plus size={18} /> Tambah Manual
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center text-slate-500 font-bold">
        <Users size={48} className="mx-auto text-slate-300 mb-4" />
        <p>Tabel Data Pengguna (CRUD) dengan filter Role / Kelas akan ditampilkan di sini.</p>
        <p className="text-sm mt-2 font-normal">Sesuai dokumen spesifikasi, fitur ini mendukung reset password dan aktivasi massal.</p>
      </div>
    </div>
  );
}
