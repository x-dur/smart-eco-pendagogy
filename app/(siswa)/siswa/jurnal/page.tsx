'use client';
import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { BookHeart, MessageSquare, Calendar } from 'lucide-react';
import { mockJournals } from '@/mock/seed';
import Mascot from '@/components/mascots/Mascot';

const journalSchema = z.object({
  title: z.string().min(5, { message: 'Judul minimal 5 karakter' }),
  category: z.string().min(1, { message: 'Pilih kategori aktivitas' }),
  content: z.string().min(10, { message: 'Cerita minimal 10 karakter' }),
  mood: z.enum(['senang', 'netral', 'sedih', 'antusias'], { required_error: 'Pilih perasaanmu' }),
});

type JournalFormValues = z.infer<typeof journalSchema>;

const moods = [
  { value: 'senang', emoji: '??', label: 'Senang' },
  { value: 'antusias', emoji: '??', label: 'Antusias' },
  { value: 'netral', emoji: '??', label: 'Biasa' },
  { value: 'sedih', emoji: '??', label: 'Sedih' },
];

const categories = ['Kerja Kelompok', 'Observasi Sensor', 'Membaca Komik', 'Menonton Video', 'Lainnya'];

export default function JurnalRefleksi() {
  const [journals, setJournals] = useState(mockJournals);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<JournalFormValues>({
    resolver: zodResolver(journalSchema),
  });

  const onSubmit = (data: JournalFormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      const newJournal = {
        id: `J${Date.now()}`,
        date: new Date().toISOString(),
        ...data,
      };
      setJournals((current) => [newJournal, ...current]);
      reset();
      setIsSubmitting(false);
      alert('Jurnal berhasil disimpan!');
    }, 1000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-8 duration-500">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-soft border-2 border-white relative overflow-hidden">
          <div className="absolute top-4 right-4 opacity-20">
            <Mascot type="tupai" className="text-7xl" />
          </div>
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-12 h-12 bg-nav-blue text-white rounded-2xl flex items-center justify-center shadow-md">
              <BookHeart size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-baloo text-eco-brown m-0">Tulis Jurnal Hari Ini</h1>
              <p className="text-sm font-bold text-gray-500 m-0">Bagaimana petualangan lingkunganmu?</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-1">Aktivitas</label>
                <select
                  {...register('category')}
                  className="w-full p-3 rounded-xl border-2 border-gray-100 font-bold text-gray-700 focus:border-nav-blue focus:ring-0 bg-white"
                >
                  <option value="">Pilih...</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.category && <span className="text-xs text-red-500 font-bold">{errors.category.message}</span>}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-1">Judul Cerita</label>
                <input
                  type="text"
                  {...register('title')}
                  placeholder="Misal: Serunya membuat kompos"
                  className="w-full p-3 rounded-xl border-2 border-gray-100 font-bold text-gray-700 focus:border-nav-blue focus:ring-0"
                />
                {errors.title && <span className="text-xs text-red-500 font-bold">{errors.title.message}</span>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1">Ceritakan Pengalamanmu</label>
              <textarea
                {...register('content')}
                className="w-full p-4 rounded-2xl border-2 border-gray-100 font-bold text-gray-700 focus:border-nav-blue focus:ring-0 h-32 resize-none"
                placeholder="Apa yang kamu pelajari hari ini? Apa yang membuatmu senang atau kesulitan?"
              />
              {errors.content && <span className="text-xs text-red-500 font-bold">{errors.content.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">Bagaimana perasaanmu?</label>
              <Controller
                name="mood"
                control={control}
                render={({ field }) => (
                  <div className="flex gap-4">
                    {moods.map((m) => (
                      <button
                        key={m.value}
                        type="button"
                        onClick={() => field.onChange(m.value)}
                        className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all ${
                          field.value === m.value ? 'bg-nav-blue text-white shadow-md scale-110' : 'bg-gray-50 text-gray-500 hover:bg-gray-100 grayscale hover:grayscale-0'
                        }`}
                      >
                        <span className="text-3xl mb-1">{m.emoji}</span>
                        <span className="text-xs font-bold">{m.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              />
              {errors.mood && <span className="text-xs text-red-500 font-bold mt-1 block">{errors.mood.message}</span>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-nav-blue to-[#9B51E0] text-white font-baloo font-bold text-lg rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Jurnal'}
            </button>
          </form>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-baloo text-eco-brown flex items-center gap-2">
          <Calendar className="text-nav-purple" /> Riwayat Refleksi
        </h2>

        <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
          {journals.map((journal) => (
            <div key={journal.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-nav-blue text-white text-sm shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                {moods.find((m) => m.value === journal.mood)?.emoji}
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{journal.category}</span>
                  <time className="text-[10px] font-bold text-gray-400">
                    {new Date(journal.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                  </time>
                </div>
                <h4 className="font-baloo text-eco-brown text-sm leading-tight mb-2">{journal.title}</h4>
                <p className="text-xs font-bold text-gray-500 line-clamp-2 mb-2">{journal.content}</p>

                {journal.teacherComment && (
                  <div className="mt-2 pt-2 border-t border-dashed border-gray-200">
                    <div className="flex items-start gap-1">
                      <MessageSquare size={12} className="text-nav-orange mt-0.5" />
                      <p className="text-[10px] font-bold text-nav-orange italic">&ldquo; {journal.teacherComment} &rdquo; - Guru</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
