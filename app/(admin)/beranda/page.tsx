 'use client';
 import React from 'react';
 import { Users, Server, Database, ActivitySquare, ShieldCheck, AlertTriangle } from 'lucide-react';
 import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

 const mockSystemData = [
   { day: 'Sen', req: 1200 },
   { day: 'Sel', req: 1900 },
   { day: 'Rab', req: 1500 },
   { day: 'Kam', req: 2200 },
   { day: 'Jum', req: 2800 },
   { day: 'Sab', req: 900 },
   { day: 'Min', req: 700 },
 ];

 export default function AdminBeranda() {
   return (
     <div className="space-y-6 animate-in fade-in">
       <div className="flex justify-between items-center mb-2">
         <div>
           <h1 className="text-3xl font-baloo text-slate-800 m-0">Ringkasan Sistem</h1>
           <p className="text-sm font-bold text-slate-500">Pantau kesehatan dan penggunaan platform.</p>
         </div>
         <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 border border-green-200">
           <ShieldCheck size={18} /> Sistem Normal
         </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         {[
           { title: 'Total Pengguna Aktif', value: '842', sub: 'Siswa & Guru', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
           { title: 'Penyimpanan Pustaka', value: '4.2 GB', sub: 'Dari 10 GB', icon: Database, color: 'text-purple-500', bg: 'bg-purple-50' },
           { title: 'Konten Edukasi', value: '156', sub: 'Video, Komik, Modul', icon: Server, color: 'text-orange-500', bg: 'bg-orange-50' },
           { title: 'Sensor Aktif', value: '2 / 2', sub: 'Real-time WebSocket', icon: ActivitySquare, color: 'text-green-500', bg: 'bg-green-50' },
         ].map((stat, idx) => (
           <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
             <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center`}>
               <stat.icon size={28} />
             </div>
             <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{stat.title}</p>
               <h3 className="text-2xl font-baloo text-slate-800 leading-tight">{stat.value}</h3>
               <p className="text-xs font-bold text-slate-500 mt-1">{stat.sub}</p>
             </div>
           </div>
         ))}
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
           <h2 className="text-lg font-bold text-slate-700 mb-6">Trafik API (7 Hari Terakhir)</h2>
           <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={mockSystemData}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                 <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 'bold' }} />
                 <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 'bold' }} />
                 <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                 <Line type="monotone" dataKey="req" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
               </LineChart>
             </ResponsiveContainer>
           </div>
         </div>

         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
           <h2 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
             <AlertTriangle className="text-amber-500" size={20} /> Log Sistem Terbaru
           </h2>
           <div className="space-y-4 flex-1 overflow-y-auto">
             <div className="border-l-4 border-amber-400 pl-3">
               <p className="text-xs font-bold text-slate-400 mb-1">10 Ags 2026, 08:30</p>
               <p className="text-sm font-bold text-slate-700">Peringatan: API Polling fallback aktif. WebSocket connection drop sementara.</p>
             </div>
             <div className="border-l-4 border-green-400 pl-3">
               <p className="text-xs font-bold text-slate-400 mb-1">09 Ags 2026, 14:00</p>
               <p className="text-sm font-bold text-slate-700">Berhasil melakukan Bulk Import 32 Siswa (Kelas 3 Fase B).</p>
             </div>
             <div className="border-l-4 border-blue-400 pl-3">
               <p className="text-xs font-bold text-slate-400 mb-1">08 Ags 2026, 09:15</p>
              <p className="text-sm font-bold text-slate-700">Modul baru &quot;Takakura Lanjutan&quot; diunggah oleh Admin.</p>
             </div>
           </div>
           <button className="w-full mt-4 py-2 bg-slate-50 border border-slate-200 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-100 transition-colors">
             Lihat Semua Log
           </button>
         </div>
       </div>
     </div>
   );
 }