'use client';
import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import ContentCard from '@/components/cards/ContentCard';
import { mockContents } from '@/mock/seed';

export default function PustakaAlam() {
  const [activeTab, setActiveTab] = useState('semua');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'semua', label: 'Semua' },
    { id: 'komik', label: 'Komik' },
    { id: 'video', label: 'Video' },
    { id: 'modul', label: 'Modul 3R' },
  ];

  const filteredContents = mockContents.filter((c) => {
    const matchTab =
      activeTab === 'semua' ||
      (activeTab === 'modul' && (c.topic === 'Sampah' || c.title.includes('Takakura'))) ||
      c.type === activeTab;
    const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-soft border-2 border-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="w-14 h-14 bg-nav-yellow text-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
              <BookOpen size={32} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-baloo text-eco-brown m-0 leading-tight">Pustaka Alam</h1>
              <p className="text-sm md:text-base font-bold text-gray-500 m-0">Baca komik dan tonton video seru!</p>
            </div>
          </div>

          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Cari judul..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-full border-2 border-gray-100 font-bold text-sm focus:border-nav-yellow focus:ring-0"
            />
            <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar border-b-2 border-gray-100 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                activeTab === tab.id ? 'bg-nav-yellow text-eco-brown shadow-md' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredContents.map((content) => (
          <ContentCard
            key={content.id}
            content={content}
            onClick={() => alert(`Navigasi ke viewer: /siswa/pustaka/${content.id}\n(Implementasi epub.js atau video.js ada di halaman detail konten)`)}
          />
        ))}
        {filteredContents.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 font-bold">Konten tidak ditemukan.</div>
        )}
      </div>
    </div>
  );
}
