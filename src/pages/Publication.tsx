import React from 'react';
import { INITIAL_ACTIVITIES } from '../data/initialData';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { FileText, Calendar, ArrowRight } from 'lucide-react';

export const Publication: React.FC = () => {
  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Informasi Publik</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">Publikasi & Laporan KTH Sasaka Patengan</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Transparansi informasi kegiatan, laporan capaian perhutanan sosial, dan siaran pers resmi.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INITIAL_ACTIVITIES.map((act, i) => (
            <RevealOnScroll key={act.id} delay={i * 100} className="h-full">
              <div className="modern-card p-8 space-y-4 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold">
                    <Calendar className="w-4 h-4 text-[#2E7D46]" />
                    <span>{act.date}</span>
                  </div>
                  <h3 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">{act.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-light">{act.summary}</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-sm font-bold text-[#2E7D46]">
                  <FileText className="w-4 h-4" />
                  <span>Dokumen Publikasi Resmi</span>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
};
