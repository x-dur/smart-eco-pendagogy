'use client';
import React, { useState } from 'react';
import { Plus, Search, Filter, Edit, Trash2, UploadCloud, Video, BookOpen, FileText } from 'lucide-react';
import { mockContents } from '@/mock/seed';

export default function ManajemenKontenAdmin() {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [activeTab, setActiveTab] = useState('semua');

  const getIcon = (type: string) => {
    switch(type) {
      case 'video': return <Video size={16} className="text-orange-500" />;
      case 'komik': return <BookOpen size={16} className="text-purple-500" />;
      default: return <FileText size={16} className="text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-baloo text-slate-800 m-0">Manajemen Konten</h1>
          <p className="text-sm font-bold text-slate-500">Unggah dan kelola video, komik (EPUB), dan modul pembelajaran.</p>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-sm flex items-center gap-2 transition-colors"
        >
          <UploadCloud size={20} /> Unggah Konten Baru
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row justify-between gap-4 bg-slate-50">
          <div className="flex gap-2">
            {['semua', 'video', 'komik', 'modul'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-colors ${activeTab === tab ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-200'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Cari judul..." 
              className="w-full md:w-64 pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-sm font-bold focus:border-blue-500 focus:ring-0"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <th className="p-4 font-bold">Judul Konten</th>
                <th className="p-4 font-bold">Tipe & Format</th>
                <th className="p-4 font-bold">Fase & Topik</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {mockContents.map((content) => (
                <tr key={content.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-4">
                    <div className="font-bold text-slate-700">{content.title}</div>
                    <div className="text-xs text-slate-400 mt-1">{content.isLocalContent ? '📍 Konten Lokal Kota Batu' : ''}</div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-md font-bold text-slate-600 capitalize">
                      {getIcon(content.type)} {content.type}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-slate-600">
                    {content.phase} • {content.topic}
                  </td>
                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Published</span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-md transition-colors"><Edit size={16} /></button>
                    <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors ml-1"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Unggah Konten */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowUploadModal(false)} />
          <div className="bg-white rounded-2xl w-full max-w-3xl relative z-10 max-h-[90vh] flex flex-col shadow-xl">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-baloo text-slate-800">Form Unggah Konten Baru</h2>
              <button onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-red-500">Batal</button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-5 font-bold text-slate-600 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block mb-1.5">Judul Konten</label>
                  <input type="text" className="w-full p-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-0" />
                </div>
                <div>
                  <label className="block mb-1.5">Tipe Konten</label>
                  <select className="w-full p-2.5 rounded-lg border border-slate-300">
                    <option value="video">Video Interaktif (MP4)</option>
                    <option value="komik">Komik Digital (EPUB)</option>
                    <option value="modul">Modul Bacaan (PDF)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1.5">File Utama (MP4, EPUB, PDF)</label>
                <div className="w-full h-24 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
                  <UploadCloud size={24} className="text-slate-400 mb-2" />
                  <span className="text-slate-500">Klik atau seret file ke sini</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block mb-1.5">Fase Sasaran</label>
                  <select className="w-full p-2.5 rounded-lg border border-slate-300">
                    <option>Fase A (Kelas 1-3)</option>
                    <option>Fase B (Kelas 4-6)</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1.5">Kategori Topik</label>
                  <select className="w-full p-2.5 rounded-lg border border-slate-300">
                    <option>Sampah</option>
                    <option>Ekosistem</option>
                    <option>Kebersihan</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1.5">Durasi / Panjang</label>
                  <input type="text" placeholder="Mis: 15 Menit / 10 Eps" className="w-full p-2.5 rounded-lg border border-slate-300" />
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-700">
                <input type="checkbox" id="local_content" className="rounded text-blue-600 focus:ring-0 w-4 h-4" />
                <label htmlFor="local_content">Tandai sebagai Muatan Lokal Kota Batu (FR-02)</label>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end">
              <button 
                onClick={() => setShowUploadModal(false)}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm hover:bg-blue-700"
              >
                Unggah & Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
