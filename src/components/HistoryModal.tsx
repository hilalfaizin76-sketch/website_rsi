import { X, Award, MapPin, Sparkles } from 'lucide-react';
import { SEJARAH_HTML } from '../data';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HistoryModal({ isOpen, onClose }: HistoryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div 
        id="history-details-modal" 
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150 flex flex-col max-h-[85vh]"
      >
        {/* Banner with building crop */}
        <div className="relative h-44 bg-[#007D88] shrink-0 flex items-center justify-center overflow-hidden">
          <img 
            src="/src/assets/images/rsi_building_1781534985338.jpg" 
            alt="RSI Wonosobo Building"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#005e66] to-[#007D88]/90" />
          
          <button 
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
            id="close-history-top"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center z-10 px-4 text-white">
            <h3 className="font-sans text-xl font-bold tracking-tight">Sejarah Singkat</h3>
            <p className="text-xs text-green-300 font-bold tracking-widest uppercase mt-0.5">RSI WONOSOBO</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div dangerouslySetInnerHTML={{ __html: SEJARAH_HTML }} />

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
            <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-teal-100 text-[#007D88] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Lokasi</span>
                <span className="text-xs font-semibold text-gray-700">Wonosobo, Jateng</span>
              </div>
            </div>

            <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 text-[#79D227] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Misi Utama</span>
                <span className="text-xs font-semibold text-gray-700">Layanan Syariah</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 rounded-xl border border-green-150 flex gap-3 text-xs text-green-800">
            <Sparkles className="w-4 h-4 shrink-0 text-[#79D227]" />
            <p className="leading-relaxed">
              Dengan memadukan pendekatan medis modern kelas tinggi, layanan ramah prima, serta nilai-nilai spiritual keislaman, kami berkomitmen untuk mendampingi kepulihan Anda sekeluarga secara optimal.
            </p>
          </div>
        </div>

        {/* Action */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 shrink-0 flex justify-end">
          <button
            onClick={onClose}
            id="close-history-bottom"
            className="px-6 py-2 rounded-xl bg-[#007D88] hover:bg-[#0E6C75] text-xs font-bold text-white shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            Tutup Sejarah
          </button>
        </div>
      </div>
    </div>
  );
}
