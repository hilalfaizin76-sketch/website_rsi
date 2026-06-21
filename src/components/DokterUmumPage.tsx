import React from 'react';
import { Home } from 'lucide-react';

interface DokterUmumPageProps {
  onBackToHome: () => void;
}

export default function DokterUmumPage({ onBackToHome }: DokterUmumPageProps) {
  const doctors = [
    'dr. Hj. Sudarmi (Direktur Rumah Sakit Islam Wonosobo)',
    'dr. H. M. Fauzan (Wakil Direktur Medis & Keperawatan RSI Wonosobo – Kepala Bidang Medik & Pelayanan)',
    'dr. Christian Anggoro Catur Wicaksana (Kasi Pelayanan)',
    'dr. Kurnianto Erno Putro (Dokter Umum – Kepala Unit Gawat Darurat RSI Wonosobo)',
    'dr. Mukhammad Agus Ridwan (Dokter Umum – Dokter Ruangan)',
    'dr. Lindu Pranoto (Dokter Umum - Dokter Ruangan)',
    'dr. Zulfikar Rachman (Dokter Umum - Dokter Ruangan)',
    'dr. Tri Jaka Cita Adhar (Dokter Umum - Dokter Ruangan)',
    'dr. Asand Hermawan (Dokter Umum - Dokter Ruangan)'
  ];

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Banner with Mt. Sindoro Background */}
      <div 
        className="relative h-[25vh] sm:h-[30vh] md:h-[35vh] bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `url('/src/assets/images/rsi_building_1781534985338.jpg')`,
          backgroundPosition: 'center 40%'
        }}
      >
        <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
        
        {/* Header Title strictly matching the photo */}
        <div className="relative text-center z-10 px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-white font-extrabold tracking-tight drop-shadow-md">
            Dokter umum
          </h1>
        </div>
      </div>

      {/* Breadcrumb Bar strictly matching the photo structure */}
      <div className="bg-[#EDEDED] border-b border-gray-200 py-3 px-6 shadow-xs">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-2 text-sm font-semibold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
          >
            <Home className="w-4 h-4 text-gray-500" />
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500">Dokter umum</span>
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        <div className="text-gray-700 space-y-6 text-sm sm:text-[15px] leading-relaxed animate-in fade-in duration-200">
          
          <h2 className="text-2xl sm:text-3xl font-black text-[#007D88] border-b border-gray-100 pb-3 uppercase tracking-wide">
            Dokter umum
          </h2>

          <div className="space-y-3.5 pl-2">
            {doctors.map((doctor, index) => (
              <div key={index} className="flex items-start gap-2 group">
                <span className="text-gray-400 font-extrabold flex-shrink-0 mt-0.5">•</span>
                <span className="text-gray-700 font-extrabold group-hover:text-[#007D88] transition-colors">
                  {doctor}
                </span>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
