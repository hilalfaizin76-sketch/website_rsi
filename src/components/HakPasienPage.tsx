import React from 'react';
import { Home } from 'lucide-react';

interface HakPasienPageProps {
  onBackToHome: () => void;
}

export default function HakPasienPage({ onBackToHome }: HakPasienPageProps) {
  const patientRights = [
    'Memperoleh informasi mengenai tata tertib dan peraturan yang berlaku di Rumah Sakit.',
    'Memperoleh informasi tentang hak dan kewajiban pasien.',
    'Memperoleh pelayanan yang manusiawi, adil, jujur, dan tanpa diskriminasi.',
    'Memperoleh pelayanan kesehatan bermutu sesuai dengan standar profesi dan standar prosedur operasional.',
    'Memperoleh pelayanan yang efektif dan efisien sehingga pasien terhindar dari kerugian fisik dan materiil.',
    'Mengajukan pengaduan atas kualitas pelayanan yang didapatkan.',
    'Memilih dokter dan kelas perawatan sesuai dengan keinginannya dan peraturan yang berlaku di Rumah Sakit.',
    'Meminta konsultasi tentang penyakit yang dideritanya kepada dokter lain yang mempunyai Surat Izin Praktik (SIP) baik di dalam maupun di luar Rumah Sakit.',
    'Mendapatkan privasi dan kerahasiaan penyakit yang diderita termasuk data-data medisnya.',
    'Mendapat informasi yang meliputi diagnosis dan tata cara tindakan medis, tujuan tindakan medis, alternatif tindakan, risiko dan komplikasi yang mungkin terjadi, dan prognosis terhadap tindakan yang dilakukan serta perkiraan biaya pengobatan.',
    'Memberikan persetujuan atau menolak atas tindakan yang akan dilakukan oleh tenaga kesehatan terhadap penyakit yang dideritanya.',
    'Didampingi keluarganya dalam keadaan kritis.',
    'Menjalankan ibadah sesuai agama atau kepercayaan yang dianutnya selama hal itu tidak mengganggu pasien lainnya.',
    'Memperoleh keamanan dan keselamatan dirinya selama dalam perawatan di Rumah Sakit.',
    'Mengajukan usul, saran, perbaikan atas perilaku Rumah Sakit terhadap dirinya.',
    'Menolak pelayanan bimbingan rohani yang tidak sesuai dengan agama dan kepercayaan yang dianutnya.',
    'Menggugat dan/atau menuntut Rumah Sakit apabila Rumah Sakit diduga memberikan pelayanan yang tidak sesuai dengan standar baik secara perdata ataupun pidana.',
    'Mengeluhkan pelayanan Rumah Sakit yang tidak sesuai dengan standar pelayanan melalui media cetak dan elektronik sesuai dengan ketentuan peraturan perundang-undangan.'
  ];

  const patientObligations = [
    'Mematuhi peraturan dan tata tertib yang berlaku di Rumah Sakit.',
    'Memberikan informasi yang jujur, lengkap, dan akurat tentang riwayat kesehatan.',
    'Mematuhi rencana terapi yang direkomendasikan oleh tenaga kesehatan di Rumah Sakit.',
    'Menerima segala konsekuensi atas keputusan pribadinya jika menolak rencana terapi.',
    'Memberikan imbalan jasa atas pelayanan yang diterima.'
  ];

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      {/* Banner with Mt. Sindoro Background - Pure image matching the photo exactly */}
      <div className="w-full relative overflow-hidden shadow-xs shrink-0 bg-gray-100 border-b border-gray-100">
        <img 
          src="/src/assets/images/rsi_building_1781534985338.jpg" 
          alt="Gedung RSI Wonosobo" 
          className="w-full h-24 sm:h-32 md:h-44 object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Subtle decorative bottom bar like the main homepage */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#79D227] to-[#007D88] opacity-80" />
      </div>

      {/* Breadcrumb Bar strictly matching the photo structure */}
      <div className="bg-[#EDEDED] border-b border-gray-200 py-3 px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-start gap-2 text-sm font-semibold text-gray-500">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-1 hover:text-[#007D88] transition-colors cursor-pointer"
            title="Kembali ke Beranda"
            id="back-to-home-from-rights"
          >
            <Home className="w-4 h-4 text-gray-500" />
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-bold text-xs">Hak Pasien Dan Keluarga</span>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Clean White Card matching physical paper style */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden p-6 sm:p-8 space-y-8">
          
          {/* Main Sheet Title */}
          <div className="text-center border-b-4 border-[#79D227] pb-4">
            <h1 className="text-gray-800 text-lg md:text-xl font-black uppercase tracking-tight">
              HAK & KEWAJIBAN PASIEN DAN KELUARGA
            </h1>
            <p className="text-[#007D88] text-xs font-bold uppercase tracking-widest mt-1">
              RUMAH SAKIT ISLAM WONOSOBO
            </p>
          </div>

          <div>
            <h2 className="text-[#007D88] text-sm md:text-base font-black tracking-wide border-b border-gray-100 pb-2 mb-4">
              A. HAK PASIEN :
            </h2>
            <ol className="space-y-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed text-justify">
              {patientRights.map((right, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-extrabold text-[#007D88] shrink-0">{idx + 1}.</span>
                  <span className="font-medium text-gray-650">{right}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-[#007D88] text-sm md:text-base font-black tracking-wide border-b border-gray-100 pb-2 mb-4 uppercase">
              B. KEWAJIBAN PASIEN :
            </h2>
            <ol className="space-y-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed text-justify">
              {patientObligations.map((obligation, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-extrabold text-[#79D227] shrink-0">{idx + 1}.</span>
                  <span className="font-medium text-gray-650">{obligation}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}
