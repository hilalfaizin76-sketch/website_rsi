import React, { useState } from 'react';
import { CornerUpLeft, ChevronDown, ChevronUp } from 'lucide-react';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (actionType: string) => void;
}

export default function MenuDrawer({ isOpen, onClose, onSelectAction }: MenuDrawerProps) {
  // Toggle states for the accordions
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    profil: true,
    dokter: true,
    layanan: true,
    informasi: true,
    berita: true,
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleItemClick = (action: string) => {
    onSelectAction(action);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto animate-in fade-in slide-in-from-right duration-250">
      <div className="max-w-xl mx-auto px-6 py-6 font-sans select-none relative">
        
        {/* Top return back button exactly as the photo */}
        <div className="flex justify-end mb-6">
          <button 
            onClick={onClose}
            className="p-2 text-gray-800 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
            title="Kembali"
            id="menu-back-button"
          >
            {/* Custom SVG curved back arrow matching the screenshot icon exactly */}
            <svg 
              className="w-7 h-7 stroke-2 stroke-current" 
              viewBox="0 0 24 24" 
              fill="none" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M9 14L4 9l5-5" />
              <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" />
            </svg>
          </button>
        </div>

        {/* Accordion Menu List */}
        <div className="space-y-6">
          
          {/* 1. PROFIL SECTION */}
          <div className="border-b border-gray-100 pb-3">
            <button 
              onClick={() => toggleSection('profil')}
              className="w-full flex justify-between items-center text-left py-1 group cursor-pointer"
            >
              <span className="font-sans text-sm font-bold tracking-widest text-gray-500 uppercase group-hover:text-[#007D88] transition-colors">
                PROFIL
              </span>
              <svg 
                className={`w-4 h-4 text-gray-800 transition-transform duration-200 ${openSections.profil ? 'rotate-180' : ''}`}
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M7 10l5 5 5-5H7z" />
              </svg>
            </button>
            
            {openSections.profil && (
              <div className="mt-2.5 ml-4 flex flex-col space-y-3.5 animate-in slide-in-from-top-1 duration-150">
                <button 
                  onClick={() => handleItemClick('sejarah')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  SEJARAH RSI WONOSOBO
                </button>
                <button 
                  onClick={() => handleItemClick('visi_misi')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  VISI, MISI, FILOSOFI
                </button>
              </div>
            )}
          </div>

          {/* 2. DOKTER SECTION */}
          <div className="border-b border-gray-100 pb-3">
            <button 
              onClick={() => toggleSection('dokter')}
              className="w-full flex justify-between items-center text-left py-1 group cursor-pointer"
            >
              <span className="font-sans text-sm font-bold tracking-widest text-gray-500 uppercase group-hover:text-[#007D88] transition-colors">
                DOKTER
              </span>
              <svg 
                className={`w-4 h-4 text-gray-800 transition-transform duration-200 ${openSections.dokter ? 'rotate-180' : ''}`}
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M7 10l5 5 5-5H7z" />
              </svg>
            </button>
            
            {openSections.dokter && (
              <div className="mt-2.5 ml-4 flex flex-col space-y-3.5 animate-in slide-in-from-top-1 duration-150">
                <button 
                  onClick={() => handleItemClick('dokter_umum')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  DOKTER UMUM
                </button>
                <button 
                  onClick={() => handleItemClick('dokter_gigi')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  DOKTER GIGI
                </button>
                <button 
                  onClick={() => handleItemClick('dokter_spesialis')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  DOKTER SPESIALIS
                </button>
              </div>
            )}
          </div>

          {/* 3. LAYANAN SECTION */}
          <div className="border-b border-gray-100 pb-3">
            <button 
              onClick={() => toggleSection('layanan')}
              className="w-full flex justify-between items-center text-left py-1 group cursor-pointer"
            >
              <span className="font-sans text-sm font-bold tracking-widest text-gray-500 uppercase group-hover:text-[#007D88] transition-colors">
                LAYANAN
              </span>
              <svg 
                className={`w-4 h-4 text-gray-800 transition-transform duration-200 ${openSections.layanan ? 'rotate-180' : ''}`}
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M7 10l5 5 5-5H7z" />
              </svg>
            </button>
            
            {openSections.layanan && (
              <div className="mt-2.5 ml-4 flex flex-col space-y-3.5 animate-in slide-in-from-top-1 duration-150">
                <button 
                  onClick={() => handleItemClick('daftar_online')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  PENDAFTARAN ONLINE
                </button>
                <button 
                  onClick={() => handleItemClick('gawat_darurat')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  GAWAT DARURAT
                </button>
                <button 
                  onClick={() => handleItemClick('rawat_jalan')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  RAWAT JALAN
                </button>
                <button 
                  onClick={() => handleItemClick('rawat_inap')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  RAWAT INAP
                </button>
                <button 
                  onClick={() => handleItemClick('ruang_perawatan')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  RUANG PERAWATAN
                </button>
                <button 
                  onClick={() => handleItemClick('penunjang_medis')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  PENUNJANG MEDIS
                </button>
              </div>
            )}
          </div>

          {/* 4. INFORMASI SECTION */}
          <div className="border-b border-gray-100 pb-3">
            <button 
              onClick={() => toggleSection('informasi')}
              className="w-full flex justify-between items-center text-left py-1 group cursor-pointer"
            >
              <span className="font-sans text-sm font-bold tracking-widest text-gray-500 uppercase group-hover:text-[#007D88] transition-colors">
                INFORMASI
              </span>
              <svg 
                className={`w-4 h-4 text-gray-800 transition-transform duration-200 ${openSections.informasi ? 'rotate-180' : ''}`}
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M7 10l5 5 5-5H7z" />
              </svg>
            </button>
            
            {openSections.informasi && (
              <div className="mt-2.5 ml-4 flex flex-col space-y-3.5 animate-in slide-in-from-top-1 duration-150">
                <button 
                  onClick={() => handleItemClick('jadwal_poliklinik')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  JADWAL POLIKLINIK
                </button>
                <button 
                  onClick={() => handleItemClick('hak_pasien')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  HAK PASIEN DAN KELUARGA
                </button>
                <button 
                  onClick={() => handleItemClick('jam_kunjung')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  JAM KUNJUNG PASIEN
                </button>
                <button 
                  onClick={() => handleItemClick('ketersediaan_kamar')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  KETERSEDIAAN KAMAR
                </button>
              </div>
            )}
          </div>

          {/* 5. BERITA SECTION */}
          <div className="pb-3">
            <button 
              onClick={() => toggleSection('berita')}
              className="w-full flex justify-between items-center text-left py-1 group cursor-pointer"
            >
              <span className="font-sans text-sm font-bold tracking-widest text-gray-500 uppercase group-hover:text-[#007D88] transition-colors">
                BERITA
              </span>
              <svg 
                className={`w-4 h-4 text-gray-800 transition-transform duration-200 ${openSections.berita ? 'rotate-180' : ''}`}
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M7 10l5 5 5-5H7z" />
              </svg>
            </button>
            
            {openSections.berita && (
              <div className="mt-2.5 ml-4 flex flex-col space-y-3.5 animate-in slide-in-from-top-1 duration-150">
                <button 
                  onClick={() => handleItemClick('seputar_berita')}
                  className="text-left text-[11px] font-extrabold text-[#0E6C75] tracking-wider hover:text-[#79D227] transition-colors uppercase"
                >
                  SEPUTAR
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
