import React from 'react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Users, CheckCircle2 } from 'lucide-react';

export const AboutKups: React.FC = () => {
  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tentang Sasaka • KUPS Ciampig</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">Kelompok Usaha Perhutanan Sosial (KUPS) Ciampig</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Unit usaha produktif berbasis klaster kelompok masyarakat dalam pengelolaan hasil hutan dan ekowisata.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealOnScroll className="lg:col-span-7 space-y-6">
            <h2 className="font-['Lora'] font-bold text-3xl text-[#0F4D32]">Unit Produktif KUPS Ciampig</h2>
            <p className="text-gray-700 text-base leading-relaxed font-light">
              KUPS Ciampig merupakan salah satu unit usaha andalan di bawah KTH Sasaka Patengan yang fokus pada pengembangan komoditas unggulan lokal, pengelolaan ekowisata terpadu, serta penguatan kapasitas ekonomi anggota kelompok.
            </p>
            <ul className="space-y-3 text-sm text-gray-700 font-light">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                <span>Pengembangan budidaya dan pengolahan kopi arabika dataran tinggi Patengan.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                <span>Pengelolaan unit usaha jasa lingkungan dan kolaborasi kemandirian wisata bersama mitra strategis.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                <span>Pelatihan peningkatan keterampilan anggota dalam pengolahan hasil hutan bukan kayu (HHBK).</span>
              </li>
            </ul>
          </RevealOnScroll>

          <RevealOnScroll delay={200} className="lg:col-span-5">
            <div className="modern-card p-10 space-y-6 bg-white border border-gray-200 shadow-xl">
              <div className="w-16 h-16 rounded-full bg-[#0F4D32] text-[#F9CE12] flex items-center justify-center mx-auto shadow-md">
                <Users className="w-8 h-8" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">KUPS Ciampig Patengan</h3>
                <p className="text-xs text-gray-500 font-light">Klaster Usaha Produktif KTH Sasaka Patengan</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};
