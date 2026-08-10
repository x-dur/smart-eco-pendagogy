'use client';
import React, { useEffect, useState } from 'react';
import { Activity, Info, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { io, type Socket } from 'socket.io-client';
import GaugeCard from '@/components/charts/GaugeCard';
import { mockSensorData } from '@/mock/seed';

const mockHistoryData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  suhu: 20 + Math.random() * 10,
  kelembaban: 60 + Math.random() * 30,
}));

export default function SensorLingkungan() {
  const [isOnline, setIsOnline] = useState(false);
  const [currentData, setCurrentData] = useState(mockSensorData);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    let socket: Socket | undefined;
    let interval: NodeJS.Timeout | undefined;

    if (process.env.NEXT_PUBLIC_USE_MOCK === 'true') {
      setIsOnline(true);
      interval = setInterval(() => {
        const newTemp = 24 + (Math.random() * 4 - 2);
        const newHum = 75 + (Math.random() * 10 - 5);
        setCurrentData({
          temperature: newTemp,
          humidity: newHum,
          timestamp: new Date().toISOString(),
        });

        if (newTemp > 30 || newHum < 60) {
          setShowAlert(true);
        } else {
          setShowAlert(false);
        }
      }, 3000);
    } else {
      socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000');
      socket.on('connect', () => setIsOnline(true));
      socket.on('disconnect', () => setIsOnline(false));
      socket.on('sensorData', (data) => setCurrentData(data));
    }

    return () => {
      if (interval) clearInterval(interval);
      if (socket) socket.disconnect();
    };
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-nav-green text-white rounded-2xl flex items-center justify-center shadow-md">
            <Activity size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-baloo text-eco-brown m-0">SENSOR LINGKUNGAN SEKOLAH</h1>
            <p className="text-sm font-bold text-gray-500 m-0">Pantau kondisi taman dan kompos kita!</p>
          </div>
        </div>
        <div className={`px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 ${isOnline ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
          {isOnline ? 'SENSOR ONLINE' : 'SENSOR OFFLINE'}
        </div>
      </div>

      {showAlert && (
        <div className="bg-red-100 border-2 border-red-400 text-red-700 px-6 py-4 rounded-2xl flex items-center gap-3 font-bold shadow-sm">
          <AlertTriangle className="shrink-0" />
          <span>Peringatan: Suhu kompos terlalu panas atau terlalu kering! Segera siram dan aduk keranjang Takakura.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GaugeCard title="Suhu Udara" value={currentData.temperature} unit="°C" min={10} max={40} icon="🌡️" />
        <GaugeCard title="Kelembaban" value={currentData.humidity} unit="%" min={0} max={100} icon="💧" />
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
        <h2 className="text-xl font-baloo text-eco-brown mb-6 flex items-center gap-2">
          <Activity className="text-nav-blue" /> TREN 24 JAM
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockHistoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" tick={{ fontSize: 12, fontWeight: 'bold', fill: '#9CA3AF' }} />
              <YAxis yAxisId="left" tick={{ fontSize: 12, fontWeight: 'bold', fill: '#F26D6D' }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fontWeight: 'bold', fill: '#56CCF2' }} />
              <Tooltip contentStyle={{ borderRadius: '16px', fontWeight: 'bold', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Legend wrapperStyle={{ fontWeight: 'bold' }} />
              <Line yAxisId="left" type="monotone" dataKey="suhu" name="Suhu (°C)" stroke="#F26D6D" strokeWidth={3} dot={false} />
              <Line yAxisId="right" type="monotone" dataKey="kelembaban" name="Kelembaban (%)" stroke="#56CCF2" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-eco-sky/30 p-6 rounded-3xl border-2 border-eco-sky flex gap-4">
        <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm text-nav-blue">
          <Info size={24} />
        </div>
        <div>
          <h3 className="font-baloo text-lg text-eco-brown mb-1">Dampak pada Ekosistem</h3>
          <p className="text-sm font-bold text-gray-600">
            Suhu ideal untuk pembuatan kompos Takakura adalah antara 25°C hingga 35°C. Jika terlalu panas, mikroba baik bisa mati. Jika terlalu dingin, proses penguraian akan sangat lambat.
          </p>
        </div>
      </div>
    </div>
  );
}
