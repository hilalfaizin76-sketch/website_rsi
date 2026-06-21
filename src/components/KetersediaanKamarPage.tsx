import React from 'react';
import { Home, Hotel, CheckCircle, HelpCircle, Phone, ArrowUpRight } from 'lucide-react';

interface KetersediaanKamarPageProps {
  onBackToHome: () => void;
  onNavigateToBooking: () => void;
}

export default function KetersediaanKamarPage({ onBackToHome, onNavigateToBooking }: KetersediaanKamarPageProps) {
  const rooms = [
    { name: 'Kamar Isyraq (Kelas VVIP)', total: 6, filled: 3, available: 3, gender: 'Pria & Wanita', price: 'Rp 750.000 / hari' },
    { name: 'Kamar Shafa (Kelas I)', total: 16, filled: 12, available: 4, gender: 'Pria & Wanita', price: 'Rp 350.000 / hari' },
    { name: 'Kamar Marwah (Kelas II)', total: 24, filled: 19, available: 5, gender: 'Terpisah', price: 'Rp 250.000 / hari' },
    { name: 'Kamar Marwah (Kelas III)', total: 40, filled: 38, available: 2, gender: 'Terpisah', price: 'Rp 150.000 / hari' },
    { name: 'Ruang Intensive (ICU)', total: 8, filled: 7, available: 1, gender: 'Umum', price: 'Rp 850.000 / hari' },
    { name: 'Kamar Isolasi Negatif', total: 6, filled: 2, available: 4, gender: 'Isolasi', price: 'Rp 450.000 / hari' },
    { name: 'Ruang Bayi Perinatologi', total: 10, filled: 4, available: 6, gender: 'Khusus Bayi', price: 'Rp 300.000 / hari' }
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
            Ketersediaan Kamar
          </h1>
        </div>
      </div>

      {/* Breadcrumb Bar strictly matching the photo structure */}
      <div className="bg-[#EDEDED] border-b border-gray-200 py-3 px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm font-semibold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
          >
            <Home className="w-4 h-4 text-gray-500" />
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500 uppercase tracking-wide text-xs">Ketersediaan kamar</span>
        </div>
      </div>

      {/* Main Grid content mimicking user photos */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xl sm:text-2xl font-black text-[#007D88] uppercase tracking-wide">Informasi Tempat Tidur (Bed)</h2>
          <p className="text-xs sm:text-sm text-gray-400 font-bold mt-1.5 leading-relaxed">
            Status ketersediaan ranjang tempat tidur rawat inap di RSI Wonosobo yang dikoordinasikan secara berkala dengan Sistem BPJS Kesehatan dan JKN Mobile.
          </p>
        </div>

        {/* Live Table wrapper */}
        <div className="bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-xs">
          
          {/* Header Banner inside table */}
          <div className="bg-gradient-to-r from-[#007D88] to-[#0E6C75] p-4 text-white flex justify-between items-center px-6">
            <div className="flex items-center gap-2">
              <Hotel className="w-5 h-5 text-white shrink-0" />
              <span className="text-xs sm:text-sm font-black uppercase tracking-wider">Live Bed Occupancy Status</span>
            </div>
            <span className="text-[10px] sm:text-xs font-black text-[#79D227] bg-white/15 px-2.5 py-1 rounded-lg uppercase tracking-wide">
              Update: Real-Time
            </span>
          </div>

          {/* Desktop & Mobile Table View */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] sm:text-xs font-black text-gray-400 uppercase tracking-wider">
                  <th className="py-4 px-6">Nama Ruang / Kelas</th>
                  <th className="py-4 px-4 text-center">Ranjang Total</th>
                  <th className="py-4 px-4 text-center">Terisi</th>
                  <th className="py-4 px-4 text-center">Tersedia (Kosong)</th>
                  <th className="py-4 px-4 text-center">Ket. Pasien</th>
                  <th className="py-4 px-6 text-right">Tarif Indikatif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {rooms.map((room, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-extrabold text-gray-700">{room.name}</td>
                    <td className="py-4 px-4 text-center font-mono font-bold text-gray-400">{room.total}</td>
                    <td className="py-4 px-4 text-center font-mono font-bold text-red-500">{room.filled}</td>
                    <td className="py-4 px-4 text-center font-mono">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-black flex items-center justify-center w-24 mx-auto ${
                        room.available > 2 
                          ? 'bg-emerald-50 text-emerald-700' 
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {room.available} Bed
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center text-xs text-gray-400 font-semibold">{room.gender}</td>
                    <td className="py-4 px-6 text-right font-black text-[#007D88]">{room.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Bottom Info Panel */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FAFDFD] border border-[#007D88]/20 p-6 rounded-2xl flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#007D88] flex items-center justify-center shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-black text-[#036B73] uppercase tracking-tight">Butuh Reservasi Kamar?</h4>
              <p className="text-xs sm:text-[13px] text-gray-500 font-semibold leading-relaxed text-justify">
                Pasien rujukan dokter spesialis dapat dengan mudah melakukan koordinasi registrasi kamar rawat inap melalui tim booking online kami atau via Mobile JKN.
              </p>
              <button 
                onClick={onNavigateToBooking}
                className="inline-flex items-center gap-1 text-xs font-black text-[#007D88] hover:text-[#79D227] hover:underline pt-2 cursor-pointer"
              >
                Booking Online via JOS <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-[#FAFDFD] border border-[#007D88]/20 p-6 rounded-2xl flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#007D88] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-black text-[#036B73] uppercase tracking-tight">Kontak Admisi 24 Jam</h4>
              <p className="text-xs sm:text-[13px] text-gray-500 font-semibold leading-relaxed text-justify">
                Untuk menanyakan ketersediaan tempat tidur khusus isolasi atau ICU secara instan, Anda dapat menghubungi meja admisi di nomor telepon internal (<span className="text-emerald-600 font-black">0286-321568</span>).
              </p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
