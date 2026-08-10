'use client';
import React, { useState, useEffect } from 'react';
import { BrainCircuit, Clock, CheckCircle } from 'lucide-react';
import Mascot from '@/components/mascots/Mascot';

const questions = [
  { id: 1, text: 'Sampah plastik termasuk jenis sampah apa?', options: ['Organik', 'Anorganik', 'B3', 'Residu'], answer: 'Anorganik' },
  { id: 2, text: 'Suhu ideal untuk membuat kompos Takakura adalah...', options: ['10-15°C', '25-35°C', '40-50°C', '60-70°C'], answer: '25-35°C' },
];

export default function KuisSiswa() {
  const [status, setStatus] = useState<'start' | 'playing' | 'finish'>('start');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (status === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setStatus('finish');
    }
    return () => clearInterval(timer);
  }, [status, timeLeft]);

  const handleSelectAnswer = (ans: string) => {
    const newAns = [...answers];
    newAns[currentQ] = ans;
    setAnswers(newAns);
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1);
    } else {
      setStatus('finish');
    }
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((ans, idx) => {
      if (ans === questions[idx].answer) correct += 1;
    });
    return Math.round((correct / questions.length) * 100);
  };

  if (status === 'start') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-nav-purple text-white rounded-3xl flex items-center justify-center shadow-lg mb-6 rotate-12">
          <BrainCircuit size={48} />
        </div>
        <h1 className="text-3xl font-baloo text-eco-brown mb-4">Uji Pengetahuanmu!</h1>
        <p className="font-bold text-gray-500 max-w-md mb-8">
          Kerjakan Kuis Post-Test Topik &quot;Sampah&quot;. Pastikan kamu sudah membaca modul 3R. Nilai KKM adalah 70.
        </p>
        <button
          onClick={() => setStatus('playing')}
          className="bg-nav-purple text-white font-baloo font-bold text-xl py-4 px-12 rounded-full shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all"
        >
          Mulai Kuis Sekarang
        </button>
      </div>
    );
  }

  if (status === 'finish') {
    const score = calculateScore();
    const isPassed = score >= 70;
    return (
      <div className="bg-white p-12 rounded-3xl shadow-soft text-center max-w-md mx-auto animate-in zoom-in">
        <Mascot type="burung-hantu" className="text-7xl mb-4" />
        <h2 className="text-3xl font-baloo text-eco-brown mb-2">Kuis Selesai!</h2>
        <div className="text-6xl font-baloo font-bold mb-4" style={{ color: isPassed ? '#6FCF97' : '#F26D6D' }}>
          {score}
        </div>
        <p className="font-bold text-gray-500 mb-6">
          {isPassed ? 'Hebat! Kamu berhasil melampaui nilai KKM.' : 'Jangan menyerah! Coba baca kembali materi di Pustaka dan ulangi lagi.'}
        </p>
        <button onClick={() => window.location.reload()} className="bg-gray-100 text-gray-600 font-bold py-3 px-6 rounded-full hover:bg-gray-200">
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-white">
        <span className="font-bold text-gray-500">Soal {currentQ + 1} dari {questions.length}</span>
        <div className="flex items-center gap-2 text-nav-red font-bold">
          <Clock size={20} />
          <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-soft border-2 border-white">
        <h2 className="text-xl md:text-2xl font-bold text-eco-brown mb-8 leading-relaxed">{questions[currentQ].text}</h2>
        <div className="space-y-4">
          {questions[currentQ].options.map((opt, idx) => {
            const isSelected = answers[currentQ] === opt;
            return (
              <button
                key={idx}
                onClick={() => handleSelectAnswer(opt)}
                className={`w-full text-left p-4 rounded-xl border-2 font-bold transition-all flex justify-between items-center ${
                  isSelected ? 'border-nav-purple bg-nav-purple/10 text-nav-purple' : 'border-gray-100 bg-gray-50 hover:border-gray-300 text-gray-600'
                }`}
              >
                {opt}
                {isSelected && <CheckCircle size={20} />}
              </button>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t-2 border-gray-100 flex justify-end">
          <button
            disabled={!answers[currentQ]}
            onClick={nextQuestion}
            className="bg-nav-blue text-white font-baloo font-bold py-3 px-8 rounded-full shadow-md hover:-translate-y-1 transition-all disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {currentQ === questions.length - 1 ? 'Selesai & Kumpulkan' : 'Selanjutnya'}
          </button>
        </div>
      </div>
    </div>
  );
}
