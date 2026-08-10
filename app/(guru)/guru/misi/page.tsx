 'use client';
 import React, { useState } from 'react';
 import { Target, Plus, Clock, Edit, Users } from 'lucide-react';
 import { mockMissions } from '@/mock/seed';
 import MissionCard from '@/components/cards/MissionCard';

 const mockSubmissions = [
   { id: 'SUB1', missionId: 'M1', missionTitle: 'Detektif Sampah Sekolah', studentName: 'Kelompok Bima', date: '10 Ags 2026', fileUrl: '#', status: 'menunggu' },
   { id: 'SUB2', missionId: 'M2', missionTitle: 'Pembuat Kompos Takakura', studentName: 'Kelompok Aulia', date: '09 Ags 2026', fileUrl: '#', status: 'dinilai', score: 95 },
 ];

 export default function ManajemenMisiGuru() {
   const [activeTab, setActiveTab] = useState<'daftar' | 'penilaian'>('daftar');
   const [showModal, setShowModal] = useState(false);

   return (
     <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
         <div>
           <h1 className="text-3xl font-baloo text-eco-brown m-0">Manajemen Misi Ekologi</h1>
           <p className="text-gray-500 font-bold mt-1">Buat proyek baru dan nilai hasil kerja kelompok siswa.</p>
         </div>
         <button
           onClick={() => setShowModal(true)}
           className="bg-nav-orange hover:bg-orange-500 text-white px-5 py-3 rounded-2xl font-bold shadow-md flex items-center gap-2 transition-all"
         >
           <Plus size={20} /> Buat Misi Baru
         </button>
       </div>

       <div className="bg-white rounded-3xl shadow-soft border-2 border-white overflow-hidden">
         <div className="flex border-b-2 border-gray-100 bg-gray-50/50">
           <button
             onClick={() => setActiveTab('daftar')}
             className={`flex-1 py-4 text-center font-bold font-baloo text-lg border-b-4 transition-colors ${activeTab === 'daftar' ? 'border-nav-orange text-nav-orange bg-white' : 'border-transparent text-gray-500 hover:bg-gray-100'}`}
           >
             Daftar Misi Aktif
           </button>
           <button
             onClick={() => setActiveTab('penilaian')}
             className={`flex-1 py-4 text-center font-bold font-baloo text-lg border-b-4 transition-colors relative ${activeTab === 'penilaian' ? 'border-nav-green text-nav-green bg-white' : 'border-transparent text-gray-500 hover:bg-gray-100'}`}
           >
             Menunggu Penilaian
             <span className="absolute top-3 right-1/4 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">1</span>
           </button>
         </div>

         <div className="p-6 md:p-8">
           {activeTab === 'daftar' && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {mockMissions.map((mission) => (
                 <div key={mission.id} className="relative group">
                   <MissionCard mission={mission} />
                   <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                     <button className="p-2 bg-white text-nav-blue rounded-xl shadow-md border border-gray-100 hover:bg-nav-blue hover:text-white">
                       <Edit size={16} />
                     </button>
                   </div>
                 </div>
               ))}
             </div>
           )}

           {activeTab === 'penilaian' && (
             <div className="space-y-4">
               {mockSubmissions.map((sub) => (
                 <div key={sub.id} className="border-2 border-gray-100 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50 hover:bg-white transition-colors">
                   <div>
                     <span className="text-xs font-bold bg-eco-sky text-nav-blue px-2 py-1 rounded-md">{sub.missionTitle}</span>
                     <h3 className="font-baloo text-lg text-eco-brown mt-2 flex items-center gap-2">
                       <Users size={18} className="text-gray-400" /> {sub.studentName}
                     </h3>
                     <span className="text-sm font-bold text-gray-500 flex items-center gap-1 mt-1">
                       <Clock size={14} /> Dikumpulkan: {sub.date}
                     </span>
                   </div>

                   {sub.status === 'menunggu' ? (
                     <div className="flex items-center gap-3 w-full md:w-auto">
                       <button className="flex-1 md:flex-none px-4 py-2 bg-white border-2 border-gray-200 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-50">
                         Lihat Bukti Foto
                       </button>
                       <button className="flex-1 md:flex-none px-4 py-2 bg-nav-green text-white border-2 border-nav-green rounded-xl font-bold text-sm shadow-sm hover:bg-green-600">
                         Beri Nilai
                       </button>
                     </div>
                   ) : (
                     <div className="bg-nav-green/10 border-2 border-nav-green px-6 py-2 rounded-xl text-center">
                       <span className="block text-xs font-bold text-nav-green uppercase">Nilai</span>
                       <span className="font-baloo text-2xl text-nav-green leading-none">{sub.score}</span>
                     </div>
                   )}
                 </div>
               ))}
             </div>
           )}
         </div>
       </div>

       {showModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
           <div className="bg-white rounded-3xl w-full max-w-2xl relative z-10 max-h-[90vh] flex flex-col shadow-2xl border-4 border-eco-card">
             <div className="p-6 border-b-2 border-gray-100 flex justify-between items-center">
               <h2 className="text-2xl font-baloo text-eco-brown">Buat Misi Baru</h2>
               <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-red-500 font-bold">Tutup</button>
             </div>
             <div className="p-6 overflow-y-auto space-y-4 font-bold text-gray-600">
               <div>
                 <label className="block mb-1 text-sm">Judul Misi</label>
                 <input type="text" className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-nav-orange focus:ring-0" placeholder="Contoh: Operasi Semut Taman" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block mb-1 text-sm">Topik</label>
                   <select className="w-full p-3 rounded-xl border-2 border-gray-200">
                     <option>Sampah</option>
                     <option>Kebersihan</option>
                     <option>Flora & Fauna</option>
                   </select>
                 </div>
                 <div>
                   <label className="block mb-1 text-sm">Poin Reward</label>
                   <input type="number" className="w-full p-3 rounded-xl border-2 border-gray-200" placeholder="100" />
                 </div>
               </div>
               <div>
                 <label className="block mb-1 text-sm">Deskripsi & Instruksi</label>
                 <textarea className="w-full p-3 rounded-xl border-2 border-gray-200 h-24" placeholder="Langkah-langkah pengerjaan..." />
               </div>
               <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border-2 border-gray-100">
                 <input type="checkbox" className="w-5 h-5 rounded text-nav-orange focus:ring-0" id="group_task" />
                 <label htmlFor="group_task" className="text-sm">Jadikan Tugas Kelompok (Maks 5 Orang)</label>
               </div>
             </div>
             <div className="p-6 border-t-2 border-gray-100 bg-gray-50 rounded-b-3xl flex justify-end">
               <button className="bg-nav-orange text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-orange-500" onClick={() => setShowModal(false)}>
                 Simpan Misi
               </button>
             </div>
           </div>
         </div>
       )}
     </div>
   );
 }