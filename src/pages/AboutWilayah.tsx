import React, { useState } from 'react';
import { INITIAL_PETAKS } from '../data/initialData';
import { PetakData } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Map, CheckCircle2, Info } from 'lucide-react';

export const AboutWilayah: React.FC = () => {
  const [selectedPetak, setSelectedPetak] = useState<PetakData>(INITIAL_PETAKS[0]);

  const getZoneBadgeColor = (zone: string) => {
    switch (zone) {
      case 'Konservasi': return 'bg-[#0A8A72] text-white';
      case 'Jasa Lingkungan': return 'bg-[#F59E2A] text-[#17261D]';
      case 'Agroforestri': return 'bg-[#8AAE45] text-[#17261D]';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tentang Sasaka • Wilayah Kelola</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">Wilayah Kelola & Peta Blok Petak Hutan</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Eksplorasi interaktif 4 blok utama wilayah kerja seluas ±276 hektar di Desa Patengan, Rancabali.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="modern-card p-6 sm:p-12 space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#2E7D46] uppercase mb-1">
                  <Map className="w-4 h-4" />
                  <span>Peta Interaktif Wilayah Kelola</span>
                </div>
                <h2 className="font-['Lora'] font-bold text-2xl sm:text-3xl text-[#0F4D32]">
                  Pilih Petak Hutan untuk Melihat Detail
                </h2>
              </div>
              <span className="text-sm font-bold text-[#0F4D32] bg-[#F4F8F0] px-5 py-2.5 rounded-[10px] border border-[#2E7D46]/20">
                Total Luas Keseluruhan: ±276 Ha
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                  Daftar Petak Wilayah Kerja
                </span>
                {INITIAL_PETAKS.map((petak) => {
                  const isSelected = selectedPetak.id === petak.id;
                  return (
                    <button
                      key={petak.id}
                      onClick={() => setSelectedPetak(petak)}
                      className={`w-full text-left p-5 rounded-[12px] border transition-all duration-300 flex items-center justify-between group ${
                        isSelected
                          ? 'bg-[#0F4D32] text-white border-[#0F4D32] shadow-lg scale-[1.02]'
                          : 'bg-[#F4F8F0] hover:bg-gray-100 text-[#17261D] border-gray-200'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-['Lora'] font-bold text-lg">{petak.name}</div>
                        <div className={`text-xs font-semibold ${isSelected ? 'text-[#F9CE12]' : 'text-gray-600'}`}>
                          Zona: {petak.zone}
                        </div>
                      </div>
                      <span className={`text-sm font-bold px-3.5 py-1.5 rounded-[8px] shadow-xs ${isSelected ? 'bg-[#2E7D46] text-white' : 'bg-white text-[#0F4D32] border border-gray-200'}`}>
                        {petak.area}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 bg-[#F4F8F0] rounded-[20px] border border-gray-200 p-8 space-y-6 shadow-inner">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 pb-5">
                  <div>
                    <span className="text-xs text-gray-500 font-bold uppercase">Detail Petak Terpilih</span>
                    <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32]">{selectedPetak.name}</h3>
                  </div>
                  <span className={`text-xs font-bold px-4 py-2 rounded-[8px] shadow-sm self-start sm:self-auto ${getZoneBadgeColor(selectedPetak.zone)}`}>
                    {selectedPetak.zone} ({selectedPetak.area})
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0F4D32]">Deskripsi & Fungsi Kawasan:</h4>
                  <p className="text-gray-700 text-sm leading-relaxed font-light">{selectedPetak.description}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-[#0F4D32]">Unit Usaha & Pemanfaatan Aktif:</h4>
                  <ul className="space-y-2.5">
                    {selectedPetak.units.map((unit, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-gray-700 bg-white p-3.5 rounded-[10px] border border-gray-200 shadow-xs">
                        <CheckCircle2 className="w-4 h-4 text-[#2E7D46] shrink-0" />
                        <span className="font-medium">{unit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
};
