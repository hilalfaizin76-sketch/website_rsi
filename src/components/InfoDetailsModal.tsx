import React from 'react';
import { X, Sparkles, AlertCircle, Bookmark, CheckCircle, Info } from 'lucide-react';

interface InfoDetailsModalProps {
  type: string | null;
  onClose: () => void;
}

export default function InfoDetailsModal({ type, onClose }: InfoDetailsModalProps) {
  if (!type) return null;

  const getContent = () => {
    switch (type) {
      case 'visi_misi':
        return {
          title: 'Filosofi Pelayanan',
          subtitle: 'RSI Wonosobo',
          bg: 'from-emerald-800 to-teal-800',
          icon: <Sparkles className="w-6 h-6 text-yellow-300" />,
          html: `
            <div class="space-y-4 text-justify text-sm text-gray-700">
              <div>
                <h4 class="font-extrabold text-[#007D88] uppercase tracking-wide border-b border-gray-100 pb-1 mb-2">Filosofi Utama</h4>
                <p class="italic leading-relaxed font-semibold text-[#79D227] text-base p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  "Kesembuhan datang dari Allah SWT, kami senantiasa optimal berupaya melayani dengan hati yang tulus."
                </p>
                <p class="leading-relaxed mt-4 text-gray-600 text-xs">
                  Segenap pimpinan, jajaran dokter, perawat, serta staf pendukung pelayanan medis Rumah Sakit Islam Wonosobo bersatu padu mendedikasikan keahlian dan ikhtiar terbaik demi mempercepat proses kesembuhan serta pemulihan setiap pasien tercinta, dengan tetap bersandar penuh kepada rida Allah SWT.
                </p>
              </div>
            </div>
          `
        };
      case 'dokter_umum':
        return {
          title: 'Klinik Dokter Umum',
          subtitle: 'Siaga 24 Jam Nonstop',
          bg: 'from-[#007D88] to-[#0E6C75]',
          icon: <AlertCircle className="w-6 h-6 text-white" />,
          html: `
            <div class="space-y-4 text-sm text-gray-700">
              <p class="leading-relaxed text-justify">Klinik Dokter Umum RSI Wonosobo melayani pemeriksaan awal, konsultasi medis, tindakan pencegahan dasar, serta rujukan poliklinik spesialis lanjutan yang buka selama 24 jam penuh di Instalasi Gawat Darurat (IGD).</p>
              
              <div class="bg-gray-50 p-3.5 rounded-xl border border-gray-150 space-y-2">
                <span class="text-xs font-bold text-gray-400 uppercase tracking-wider block">Fasilitas & Keunggulan:</span>
                <ul class="list-disc pl-5 space-y-1 leading-relaxed text-xs font-semibold">
                  <li>Dokter Umum Tersertifikasi ACLS & ATLS</li>
                  <li>Layanan Terintegrasi Apotek & Laborat 24 Jam</li>
                  <li>Ruang Tindakan Bedah Minor Steril</li>
                </ul>
              </div>
            </div>
          `
        };
      case 'dokter_gigi':
        return {
          title: 'Klinik Spesialis Gigi & Mulut',
          subtitle: 'Senin s/d Sabtu',
          bg: 'from-blue-800 to-indigo-800',
          icon: <Bookmark className="w-6 h-6 text-white" />,
          html: `
            <div class="space-y-4 text-sm text-gray-700">
              <p class="leading-relaxed text-justify">Melayani pengobatan gigi, pembersihan karang gigi (scaling), pencabutan gigi bungsu, serta pelayanan kosmetik gigi seperti orthodontic (behel) dan perbaikan estetik gigi anak.</p>
              <div class="p-3 bg-blue-50 border border-blue-150 rounded-xl">
                <span class="text-xs font-bold text-blue-800 block mb-1">Jadwal Praktik Utama:</span>
                <p class="text-xs font-semibold text-blue-700">drg. Shinta Amelia: Senin, Rabu, Jumat (13.00 - 16.00 WIB)</p>
              </div>
            </div>
          `
        };
      case 'dokter_spesialis':
        return {
          title: 'Poliklinik Spesialis',
          subtitle: 'RSI Wonosobo',
          bg: 'from-[#007D88] to-[#79D227]',
          icon: <Sparkles className="w-6 h-6 text-white" />,
          html: `
            <div class="space-y-3.5 text-sm text-gray-700">
              <p class="leading-relaxed text-justify">RSI Wonosobo didukung oleh tim dokter spesialis yang handal dan kompeten di bidangnya:</p>
              <div class="grid grid-cols-2 gap-2 text-xs font-bold text-[#0E6C75]">
                <div class="p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">• Spesialis Anak</div>
                <div class="p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">• Spesialis Kebidanan (Obgyn)</div>
                <div class="p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">• Spesialis Penyakit Dalam</div>
                <div class="p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">• Spesialis Bedah Umum</div>
              </div>
            </div>
          `
        };
      case 'rawat_jalan':
        return {
          title: 'Instalasi Rawat Jalan',
          subtitle: 'Pelayanan Prima Berkelanjutan',
          bg: 'from-emerald-800 to-teal-800',
          icon: <CheckCircle className="w-6 h-6 text-green-300" />,
          html: `
            <div class="space-y-3 text-sm text-gray-700">
              <p class="leading-relaxed text-justify">Layanan pemeriksaan medis rawat jalan kami berlokasi di area sayap utama gedung lama dan gedung baru yang luas dan sejuk untuk menjamin kenyamanan Anda selama proses antre poliklinik spesialis.</p>
              <p class="text-xs text-gray-500 font-semibold leading-relaxed">Pendaftaran dapat dilakukan langsung H-1 melalui WhatsApp (0852-2729-3000) atau Pendaftaran Online via menu utama aplikasi.</p>
            </div>
          `
        };
      case 'rawat_inap':
        return {
          title: 'Instalasi Rawat Inap',
          subtitle: 'Kenyamanan Tidur & Pemulihan Syariah',
          bg: 'from-teal-900 to-[#007D88]',
          icon: <Info className="w-6 h-6 text-white" />,
          html: `
            <div class="space-y-4 text-sm text-gray-700">
              <p class="leading-relaxed text-justify">Kami menyediakan kamar rawat inap yang tenang dengan fasilitas kebersihan terjaga yang terbagi atas kelas VVIP, VIP, Kelas I, II, dan III. Masing-masing dirancang agar mengutamakan privasi dan bimbingan rohani Islami secara berkala.</p>
              <div class="p-3 bg-teal-50 border border-teal-100 rounded-xl text-xs text-teal-800 font-semibold leading-relaxed">
                Seluruh pelayanan rawat inap didampingi asisten rohani untuk membimbing doa harian kesembuhan pasien.
              </div>
            </div>
          `
        };
      case 'ruang_perawatan':
        return {
          title: 'Ruang Perawatan',
          subtitle: 'Fasilitas & Kapasitas Kamar',
          bg: 'from-emerald-900 to-teal-800',
          icon: <Sparkles className="w-6 h-6 text-yellow-300" />,
          html: `
            <div class="space-y-3.5 text-sm text-gray-700">
              <p class="leading-relaxed text-justify">Rincian kelas ruang perawatan di RSI Wonosobo:</p>
              <div class="space-y-2 text-xs">
                <div class="p-2.5 bg-gray-50 rounded-xl flex justify-between">
                  <span class="font-bold text-gray-800">Kelas VIP / VVIP</span>
                  <span class="text-[#0E6C75] font-extrabold">Single-bed, AC, TV, Fridge, Sofa</span>
                </div>
                <div class="p-2.5 bg-gray-50 rounded-xl flex justify-between">
                  <span class="font-bold text-gray-800">Kelas I</span>
                  <span class="text-[#0E6C75] font-extrabold">2-bed, AC, TV, Kamar Mandi Dalam</span>
                </div>
                <div class="p-2.5 bg-gray-50 rounded-xl flex justify-between">
                  <span class="font-bold text-gray-800">Kelas II & III</span>
                  <span class="text-[#0E6C75] font-extrabold">Multi-bed, Kamar Mandi Sekat Bersih</span>
                </div>
              </div>
            </div>
          `
        };
      case 'penunjang_medis':
        return {
          title: 'Fasilitas Penunjang Medis',
          subtitle: 'Peralatan Modern & Akurat',
          bg: 'from-gray-800 to-[#007D88]',
          icon: <CheckCircle className="w-6 h-6 text-green-300" />,
          html: `
            <div class="space-y-3.5 text-sm text-gray-700">
              <p class="leading-relaxed text-justify">Guna menunjang diagnosis penyakit secara presisi, penunjang medis kami siap melayani secara penuh:</p>
              <ul class="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-bold">
                <li>Laboratorium Patologi Klinik & Darat Terbuka 24 Jam</li>
                <li>Radiologi & Rontgen Digital</li>
                <li>USG 4 Dimensi (Kebidanan Terpadu)</li>
                <li>Fisioterapi & Rehabilitasi Medik</li>
              </ul>
            </div>
          `
        };
      case 'hak_pasien':
        return {
          title: 'Hak & Kewajiban Pasien',
          subtitle: 'Berdasarkan UU RI Kesehatan No. 17',
          bg: 'from-indigo-900 to-indigo-750',
          icon: <Bookmark className="w-6 h-6 text-yellow-300" />,
          html: `
            <div class="space-y-3.5 text-xs text-gray-700 max-h-[45vh] overflow-y-auto pr-1">
              <div>
                <span class="font-bold text-[#0E6C75] uppercase block mb-1">Hak Utama Pasien:</span>
                <ol class="list-decimal pl-4 space-y-1.5 leading-relaxed text-gray-600">
                  <li>Memperoleh informasi mengenai tata tertib dan peraturan yang berlaku di Rumah Sakit.</li>
                  <li>Memperoleh pelayanan kesehatan yang manusiawi, adil, jujur dan tanpa diskriminasi.</li>
                  <li>Memperoleh pelayanan medis yang bermutu sesuai dengan standar profesi.</li>
                  <li>Mendapatkan privasi dan kerahasiaan penyakit yang diderita termasuk data rekam medis.</li>
                  <li>Memberikan persetujuan atau menolak tindakan gawat darurat yang akan dilakukan.</li>
                </ol>
              </div>
            </div>
          `
        };
      case 'jam_kunjung':
        return {
          title: 'Aturan Jam Kunjung Pasien',
          subtitle: 'RSI Wonosobo',
          bg: 'from-teal-800 to-emerald-800',
          icon: <Info className="w-6 h-6 text-white" />,
          html: `
            <div class="space-y-4 text-sm text-gray-700 text-center">
              <p class="leading-relaxed text-justify text-xs">Demi menjaga ketenangan pemulihan pasien dan efektivitas sterilisasi ruangan, kunjungan diatur ketat sebagai berikut:</p>
              
              <div class="grid grid-cols-2 gap-3 pt-2">
                <div class="p-3.5 bg-gray-50 border border-gray-200 rounded-xl">
                  <span class="text-[10px] uppercase font-bold text-gray-400 block mb-1">SIANG</span>
                  <span class="text-sm font-extrabold text-[#007D88] block">10:00 - 12:00</span>
                  <span class="text-[8px] font-semibold text-gray-400">WIB</span>
                </div>
                <div class="p-3.5 bg-gray-50 border border-gray-200 rounded-xl">
                  <span class="text-[10px] uppercase font-bold text-gray-400 block mb-1">SORE</span>
                  <span class="text-sm font-extrabold text-[#79D227] block">16:30 - 19:00</span>
                  <span class="text-[8px] font-semibold text-gray-400">WIB</span>
                </div>
              </div>

              <div class="p-3 bg-red-50 border border-red-100 rounded-xl text-left">
                <p class="text-[10px] font-bold text-red-600 leading-normal">• Anak di bawah usia 12 tahun tidak diperkenankan memasuki bangsal rawat inap demi mencegah penularan penyakit.</p>
              </div>
            </div>
          `
        };
      case 'ketersediaan_kamar':
        return {
          title: 'Ketersediaan Kamar Inap',
          subtitle: 'Terupdate Real-Time',
          bg: 'from-[#007D88] to-[#0E6C75]',
          icon: <CheckCircle className="w-6 h-6 text-green-300" />,
          html: `
            <div class="space-y-4 text-sm text-gray-700">
              <p class="leading-relaxed text-justify text-xs">Status ketersediaan ranjang tempat tidur (Beds) RSI Wonosobo per hari ini:</p>
              
              <div class="space-y-2.5">
                <div class="flex justify-between items-center bg-gray-50 p-2 px-3 rounded-lg border border-gray-150">
                  <span class="font-bold text-xs text-gray-700">Kamar VVIP (Asy-Syifa)</span>
                  <span class="px-2 py-0.5 bg-green-150 text-green-800 font-extrabold text-xs rounded">Tersedia: 2 Bed</span>
                </div>
                <div class="flex justify-between items-center bg-gray-50 p-2 px-3 rounded-lg border border-gray-150">
                  <span class="font-bold text-xs text-gray-700">Kamar VIP (Ar-Raudhah)</span>
                  <span class="px-2 py-0.5 bg-green-150 text-green-800 font-extrabold text-xs rounded">Tersedia: 4 Bed</span>
                </div>
                <div class="flex justify-between items-center bg-gray-50 p-2 px-3 rounded-lg border border-gray-150">
                  <span class="font-bold text-xs text-gray-700">Kelas I (An-Naim)</span>
                  <span class="px-2 py-0.5 bg-red-100 text-red-800 font-extrabold text-xs rounded">Penuh (0 Bed)</span>
                </div>
                <div class="flex justify-between items-center bg-gray-50 p-2 px-3 rounded-lg border border-gray-150">
                  <span class="font-bold text-xs text-gray-700">Kelas II & III</span>
                  <span class="px-2 py-0.5 bg-green-150 text-green-800 font-extrabold text-xs rounded">Tersedia: 11 Bed</span>
                </div>
              </div>
            </div>
          `
        };
      default:
        return {
          title: 'Informasi Layanan',
          subtitle: 'Detail Layanan RSI',
          bg: 'from-[#007D88] to-[#0E6C75]',
          icon: <Info className="w-6 h-6 text-white" />,
          html: '<p class="text-sm p-4">Layanan Kesehatan Islami Terpadu RSI Wonosobo.</p>'
        };
    }
  };

  const details = getContent();

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div 
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150 flex flex-col max-h-[85vh]"
        id="info-detail-modal-card"
      >
        {/* Banner */}
        <div className={`p-5 bg-gradient-to-r ${details.bg} text-white flex items-center gap-3 shrink-0`}>
          <div className="p-2 rounded-xl bg-white/10 shrink-0">
            {details.icon}
          </div>
          <div>
            <h3 className="font-sans text-base font-extrabold tracking-tight text-white leading-tight">{details.title}</h3>
            <p className="text-[10px] text-white/80 font-bold tracking-wide uppercase mt-0.5">{details.subtitle}</p>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="ml-auto p-1 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-all"
            id="close-info-details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic content rendering */}
        <div className="p-6 overflow-y-auto" id="info-details-body">
          <div dangerouslySetInnerHTML={{ __html: details.html }} />
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#007D88] hover:bg-[#0E6C75] text-xs font-bold text-white shadow-md transition-all cursor-pointer"
          >
            Tutup Informasi
          </button>
        </div>
      </div>
    </div>
  );
}
