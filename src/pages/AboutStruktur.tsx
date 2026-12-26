import React, { useState } from 'react';
import { OFFICIAL_MEMBERS } from '../data/membersData';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Users, Search, UserCheck } from 'lucide-react';

export const AboutStruktur: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMembers = OFFICIAL_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const committee = [
    { name: 'Irwan Maulana', role: 'Ketua Kelompok Tani Hutan (KTH)', desc: 'Memimpin visi pengelolaan lestari dan koordinasi kemandirian warga.' },
    { name: 'Bpk. Dadan Ramdani', role: 'Sekretaris & Administrasi Krew', desc: 'Mengelola legalitas, perizinan, dan tata kelola administrasi petak.' },
    { name: 'Ibu Hj. Siti Nurhayati', role: 'Bendahara & Unit Usaha Tani', desc: 'Mengkoordinasikan keuangan kelompok dan pemasaran hasil hutan.' },
    { name: 'Bpk. Ujang Suhendar', role: 'Koordinator Lapangan & Pengamanan Hutan', desc: 'Mengawasi tapal batas petak, zona konservasi, dan keamanan kawasan.' },
  ];

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tentang Sasaka • Struktur Organisasi</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">Struktur Organisasi & Keanggotaan</h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Susunan kepengurusan partisipatif dan daftar 136 Kepala Keluarga anggota resmi pengelola KTH Sasaka Patengan.
          </p>
        </div>
      </section>

      {/* Susunan Pengurus */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[#2E7D46] text-xs font-bold tracking-wider uppercase">Kepengurusan Inti</span>
          <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">Pengurus KTH Sasaka Patengan</h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {committee.map((c, idx) => (
            <RevealOnScroll key={idx} delay={idx * 150} className="h-full">
              <div className="modern-card p-8 text-center space-y-5 h-full flex flex-col justify-between">
                <div className="w-20 h-20 rounded-full bg-[#F4F8F0] text-[#0F4D32] flex items-center justify-center mx-auto text-xl font-bold border-2 border-[#2E7D46]/30 shadow-sm">
                  <Users className="w-9 h-9 text-[#2E7D46]" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-['Lora'] font-bold text-xl text-[#0F4D32]">{c.name}</h3>
                  <span className="text-xs text-[#2E7D46] font-bold block uppercase tracking-wider">{c.role}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed font-light">{c.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Daftar Anggota SK */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="modern-card p-8 sm:p-12 space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-gray-100 pb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#2E7D46] uppercase mb-1">
                  <UserCheck className="w-4 h-4" />
                  <span>Transparansi Keanggotaan</span>
                </div>
                <h3 className="font-['Lora'] font-bold text-2xl sm:text-3xl text-[#0F4D32]">
                  Daftar Anggota Kelompok Tani Hutan (SK 136 KK)
                </h3>
              </div>
              
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  placeholder="Cari nama atau wilayah..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-[12px] border border-gray-300 focus:outline-none focus:border-[#0F4D32] text-sm bg-gray-50/50"
                />
              </div>
            </div>

            <div className="overflow-x-auto max-h-[420px] overflow-y-auto rounded-[12px] border border-gray-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="sticky top-0 bg-[#0F4D32] text-white">
                  <tr>
                    <th className="p-4 font-semibold">No</th>
                    <th className="p-4 font-semibold">Nama Kepala Keluarga</th>
                    <th className="p-4 font-semibold">L/P</th>
                    <th className="p-4 font-semibold">NIK (Tersensor)</th>
                    <th className="p-4 font-semibold">Wilayah / Alamat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white text-gray-700">
                  {filteredMembers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-10 text-gray-500">Anggota tidak ditemukan.</td>
                    </tr>
                  ) : (
                    filteredMembers.map((m) => (
                      <tr key={m.no} className="hover:bg-[#F4F8F0]/50 transition-colors">
                        <td className="p-4 text-xs text-gray-500">{m.no}</td>
                        <td className="p-4 font-bold text-[#0F4D32]">{m.name}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-[6px] text-xs font-bold ${m.gender === 'L' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800'}`}>
                            {m.gender}
                          </span>
                        </td>
                        <td className="p-4 font-mono text-xs text-gray-600">{m.nikMasked}</td>
                        <td className="p-4 text-xs">{m.address}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="text-xs text-gray-500 italic text-right font-light">
              * Menampilkan sampel representatif dari total 136 Kepala Keluarga dalam Lampiran SK Kemenhut No. 12400 Tahun 2024.
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
};
