import React, { useState, useMemo } from 'react';
import { X, Calendar, User, Phone, CheckCircle, FileText, ArrowRight } from 'lucide-react';
import { SPECIALTIES, DOCTORS } from '../data';
import { Booking } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (booking: Booking) => void;
}

export default function BookingModal({ isOpen, onClose, onSubmit }: BookingModalProps) {
  const [patientName, setPatientName] = useState('');
  const [patientNik, setPatientNik] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  
  const [step, setStep] = useState<1 | 2>(1);
  const [bookingResult, setBookingResult] = useState<Booking | null>(null);

  // Filter doctors based on selected specialty
  const filteredDoctors = useMemo(() => {
    if (!selectedSpecialty) return [];
    return DOCTORS.filter(doc => doc.specialty === selectedSpecialty);
  }, [selectedSpecialty]);

  // Handle specialty change to clear doctor selection
  const handleSpecialtyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSpecialty(e.target.value);
    setSelectedDoctor('');
  };

  const handleNextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientNik || !phone || !birthDate || !selectedSpecialty || !selectedDoctor || !bookingDate) {
      alert('Mohon lengkapi semua data formulir pendaftaran!');
      return;
    }

    if (patientNik.length < 16) {
      alert('Nomor NIK harus terdiri dari 16 digit angka!');
      return;
    }

    const randomQueueNum = `${selectedSpecialty.includes('Anak') ? 'A' : selectedSpecialty.includes('Gigi') ? 'G' : 'U'}-${Math.floor(Math.random() * 30) + 1}`;
    const generatedBooking: Booking = {
      id: `RSIW-${Date.now().toString().slice(-6)}`,
      patientName,
      patientNik,
      phone,
      birthDate,
      gender,
      specialty: selectedSpecialty,
      doctorName: selectedDoctor,
      bookingDate,
      queueNumber: randomQueueNum,
      createdAt: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) + ' WIB'
    };

    setBookingResult(generatedBooking);
    onSubmit(generatedBooking);
    setStep(2);
  };

  const resetForm = () => {
    setPatientName('');
    setPatientNik('');
    setPhone('');
    setBirthDate('');
    setGender('Laki-laki');
    setSelectedSpecialty('');
    setSelectedDoctor('');
    setBookingDate('');
    setStep(1);
    setBookingResult(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div 
        id="booking-modal-card" 
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150"
      >
        {/* Banner header */}
        <div className="bg-[#007D88] text-white p-5 flex items-center justify-between">
          <div>
            <h3 className="font-sans text-xl font-bold tracking-tight">Pendaftaran Online</h3>
            <p className="text-xs text-white/80 font-medium">Layanan Cepat Tanpa Antre di Loket</p>
          </div>
          <button 
            type="button"
            onClick={handleClose} 
            className="p-1 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
            id="close-booking-button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 ? (
          <form onSubmit={handleNextSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Warning Info */}
            <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs text-[#007D88] flex items-start gap-2.5">
              <FileText className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Harap mengisi data sesuai dengan kartu identitas KTP/KIA pasien yang bersangkutan guna mempermudah verifikasi rekam medis.</span>
            </div>

            {/* Nama Pasien */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700 tracking-wide uppercase">Nama Lengkap Pasien</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 w-4.5 h-4.5 text-gray-400" />
                <input 
                  type="text" 
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Contoh: Hilal Faizin"
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007D88]/50 focus:border-[#007D88] bg-gray-50/50 transition-all font-medium"
                />
              </div>
            </div>

            {/* NIK Pasien */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700 tracking-wide uppercase">Nomor NIK (16 Digit KTP/KIA)</label>
              <input 
                type="text" 
                required
                maxLength={16}
                value={patientNik}
                onChange={(e) => setPatientNik(e.target.value.replace(/\D/g, ''))}
                placeholder="Contoh: 331201xxxxxxxxxx"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007D88]/50 focus:border-[#007D88] bg-gray-50/50 transition-all font-mono tracking-widest text-[#007D88] font-bold"
              />
            </div>

            {/* No HP & Jenis Kelamin */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-700 tracking-wide uppercase">No. Handphone (WA)</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 w-4.5 h-4.5 text-gray-400" />
                  <input 
                    type="tel" 
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="Contoh: 085227293000"
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007D88]/50 focus:border-[#007D88] bg-gray-50/50 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-700 tracking-wide uppercase">Jenis Kelamin</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGender('Laki-laki')}
                    className={`py-2 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                      gender === 'Laki-laki' 
                        ? 'border-[#007D88] bg-[#007D88]/10 text-[#007D88]' 
                        : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    Laki-laki
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('Perempuan')}
                    className={`py-2 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                      gender === 'Perempuan' 
                        ? 'border-[#007D88] bg-[#007D88]/10 text-[#007D88]' 
                        : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    Perempuan
                  </button>
                </div>
              </div>
            </div>

            {/* Tanggal Lahir Pasien */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700 tracking-wide uppercase">Tanggal Lahir Pasien</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 w-4.5 h-4.5 text-gray-400" />
                <input 
                  type="date" 
                  required
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007D88]/50 focus:border-[#007D88] bg-gray-50/50 transition-all font-medium text-gray-700"
                />
              </div>
            </div>

            {/* Pilihan Poliklinik */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700 tracking-wide uppercase">Poliklinik Tujuan</label>
              <select
                required
                value={selectedSpecialty}
                onChange={handleSpecialtyChange}
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007D88]/50 focus:border-[#007D88] bg-white transition-all font-medium text-gray-700"
              >
                <option value="">-- Pilih Poliklinik --</option>
                {SPECIALTIES.map((spec) => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            {/* Pilihan Dokter */}
            {selectedSpecialty && (
              <div className="space-y-1 animate-in slide-in-from-top-2 duration-150">
                <label className="block text-xs font-bold text-gray-700 tracking-wide uppercase">Dokter Spesialis</label>
                <select
                  required
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007D88]/50 focus:border-[#007D88] bg-white transition-all font-medium text-gray-700"
                >
                  <option value="">-- Pilih Dokter --</option>
                  {filteredDoctors.map((doc) => (
                    <option key={doc.id} value={doc.name}>{doc.name} ({doc.hours})</option>
                  ))}
                </select>
              </div>
            )}

            {/* Tanggal Kunjungan */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-700 tracking-wide uppercase">Tanggal Kunjungan Berobat</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 w-4.5 h-4.5 text-gray-400" />
                <input 
                  type="date" 
                  required
                  value={bookingDate}
                  min={new Date().toISOString().split('T')[0]} // prevent past bookings
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007D88]/50 focus:border-[#007D88] bg-gray-50/50 transition-all font-medium text-gray-700"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                id="submit-form-booking"
                className="w-full py-3 bg-[#79D227] hover:bg-[#68C117] active:scale-98 text-white font-sans font-bold text-center rounded-xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                Kirim Pendaftaran
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6 text-center space-y-6">
            <div className="flex flex-col items-center space-y-2">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-[#79D227]">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="font-sans text-lg font-bold text-gray-800">Pendaftaran Berhasil!</h4>
              <p className="text-xs text-gray-500">Silakan simpan kartu antrean di bawah ini.</p>
            </div>

            {/* Queue Ticket Card */}
            {bookingResult && (
              <div className="p-5 border-2 border-dashed border-[#007D88]/30 rounded-2xl bg-teal-50/30 text-left relative overflow-hidden" id="booking-receipt">
                <div className="absolute right-[-20px] top-[-20px] w-24 h-24 rounded-full bg-[#007D88]/5 -z-1" />
                
                {/* Header ticket */}
                <div className="flex justify-between items-start border-b border-gray-100 pb-3 mb-3">
                  <div>
                    <span className="text-[10px] font-bold text-[#007D88] tracking-widest uppercase">KARTU ANTRIAN ONLINE</span>
                    <h5 className="font-sans text-sm font-extrabold text-gray-800">RSI WONOSOBO</h5>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-gray-400">KODE BOOKING</span>
                    <p className="font-mono text-sm font-bold text-[#007D88]">{bookingResult.id}</p>
                  </div>
                </div>

                {/* Queue display */}
                <div className="flex flex-col items-center justify-center bg-white rounded-xl border border-gray-100 p-4 mb-4 text-center shadow-xs">
                  <span className="text-xs text-gray-400 font-semibold tracking-wide uppercase">Nomor Antrean Poliklinik</span>
                  <div className="text-4xl font-extrabold text-[#79D227] tracking-tight my-1">
                    {bookingResult.queueNumber}
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 max-w-[240px]">
                    Ke poliklinik tujuan langsung menuju Loket Verifikasi Digital pada tanggal kunjungan
                  </span>
                </div>

                {/* Patient details */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Nama Pasien:</span>
                    <span className="font-bold text-gray-800">{bookingResult.patientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">NIK KTP:</span>
                    <span className="font-mono text-gray-700">{bookingResult.patientNik}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Jenis Kelamin:</span>
                    <span className="font-semibold text-gray-700">{bookingResult.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Poliklinik:</span>
                    <span className="font-bold text-[#007D88]">{bookingResult.specialty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Dokter:</span>
                    <span className="font-semibold text-gray-800 text-right max-w-[200px]">{bookingResult.doctorName}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-100 pt-2 mt-2">
                    <span className="text-gray-400 font-medium">Tanggal Kunjungan:</span>
                    <span className="font-bold text-red-500">
                      {new Date(bookingResult.bookingDate).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-semibold text-[10px]">Waktu Daftar:</span>
                    <span className="text-[10px] text-gray-400">{bookingResult.createdAt}</span>
                  </div>
                </div>

                {/* Mock barcode strip */}
                <div className="mt-4 pt-3 border-t border-dashed border-gray-200 flex flex-col items-center justify-center">
                  <div className="h-8 w-full bg-repeating-linear max-w-[250px] flex items-center justify-between pointer-events-none opacity-80" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #000, #000 2px, transparent 2px, transparent 8px, #000 8px, #000 10px, transparent 10px, transparent 12px)' }} />
                  <span className="text-[8px] font-mono tracking-widest text-gray-400 mt-1">{bookingResult.id}*ONLINE*VERIFIED</span>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-2.5 px-4 rounded-xl border border-gray-300 text-xs font-bold text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                Cetak Bukti
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#007D88] hover:bg-[#0E6C75] text-xs font-bold text-white shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
