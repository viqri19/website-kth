import React from 'react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { FileText, CheckCircle2 } from 'lucide-react';

export const AboutSejarah: React.FC = () => {
  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tentang Sasaka • Sejarah</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">Sejarah Pembentukan KTH Sasaka Patengan</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Perjalanan panjang perjuangan masyarakat Desa Patengan dalam melindungi hulu Sungai Ciwidey dan kawasan hutan lestari Rancabali.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealOnScroll className="lg:col-span-7 space-y-6">
            <h2 className="font-['Lora'] font-bold text-3xl text-[#0F4D32]">Dari Perintisan Lokal hingga Pengesahan Resmi Kemenhut</h2>
            <p className="text-gray-700 text-base leading-relaxed font-light">
              Kelompok Tani Hutan (KTH) Sasaka Patengan dirintis sejak tahun 2001 oleh para petani lokal dan tokoh masyarakat Desa Patengan yang peduli terhadap kelestarian ekosistem hulu dan pencegahan erosi di kawasan pegunungan Rancabali, Kabupaten Bandung.
            </p>
            <p className="text-gray-700 text-base leading-relaxed font-light">
              Melalui proses panjang pendampingan kelembagaan, registrasi No. Reg. 32/04/40/2001/KTH.858/2023, serta pengesahan badan hukum AHU-0011713.AH.01.07.TAHUN 2024, kelompok ini bertransformasi menjadi pengelola resmi Perhutanan Sosial.
            </p>
            <p className="text-gray-700 text-base leading-relaxed font-light">
              Puncak dari legalitas tersebut adalah diterbitkannya **SK Menteri LHK No. 12400 Tahun 2024** tanggal 8 Oktober 2024, yang mengukuhkan hak pengelolaan kawasan seluas ±276 hektar berbasis keseimbangan ekologi dan ekonomi.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={200} className="lg:col-span-5">
            <div className="aspect-[4/3] image-zoom-container shadow-2xl border border-gray-200">
              <img src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80" alt="Hutan Patengan" className="w-full h-full object-cover" />
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};
