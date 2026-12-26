import React, { useState } from 'react';
import { OFFICIAL_MEMBERS } from '../data/membersData';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { ShieldCheck, Award, Users, Target, CheckCircle2, FileText, Search, UserCheck } from 'lucide-react';

export const About: React.FC = () => {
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

  const milestones = [
    { year: '2001', title: 'Awal Perintisan Kelompok', desc: 'Pembentukan kelompok tani lokal untuk perlindungan hulu Sungai Ciwidey.' },
    { year: '2023', title: 'Registrasi & Penguatan Kelembagaan', desc: 'No. Reg. 32/04/40/2001/KTH.858/2023 dan pengesahan badan hukum AHU-0011713.AH.01.07.TAHUN 2024.' },
    { year: '2024', title: 'Penerbitan SK Menteri LHK No. 12400', desc: 'Pengukuhan resmi hak kelola area ±276 hektar di Desa Patengan, Rancabali tanggal 8 Oktober 2024.' },
    { year: '2025 - Kini', title: 'Pengembangan Mandiri & Ekowisata', desc: 'Sinergi zonasi konservasi, jasa lingkungan, dan agroforestri bersama mitra strategis.' },
  ];

  return (
    <div className="space-y-24 pb-24 overflow-hidden">
      
      {/* Page Header */}
      <section className="bg-[#0F4D32] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80" alt="Hutan" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-in-up">
          <span className="text-[#F9CE12] text-xs font-bold tracking-widest uppercase">Tentang Kami</span>
          <h1 className="font-['Lora'] font-bold text-3xl sm:text-[48px]">
            Mengenal Lebih Dekat KTH Sasaka Patengan
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl font-light">
            Membangun harmoni antara kelestarian ekosistem hutan lindung dan kesejahteraan ekonomi masyarakat lokal di Rancabali, Bandung.
          </p>
        </div>
      </section>

      {/* Cerita Singkat & Sambutan Ketua */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <RevealOnScroll className="lg:col-span-7 space-y-6">
            <span className="text-[#2E7D46] text-xs font-bold tracking-wider uppercase">Sejarah & Perjuangan</span>
            <h2 className="font-['Lora'] font-bold text-2xl sm:text-[36px] text-[#0F4D32] leading-tight">
              "Hutan bukan warisan nenek moyang, tapi pinjaman anak cucu."
            </h2>
            <p className="text-gray-700 text-base leading-relaxed font-light">
              Kelompok Tani Hutan (KTH) Sasaka Patengan mengelola ±276 hektar kawasan hutan di Desa Patengan, Kecamatan Rancabali, Kabupaten Bandung. Berdasarkan SK Kemenhut No. 12400 Tahun 2024, kami mengelola kawasan dengan pembagian tata kelola lahan secara berkelanjutan: 40% konservasi, 30% jasa lingkungan, dan 30% agroforestri.
            </p>
            <p className="text-gray-700 text-base leading-relaxed font-light">
              Kami membuktikan bahwa melestarikan alam dan mensejahterakan masyarakat adalah dua sisi mata uang yang sama. Setiap kopi dan buah yang tumbuh di bawah tegakan pohon, setiap wisatawan yang bahagia, adalah bukti nyata perjalanan kami.
            </p>

            <div className="bg-[#F4F8F0] p-6 rounded-[16px] border-l-4 border-[#0F4D32] space-y-3 shadow-sm">
              <h3 className="font-['Lora'] font-bold text-lg text-[#0F4D32]">
                Sambutan Ketua KTH Sasaka Patengan
              </h3>
              <blockquote className="text-sm text-gray-700 italic leading-relaxed">
                "Puji syukur kehadirat Allah SWT. Dengan terbitnya SK Persetujuan Perhutanan Sosial HKM Desa Patengan No. 12400 Tahun 2024, ini menjadi tanggung jawab besar kami untuk tetap menjaga, melestarikan, dan memberikan dampak positif bagi masyarakat."
              </blockquote>
              <div className="text-xs font-bold text-[#0F4D32] uppercase tracking-wide">
                — Irwan Maulana (Ketua KTH Sasaka Patengan)
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200} className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] image-zoom-container shadow-2xl border border-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80" 
                alt="Hutan Pinus Patengan" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="modern-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#0F4D32] font-bold text-sm">
                <FileText className="w-5 h-5 text-[#F9CE12]" />
                <span>Legalitas Resmi & SK Pengesahan</span>
              </div>
              <ul className="space-y-2 text-xs text-gray-600 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D46] shrink-0" />
                  <span>SK Kemenhut No. 12400 Tahun 2024</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D46] shrink-0" />
                  <span>No. Reg. 32/04/40/2001/KTH.858/2023</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D46] shrink-0" />
                  <span>AHU-0011713.AH.01.07.TAHUN 2024</span>
                </li>
                <li className="text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                  Total Anggota: 136 Kepala Keluarga (124 Laki-laki, 12 Perempuan)
                </li>
              </ul>
            </div>
          </RevealOnScroll>

        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-white py-20 border-y border-gray-200">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#2E7D46] text-xs font-bold tracking-wider uppercase">Arah & Tujuan</span>
            <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
              Visi & Misi Pengelolaan Hutan
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <RevealOnScroll delay={100} className="h-full">
              <div className="bg-[#F4F8F0] p-10 rounded-[20px] border border-[#2E7D46]/20 space-y-5 h-full shadow-sm">
                <div className="w-14 h-14 rounded-[14px] bg-[#0F4D32] text-[#F9CE12] flex items-center justify-center">
                  <Target className="w-7 h-7" />
                </div>
                <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32]">Visi Utama</h3>
                <p className="text-gray-700 text-base leading-relaxed font-light">
                  "Pionir pengelolaan hutan berbasis keseimbangan ekologis-ekonomi untuk kemandirian kelompok dan keberlanjutan ekosistem."
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200} className="h-full">
              <div className="bg-[#F4F8F0] p-10 rounded-[20px] border border-[#2E7D46]/20 space-y-5 h-full shadow-sm">
                <div className="w-14 h-14 rounded-[14px] bg-[#0F4D32] text-[#F9CE12] flex items-center justify-center">
                  <Award className="w-7 h-7" />
                </div>
                <h3 className="font-['Lora'] font-bold text-2xl text-[#0F4D32]">Misi Pengelolaan</h3>
                <ul className="space-y-3 text-sm text-gray-700 font-light">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span>Mengoptimalkan Jasa lingkungan ramah lingkungan untuk pendapatan berkelanjutan.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span>Mengembangkan agroforestri ramah biodiversitas.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span>Memperkuat konservasi keanekaragaman hayati endemik.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D46] shrink-0 mt-0.5" />
                    <span>Membangun SDM dan kapasitas petani melalui literasi ekosistem dan pelatihan.</span>
                  </li>
                </ul>
              </div>
            </RevealOnScroll>

          </div>

        </div>
      </section>

      {/* Garis Waktu (Timeline) */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[#2E7D46] text-xs font-bold tracking-wider uppercase">Perjalanan Kelembagaan</span>
          <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
            Garis Waktu KTH Sasaka Patengan
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {milestones.map((m, idx) => (
            <RevealOnScroll key={idx} delay={idx * 150} className="h-full">
              <div className="modern-card p-8 space-y-4 h-full">
                <span className="font-['Lora'] font-bold text-3xl text-[#2E7D46] block">{m.year}</span>
                <h3 className="font-['Lora'] font-bold text-lg text-[#0F4D32]">{m.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed font-light">{m.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Daftar Anggota Resmi SK (136 KK) */}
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

      {/* Susunan Pengurus */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[#2E7D46] text-xs font-bold tracking-wider uppercase">Struktur Organisasi</span>
          <h2 className="font-['Lora'] font-bold text-3xl sm:text-[40px] text-[#0F4D32]">
            Pengurus KTH Sasaka Patengan
          </h2>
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

    </div>
  );
};
