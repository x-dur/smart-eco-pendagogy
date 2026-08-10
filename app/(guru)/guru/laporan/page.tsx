 'use client';
 import React, { useState } from 'react';
 import { FileBarChart, Download, FileText, Calendar, Filter } from 'lucide-react';

 export default function LaporanGuru() {
   const [reportType, setReportType] = useState('literasi');

   const reportOptions = [
     { id: 'literasi', label: 'Kemajuan Literasi (Pre/Post Test)' },
     { id: 'jurnal', label: 'Aktivitas Jurnal Refleksi' },
     { id: 'misi', label: 'Penyelesaian Misi PBL' },
     { id: 'behavior', label: 'Behavior Tracking (Pembiasaan)' },
   ];

   const handleExport = (format: 'pdf' | 'excel') => {
     alert(`Mengekspor laporan "${reportOptions.find((r) => r.id === reportType)?.label}" dalam format ${format.toUpperCase()}...`);
   };

   return (
     <div className="space-y-6 animate-in slide-in-from-right duration-500">
       <div className="flex items-center gap-4 bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
         <div className="w-14 h-14 bg-nav-green text-white rounded-2xl flex items-center justify-center shadow-md">
           <FileBarChart size={32} />
         </div>
         <div>
           <h1 className="text-3xl font-baloo text-eco-brown m-0">Laporan & Analitik</h1>
           <p className="text-sm font-bold text-gray-500 m-0">Buat rekap nilai dan unduh laporan aktivitas kelas.</p>
         </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="md:col-span-1 bg-white p-6 rounded-3xl shadow-soft border-2 border-white space-y-5">
           <h2 className="text-lg font-baloo text-eco-brown flex items-center gap-2 border-b-2 border-gray-100 pb-3">
             <Filter size={20} className="text-nav-blue" /> Parameter Laporan
           </h2>

           <div>
             <label className="block text-sm font-bold text-gray-600 mb-2">Pilih Jenis Laporan</label>
             <div className="space-y-2">
               {reportOptions.map((opt) => (
                 <label
                   key={opt.id}
                   className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                     reportType === opt.id
                       ? 'border-nav-green bg-nav-green/10 text-green-800'
                       : 'border-gray-100 bg-gray-50 text-gray-600'
                   }`}
                 >
                   <input
                     type="radio"
                     name="reportType"
                     value={opt.id}
                     checked={reportType === opt.id}
                     onChange={(e) => setReportType(e.target.value)}
                     className="text-nav-green focus:ring-0 w-4 h-4"
                   />
                   <span className="font-bold text-sm">{opt.label}</span>
                 </label>
               ))}
             </div>
           </div>

           <div>
             <label className="block text-sm font-bold text-gray-600 mb-2 flex items-center gap-2">
               <Calendar size={16} /> Rentang Waktu
             </label>
             <div className="grid grid-cols-2 gap-2">
               <input type="date" className="w-full p-2.5 rounded-xl border-2 border-gray-200 font-bold text-xs text-gray-600 focus:border-nav-green" />
               <input type="date" className="w-full p-2.5 rounded-xl border-2 border-gray-200 font-bold text-xs text-gray-600 focus:border-nav-green" />
             </div>
           </div>

           <div>
             <label className="block text-sm font-bold text-gray-600 mb-2">Kelas / Fase</label>
             <select className="w-full p-3 rounded-xl border-2 border-gray-200 font-bold text-gray-600">
               <option>Fase B - Kelas 3</option>
               <option>Fase A - Kelas 1 & 2</option>
             </select>
           </div>
         </div>

         <div className="md:col-span-2 bg-white p-6 rounded-3xl shadow-soft border-2 border-white flex flex-col">
           <h2 className="text-lg font-baloo text-eco-brown flex items-center gap-2 border-b-2 border-gray-100 pb-3 mb-4">
             <FileText size={20} className="text-nav-orange" /> Pratinjau Laporan
           </h2>

           <div className="flex-1 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-center p-8 mb-6">
             <FileBarChart size={48} className="text-gray-300 mb-3" />
            <h3 className="font-bold text-gray-600">Laporan &quot;{reportOptions.find((r) => r.id === reportType)?.label}&quot; siap diunduh.</h3>
             <p className="text-sm font-bold text-gray-400 mt-1 max-w-sm">
               Laporan ini mencakup data 32 siswa. Format PDF cocok untuk dicetak, Format Excel cocok untuk diolah kembali.
             </p>
           </div>

           <div className="grid grid-cols-2 gap-4 mt-auto">
             <button
               onClick={() => handleExport('pdf')}
               className="py-4 bg-red-50 text-red-600 border-2 border-red-200 rounded-2xl font-bold font-baloo text-lg shadow-sm hover:bg-red-100 flex items-center justify-center gap-2 transition-colors"
             >
               <FileText size={24} /> Ekspor PDF
             </button>
             <button
               onClick={() => handleExport('excel')}
               className="py-4 bg-green-50 text-green-700 border-2 border-green-200 rounded-2xl font-bold font-baloo text-lg shadow-sm hover:bg-green-100 flex items-center justify-center gap-2 transition-colors"
             >
               <Download size={24} /> Ekspor Excel
             </button>
           </div>
         </div>
       </div>
     </div>
   );
 }