import React from 'react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';

export const AboutPersetujuan: React.FC = () => {
  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tentang Sasaka • Persetujuan Pengelolaan</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">SK Persetujuan Pengelolaan Hutan</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Landasan hukum sah dan resmi hak kelola kawasan hutan seluas ±276 hektar di Desa Patengan, Rancabali.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="modern-card p-8 sm:p-14 space-y-8">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
              <div className="w-14 h-14 rounded-[14px] bg-[#0F4D32] text-[#F9CE12] flex items-center justify-center font-bold shadow-md">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-['Lora'] font-bold text-2xl sm:text-3xl text-[#0F4D32]">SK Menteri LHK No. 12400 Tahun 2024</h3>
                <p className="text-xs text-gray-500 font-light mt-1">Transformasi Kulin KK menjadi Persetujuan Pengelolaan Perhutanan Sosial</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">Rincian Dokumen & Legalitas</h4>
                <ul className="space-y-3 text-sm text-gray-700 font-light">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span><strong>Nomor SK:</strong> SK.12400 Tahun 2024</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span><strong>Tanggal Penetapan:</strong> 8 Oktober 2024 (Sampul) & 18 Oktober 2024 (Penandatanganan oleh Mahfudz, Direktur Jenderal Perhutanan Sosial dan Kemitraan Lingkungan).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span><strong>No. Registrasi:</strong> 32/04/40/2001/KTH.858/2023 - AHU-0011713.AH.01.07.TAHUN 2024.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span><strong>Luas Area:</strong> ±276 Hektar (Kawasan Hutan Lindung ±249 Ha & Kawasan Hutan Produksi Terbatas ±27 Ha).</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#F4F8F0] p-8 rounded-[20px] border border-gray-200 space-y-4">
                <h4 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">Hak & Kewajiban Pemegang Persetujuan</h4>
                <p className="text-xs text-gray-600 leading-relaxed font-light">
                  Pemegang persetujuan berhak mengelola kawasan, memanfaatkan jasa lingkungan, memungut hasil hutan bukan kayu, serta wajib melaksanakan pengelolaan hutan lestari, menjaga batas areal kerja, serta melakukan reboisasi dan pencegahan kerusakan lingkungan.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold text-[#2E7D46] uppercase">Masa Berlaku: 35 Tahun</span>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
};
