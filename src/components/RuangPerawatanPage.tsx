import React from 'react';
import { Home, ChevronRight, Phone, Clock, Calendar, Check } from 'lucide-react';

interface RuangPerawatanPageProps {
  onBackToHome: () => void;
  onNavigate: (page: 'gawat_darurat' | 'rawat_jalan' | 'rawat_inap' | 'jam_kunjung') => void;
}

export default function RuangPerawatanPage({ onBackToHome, onNavigate }: RuangPerawatanPageProps) {
  const wards = [
    {
      id: 1,
      badge: 'Kamar Isyraq (VVIP)',
      title: 'Kamar Rawat Inap Isyraq (Kelas VVIP)',
      desc: 'Satu kamar dengan 1 tempat tidur utama, AC otomatis, TV LED besar, kulkas pribadi, sofa nyaman untuk penunggu, lemari pembantu pakaian, meja makan pasien, kamar mandi dalam premium dengan air hangat, ketenangan ekstra jauh dari kebisingan.',
      capacity: 'Kapasitas: 1 Bed Utama',
    },
    {
      id: 2,
      badge: 'Kamar Shafa (Kelas I)',
      title: 'Kamar Rawat Inap Shafa (Kelas I)',
      desc: 'Satu kamar berisi 2 tempat tidur dengan sekat tirai tebal pembatas privasi, AC sentral, TV LED gantung, meja nakas masing-masing pasien, kursi penunggu, kamar mandi dalam bersih menggunakan air hangat.',
      capacity: 'Kapasitas: 2 Bed / Ruangan',
    },
    {
      id: 3,
      badge: 'Kamar Marwah (Kelas II)',
      title: 'Kamar Rawat Inap Marwah (Kelas II)',
      desc: 'Satu ruangan berisi 3 sampai 4 tempat tidur dengan tirai pembatas, AC, kipas angin tambahan, nakas kecil, kursi penunggu standar, kamar mandi dalam bersama yang higienis.',
      capacity: 'Kapasitas: 3-4 Bed / Ruangan',
    },
    {
      id: 4,
      badge: 'Kamar Marwah (Kelas III)',
      title: 'Kamar Rawat Inap Marwah (Kelas III)',
      desc: 'Ruang perawatan bangsal bersama dengan tarif paling ramah, dipisahkan tirai pembatas privasi, kipas angin gantung penyejuk, kamar mandi sekat bersih, serta pendampingan maksimal dari jajaran perawat jaga.',
      capacity: 'Kapasitas: Multi-bed / Bangsal',
    },
    {
      id: 5,
      badge: 'Ruang Intensive (ICU)',
      title: 'Ruang ICU (Intensive Care Unit)',
      desc: 'Ruang perawatan intensif dengan peralatan canggih bantuan hidup, pemantauan jantung-paru tiada henti, ventilator otomatis, serta pengawasan ketat dari Dokter Spesialis Anestesi dan perawat ICU tersertifikasi.',
      capacity: 'Kapasitas: Siaga Peralatan Lengkap',
    },
    {
      id: 6,
      badge: 'Ruang Inkubator (Bayi)',
      title: 'Ruang Perinatologi (Bayi)',
      desc: 'Perawatan khusus untuk bayi baru lahir yang membutuhkan penanganan medis spesifik, incubator steril pengatur suhu tubuh bayi, alat fototerapi untuk bayi kuning, serta perawat bayi berdedikasi tinggi.',
      capacity: 'Kapasitas: Inkubator Steril Mandiri',
    },
    {
      id: 7,
      badge: 'Kamar Bersalin (VK)',
      title: 'Kamar Bersalin (VK) & Ginekologi',
      desc: 'Ruang khusus untuk proses persalinan normal maupun penanganan darurat didampingi Bidan dan Dokter Spesialis Kebidanan & Kandungan (Obgyn). Meja ginekologi modern dan alat pemantau janin (CTG) lengkap.',
      capacity: 'Kapasitas: Steril & Siaga 24 Jam',
    },
    {
      id: 8,
      badge: 'Kamar Isolasi Khusus',
      title: 'Kamar Rawat Isolasi Khusus',
      desc: 'Kamar isolasi khusus dengan sistem tekanan udara negatif untuk mencegah penularan penyakit infeksi menular udara (airborne), perbatasan ketat lalu lintas pengunjung sesuai protokol kesehatan.',
      capacity: 'Kapasitas: Tekanan Udara Negatif',
    }
  ];

  const tarifList = [
    { kelas: 'VVIP / Super VVIP', tarif: 'Rp 750.000 / Hari' },
    { kelas: 'VIP (Isyraq)', tarif: 'Rp 550.000 / Hari' },
    { kelas: 'Kelas I (Shafa)', tarif: 'Rp 350.000 / Hari' },
    { kelas: 'Kelas II (Marwah)', tarif: 'Rp 250.000 / Hari' },
    { kelas: 'Kelas III (Marwah)', tarif: 'Rp 150.000 / Hari' },
    { kelas: 'Ruang ICU', tarif: 'Rp 850.000 / Hari' },
    { kelas: 'Ruang Perinatologi (Bayi)', tarif: 'Rp 300.000 / Hari' },
    { kelas: 'Kamar Isolasi', tarif: 'Rp 450.000 / Hari' },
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
            Ruang Perawatan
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
          <span className="text-gray-500 uppercase tracking-wide text-xs">Ruang perawatan</span>
        </div>
      </div>

      {/* Grid Layout conforming to Left (List) and Right (Sidebar Info Tables) in user screenshot */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: List of Wards with Gray Placer cards */}
          <div className="lg:col-span-8 space-y-6">
            {wards.map((ward) => (
              <div 
                key={ward.id}
                id={`ward-card-${ward.id}`}
                className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col md:flex-row"
              >
                {/* Gray Placeholder Card mimicking the exact image position on left */}
                <div className="md:w-1/3 bg-gray-100 min-h-[160px] flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-150 p-6 relative">
                  <div className="w-12 h-12 rounded-full bg-[#007D88]/10 text-[#007D88] flex items-center justify-center mb-2">
                    <Check className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black tracking-widest text-[#0E6C75] bg-[#79D227]/10 px-2 py-0.5 rounded-full uppercase">
                    RSI Bed
                  </span>
                  {/* Subtle placeholder border */}
                  <div className="absolute inset-4 border border-dashed border-gray-300 pointer-events-none rounded-lg" />
                </div>

                {/* Ward Content */}
                <div className="p-6 md:w-2/3 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    {/* Badge */}
                    <span className="inline-block px-2.5 py-1 bg-[#79D227] text-white text-[10px] font-black rounded-lg uppercase tracking-wider leading-none shadow-2xs">
                      {ward.badge}
                    </span>
                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-black text-gray-800 leading-tight">
                      {ward.title}
                    </h3>
                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed text-justify">
                      {ward.desc}
                    </p>
                  </div>

                  {/* Capacity indicator in deep color */}
                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-bold">
                    <span className="text-[#0E6C75] font-black">{ward.capacity}</span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-gray-300">RSIW-RM-W{ward.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN: Interactive High-Fidelity Pamphlet Sidebar */}
          <div className="lg:col-span-4 space-y-6">

            {/* Middle Section: "Fasilitas" List */}
            <div className="bg-white rounded-2xl border border-gray-150 p-5 space-y-4 shadow-xs">
              <div className="border-b border-gray-100 pb-2">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider">
                  Menu Panduan Fasilitas
                </h4>
              </div>

              <div className="space-y-1.5">
                <button 
                  onClick={() => onNavigate('gawat_darurat')}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 text-left text-xs font-bold text-gray-600 hover:text-[#007D88] transition-colors"
                >
                  <span>Gawat Darurat (IGD 24 Jam)</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </button>

                <button 
                  onClick={() => onNavigate('rawat_jalan')}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 text-left text-xs font-bold text-gray-600 hover:text-[#007D88] transition-colors"
                >
                  <span>Poliklinik Spesialis & Rawat Jalan</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </button>

                <button 
                  onClick={() => onNavigate('rawat_inap')}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 text-left text-xs font-bold text-gray-600 hover:text-[#007D88] transition-colors"
                >
                  <span>Instalasi Rawat Inap Utama</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </button>

                <button 
                  onClick={() => onNavigate('jam_kunjung')}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 text-left text-xs font-bold text-gray-600 hover:text-[#007D88] transition-colors"
                >
                  <span>Aturan & Jam Kunjung Besuk</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </button>
              </div>
            </div>

            {/* Bottom Section: "TARIF" indicative list */}
            <div className="bg-white rounded-2xl border border-gray-150 p-5 space-y-4 shadow-xs">
              <div className="border-b border-gray-100 pb-2 flex justify-between items-center">
                <h4 className="text-xs font-black text-gray-800 uppercase tracking-wider">
                  Tarif Kamar (Perkiraan)
                </h4>
                <span className="text-[9px] font-black text-[#79D227] bg-[#79D227]/10 px-2 py-0.5 rounded-full uppercase">
                  OKTOBER 2026
                </span>
              </div>

              <div className="divide-y divide-gray-100">
                {tarifList.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between items-center text-xs">
                    <span className="font-extrabold text-gray-600">{item.kelas}</span>
                    <span className="font-black text-[#007D88]">{item.tarif}</span>
                  </div>
                ))}
              </div>

              <div className="p-2.5 bg-gray-50 rounded-lg text-[9px] text-gray-400 font-bold leading-normal text-justify">
                * Tarif di atas bersifat indikatif dan dapat berubah sewaktu-waktu sesuai ketentuan RS dan penunjang pengobatan tambahan.
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
