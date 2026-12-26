import React from 'react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

export const AboutGrading: React.FC = () => {
  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tentang Sasaka • Grading Platinum</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">Pencapaian Grading Platinum Perhutanan Sosial</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Standar tertinggi tata kelola kelembagaan, kemandirian ekonomi, dan kelestarian ekologi KTH Sasaka Patengan.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealOnScroll className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#F9CE12] text-[#17261D] px-4 py-2 rounded-[10px] text-xs font-bold shadow-md">
              <Award className="w-4 h-4" />
              <span>Predikat Platinum Kelembagaan KTH</span>
            </div>
            <h2 className="font-['Lora'] font-bold text-3xl text-[#0F4D32]">Standar Kinerja Pengelolaan Terbaik</h2>
            <p className="text-gray-700 text-base leading-relaxed font-light">
              KTH Sasaka Patengan berhasil meraih Grading Platinum berkat kedisiplinan administrasi, kepatuhan terhadap Rencana Kerja Usaha (RKU), keberhasilan unit usaha ekowisata, dan kemandirian ekonomi kelompok tani.
            </p>
            <ul className="space-y-3 text-sm text-gray-700 font-light">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                <span>Tata kelola administrasi dan pelaporan yang transparan dan akuntabel.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                <span>Pengembangan unit usaha ekowisata dan agroforestri yang berdampak langsung pada kesejahteraan warga.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                <span>Konsistensi penjagaan zona konservasi 40% dan perlindungan daerah tangkapan air hulu Ciwidey.</span>
              </li>
            </ul>
          </RevealOnScroll>

          <RevealOnScroll delay={200} className="lg:col-span-5">
            <div className="modern-card p-10 text-center space-y-6 bg-gradient-to-br from-[#0F4D32] to-[#17261D] text-white">
              <div className="w-24 h-24 rounded-full bg-[#F9CE12] text-[#0F4D32] flex items-center justify-center mx-auto shadow-xl">
                <Award className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h3 className="font-['Lora'] font-bold text-2xl text-[#F9CE12]">PLATINUM TIER</h3>
                <p className="text-xs text-gray-300 font-light">Kategori Tertinggi Evaluasi Kinerja Perhutanan Sosial</p>
              </div>
              <div className="pt-4 border-t border-white/20 text-xs text-gray-200">
                Terverifikasi oleh Kementerian LHK & Dinas Kehutanan Provinsi Jawa Barat.
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};
