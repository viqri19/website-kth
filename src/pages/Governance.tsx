import React, { useState } from 'react';
import { INITIAL_PETAKS, ZONING_SUMMARY } from '../data/initialData';
import { PetakData } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Map, CheckCircle2, Info } from 'lucide-react';

export const Governance: React.FC = () => {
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
      
      {/* Page Header */}
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tata Kelola & Zonasi</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">
            Peta Wilayah & Pembagian Petak Hutan
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Pengelolaan wilayah seluas ±276 hektar di Desa Patengan dibagi secara presisi ke dalam tiga zona lestari berdasarkan SK Menteri LHK.
          </p>
        </div>
      </section>

      {/* Zoning Cards Overview */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ZONING_SUMMARY.map((z, idx) => (
            <RevealOnScroll key={idx} delay={idx * 100} className="h-full">
              <div className="modern-card p-8 space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-[8px] text-xs font-bold shadow-sm" style={{ backgroundColor: z.color, color: z.name === 'Konservasi' ? '#fff' : '#17261D' }}>
                    {z.name}
                  </span>
                  <span className="font-['Lora'] font-bold text-3xl text-[#0F4D32]">{z.percentage}</span>
                </div>
                <p className="text-sm text-gray-600 font-light leading-relaxed">{z.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Interactive Petak Explorer */}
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
              
              {/* Left: Petak Selection Buttons */}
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

              {/* Right: Selected Petak Detailed View */}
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
                  <p className="text-gray-700 text-sm leading-relaxed font-light">
                    {selectedPetak.description}
                  </p>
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

                <div className="bg-white/90 p-4 rounded-[12px] border border-gray-200 flex items-start gap-3 text-xs text-gray-600 font-light">
                  <Info className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                  <span>
                    Setiap kegiatan pemanfaatan di petak ini tunduk pada Rencana Kerja Usaha (RKU) dan Rencana Kerja Tahunan (RKT) yang disahkan oleh Kementerian LHK.
                  </span>
                </div>

              </div>

            </div>

          </div>
        </RevealOnScroll>
      </section>

      {/* Tabel Rincian Lengkap */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="modern-card overflow-hidden p-8 sm:p-10 space-y-6">
            <div className="border-b border-gray-100 pb-5">
              <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32]">
                Tabel Rincian Luas Wilayah Kelola KTH
              </h3>
              <p className="text-xs text-gray-500 font-light mt-1">Berdasarkan dokumen perencanaan resmi KTH Sasaka Patengan.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0F4D32] text-white">
                    <th className="p-4 font-semibold rounded-l-[8px]">Petak</th>
                    <th className="p-4 font-semibold">Luas Wilayah</th>
                    <th className="p-4 font-semibold">Zona Pengelolaan</th>
                    <th className="p-4 font-semibold rounded-r-[8px]">Fungsi Utama / Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 font-bold text-[#0F4D32]">Petak 77, 81, 82</td>
                    <td className="p-4 font-medium">±153 ha</td>
                    <td className="p-4"><span className="px-3 py-1 rounded-[6px] text-xs font-bold bg-[#0A8A72] text-white">Konservasi</span></td>
                    <td className="p-4 font-light">Perlindungan mata air & flora endemik</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 font-bold text-[#0F4D32]">Petak 1A & 1B</td>
                    <td className="p-4 font-medium">±83,8 ha</td>
                    <td className="p-4"><span className="px-3 py-1 rounded-[6px] text-xs font-bold bg-[#F59E2A] text-[#17261D]">Jasa Lingkungan</span></td>
                    <td className="p-4 font-light">Rengganis Campsite & Bukit Senyum</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 font-bold text-[#0F4D32]">Petak 84</td>
                    <td className="p-4 font-medium">±26,9 ha</td>
                    <td className="p-4"><span className="px-3 py-1 rounded-[6px] text-xs font-bold bg-[#8AAE45] text-[#17261D]">Agroforestri</span></td>
                    <td className="p-4 font-light">Kebun Kopi Arabika & Tanaman Obat</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 font-bold text-[#0F4D32]">Petak 81 (Lembar Terpisah)</td>
                    <td className="p-4 font-medium">±12,3 ha</td>
                    <td className="p-4"><span className="px-3 py-1 rounded-[6px] text-xs font-bold bg-[#8AAE45] text-[#17261D]">Agroforestri</span></td>
                    <td className="p-4 font-light">Hortikultura & Pembibitan Mandiri</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </RevealOnScroll>
      </section>

    </div>
  );
};
