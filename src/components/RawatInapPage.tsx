import React from 'react';
import { Home } from 'lucide-react';

interface RawatInapPageProps {
  onBackToHome: () => void;
}

export default function RawatInapPage({ onBackToHome }: RawatInapPageProps) {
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
            Rawat Inap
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
          <span className="text-gray-500">Rawat Inap</span>
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        <div className="text-gray-700 space-y-6 text-sm sm:text-[15px] leading-relaxed">
          {/* Bullet 1 */}
          <div className="flex items-start gap-1">
            <span className="text-gray-400 font-extrabold flex-shrink-0 mt-1">•</span>
            <span className="text-gray-700 font-extrabold text-justify">
              Rawat inap merupakan pelayanan kesehatan terhadap pasien yang masuk ke rumah sakit yang menempati tempat tidur perawatan untuk memperoleh pertolongan, keperawatan, rehabilitasi medis, dan pelayanan kesehatan lainnya atas petunjuk dokter rumah sakit. Pasien yang dirawat jalan di RSI Wonosobo mendapatkan rujukan rawat inap bila hasil pemeriksaan rawat jalan atau gawat darurat membutuhkan pemantauan medis terus menerus.
            </span>
          </div>

          {/* Bullet 2 */}
          <div className="flex items-start gap-1">
            <span className="text-gray-400 font-extrabold flex-shrink-0 mt-1">•</span>
            <span className="text-gray-700 font-extrabold text-justify">
              Rumah Sakit Islam Wonosobo memiliki fasilitas Kamar Rawat Inap:
            </span>
          </div>

          {/* Sub BULLETS list exactly formatted matching screenshot */}
          <div className="pl-6 space-y-2">
            <div className="flex items-start gap-1.5 font-extrabold text-gray-700">
              <span className="text-[#007D88]">•</span>
              <span>Kamar Isyraq (VVIP / Super VIP)</span>
            </div>
            <div className="flex items-start gap-1.5 font-extrabold text-gray-700">
              <span className="text-[#007D88]">•</span>
              <span>Kamar Shafa (Kelas I & Kelas II)</span>
            </div>
            <div className="flex items-start gap-1.5 font-extrabold text-gray-700">
              <span className="text-[#007D88]">•</span>
              <span>Kamar Marwah (Kelas III & Kelas Khusus)</span>
            </div>
            <div className="flex items-start gap-1.5 font-extrabold text-gray-700">
              <span className="text-[#007D88]">•</span>
              <span>Ruang ICU & Kamar Bersalin (VK / Ruang Bersalin)</span>
            </div>
            <div className="flex items-start gap-1.5 font-extrabold text-gray-700">
              <span className="text-[#007D88]">•</span>
              <span>Kamar Rawat Isolasi</span>
            </div>
            <div className="flex items-start gap-1.5 font-extrabold text-gray-700">
              <span className="text-[#007D88]">•</span>
              <span>Ruang Bayi / Perinatologi</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
