import { PetakData, TourismSpot, ForestProduct, ActivityItem } from '../types';

export const INITIAL_PETAKS: PetakData[] = [
  {
    id: 'p77-81-82',
    name: 'Petak / Blok 77, 81, 82',
    area: '±153 ha',
    areaNum: 153,
    zone: 'Konservasi',
    description: 'Kawasan inti konservasi perlindungan keanekaragaman hayati, sumber air, dan flora endemik (Puspa, Rasamala). Melibatkan 98 penggarap/petak terdaftar secara partisipatif.',
    units: ['Jalur Pendakian Resmi KTH', 'Zona Perlindungan Mata Air', 'Habitat Satwa Endemik']
  },
  {
    id: 'p1a-1b',
    name: 'Petak / Blok 1A & 1B',
    area: '±83,8 ha',
    areaNum: 83.8,
    zone: 'Jasa Lingkungan',
    description: 'Kawasan pengembangan ekowisata tematik, camping ground, dan pemanfaatan jasa lingkungan dengan 85 penggarap aktif.',
    units: ['Pawon Kang Bima (Mitra: Kang Bima)', 'Bukit Senyum (Mitra: CV. Cipta Pratama Putra)', 'Jalur Pendakian KTH']
  },
  {
    id: 'p84',
    name: 'Petak / Blok 84',
    area: '±26,9 ha',
    areaNum: 26.9,
    zone: 'Agroforestri',
    description: 'Zona pemanfaatan hasil hutan bukan kayu, kopi arabika dataran tinggi, dan agroforestri ramah lingkungan dengan 40 penggarap.',
    units: ['Rengganis Campsite (Mitra: PT. Rengganisti Wilderness Indonesia)', 'Rest Area Ciranganis (Mitra: PT. Asri Rahayu Trisaka)', 'RM SOC & Warung Warga']
  },
  {
    id: 'p81-sep',
    name: 'Petak / Blok 81 (Lembar Terpisah)',
    area: '±12,3 ha',
    areaNum: 12.3,
    zone: 'Agroforestri',
    description: 'Kawasan integrasi wisata existing bersama PT Palawi dan perencanaan strategis (Kantor KTH, Wisata Seni Budaya Nasional, Pembibitan IPB, Tanaman Toga Unpad & IPB).',
    units: ['Ranca Upas (PT Palawi)', 'Onsen Ranca Upas (PT Palawi)', 'Warung Kopi Gunung (PT Palawi)', 'Pusat Pembibitan Mandiri']
  }
];

export const ZONING_SUMMARY = [
  { name: 'Konservasi', percentage: '40%', color: '#0A8A72', desc: 'Perlindungan ekosistem, education park, tanaman endemik, dan pusat penelitian.' },
  { name: 'Jasa Lingkungan (Jasling)', percentage: '30%', color: '#F59E2A', desc: 'Camping ground, cabin & villa, campervan, gondola, rest area, resto & kafe.' },
  { name: 'Agroforestri', percentage: '30%', color: '#8AAE45', desc: 'Pembibitan tanaman keras & buah, kopi, silvaforestri perikanan & domba, serta sertifikasi produk.' }
];

export const INITIAL_TOURISM_SPOTS: TourismSpot[] = [
  {
    id: 'rengganis',
    name: 'Rengganis Campsite',
    category: 'berkemah',
    partner: 'PT. Rengganisti Wilderness Indonesia (RWI)',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
    description: 'Area perkemahan eksklusif di Blok 84 di tengah rerimbunan pohon pinus dengan pemandangan kabut pagi Patengan yang magis.',
    facilities: ['Tenda & perlengkapan sewa', 'Toilet bersih & air hangat', 'Listrik / penerangan malam', 'Mushola', 'Area api unggun'],
    priceRange: 'Rp 35.000 - Rp 250.000 / malam',
    openHours: '24 Jam',
    location: 'Blok 84, Desa Patengan, Rancabali',
    whatsapp: '6281234567890'
  },
  {
    id: 'bukit-senyum',
    name: 'Bukit Senyum',
    category: 'outbound',
    partner: 'CV. Cipta Pratama Putra',
    image: 'https://images.unsplash.com/photo-1511497584788-876761197069?auto=format&fit=crop&w=800&q=80',
    description: 'Titik pandang panorama terbaik menghadap hamparan danau Situ Patengan dan kebun teh hijau dari Blok 1A & 1B.',
    facilities: ['Spot foto instagramable', 'Gazebo santai', 'Flying fox & outbound', 'Kantin lokal', 'Area parkir luas'],
    priceRange: 'Rp 20.000 / orang',
    openHours: '08.00 - 17.00 WIB',
    location: 'Blok 1A & 1B, Desa Patengan, Rancabali',
    whatsapp: '6281234567891'
  },
  {
    id: 'jalur-pendakian',
    name: 'Jalur Pendakian KTH',
    category: 'pendakian',
    partner: 'Usaha Mandiri KTH Sasaka Patengan',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80',
    description: 'Jalur penjelajahan hutan primer dan jelajah rimba dipandu langsung oleh ranger lokal berpengalaman dari anggota KTH.',
    facilities: ['Guide lokal bersertifikat', 'Peta jalur & pos pantau', 'Sewa alat tracking', 'Pos SAR & P3K'],
    priceRange: 'Rp 25.000 / pendaki',
    openHours: '06.00 - 16.00 WIB',
    location: 'Blok 77, Pos Registrasi Utama KTH',
    whatsapp: '6281234567892'
  },
  {
    id: 'pawon-kang-bima',
    name: 'Pawon Kang Bima & RM SOC',
    category: 'kuliner',
    partner: 'Kang Bima & Kang Yana (Warga KTH)',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    description: 'Nikmati sajian kuliner khas Sunda otentik: liwet hutan, sambal dadak petang, nila bakar air tawar segar, dan kopi tubruk khas Patengan.',
    facilities: ['Menu tradisional Sunda', 'Kapasitas 100 orang', 'Suasana kebun asri', 'Wi-Fi gratis'],
    priceRange: 'Rp 15.000 - Rp 75.000 / porsi',
    openHours: '08.00 - 21.00 WIB',
    location: 'Blok 1A & Blok 84, Desa Patengan',
    whatsapp: '6281234567893'
  },
  {
    id: 'rest-area-ciranganis',
    name: 'Rest Area Ciranganis & Warung Warga',
    category: 'kuliner',
    partner: 'PT. Asri Rahayu Trisaka & Masyarakat',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    description: 'Tempat istirahat nyaman bagi wisatawan yang melintas jalur Rancabali, menyediakan oleh-oleh hasil hutan dan jajanan hangat.',
    facilities: ['Parkiran bus & mobil', 'Toilet & mushola representatif', 'Pusat oleh-oleh KTH', 'Gazebo istirahat'],
    priceRange: 'Gratis masuk / Bervariasi',
    openHours: '07.00 - 19.00 WIB',
    location: 'Blok 84, Jl. Raya Patengan - Rancabali',
    whatsapp: '6281234567894'
  },
  {
    id: 'palawi-spot',
    name: 'Ranca Upas, Onsen & Warung Kopi Gunung',
    category: 'berkemah',
    partner: 'PT Palawi / Perhutani',
    image: 'https://images.unsplash.com/photo-1533873984035-25970a074626?auto=format&fit=crop&w=800&q=80',
    description: 'Kawasan wisata ikonik terpadu di Blok 81 yang berdampingan dengan wilayah kerja KTH, menawarkan pemandian air panas alami dan kafe kopi tengah hutan.',
    facilities: ['Penangkaran rusa', 'Kolam air hangat (Onsen)', 'Cafe kopi tengah hutan', 'Outbound area'],
    priceRange: 'Rp 30.000 - Rp 100.000',
    openHours: '24 Jam',
    location: 'Blok 81, Patengan - Rancabali',
    whatsapp: '6281234567895'
  }
];

export const INITIAL_PRODUCTS: ForestProduct[] = [
  {
    id: 'prod-1',
    name: 'Kopi Arabika Patengan (Single Origin)',
    category: 'Kopi',
    price: 'Rp 75.000',
    unit: '250 gram (Biji / Bubuk)',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    description: 'Kopi arabika tumbuh subur di ketinggian 1.600 mdpl di bawah naungan pohon pinus hutan Sasaka Patengan. Memiliki aroma buah segar dan hint caramel.',
    farmerStory: 'Ditanam secara agroforestri oleh kelompok tani lokal di Blok 84 tanpa pestisida kimia.',
    ready: true
  },
  {
    id: 'prod-2',
    name: 'Madu Hutan Lestari Patengan',
    category: 'Madu & Herbal',
    price: 'Rp 120.000',
    unit: '450 ml',
    image: 'https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    description: 'Madu murni yang dihasilkan oleh lebah apis mellifera dan lebah lokal yang menghisap nektar bunga liar hutan pegunungan Patengan.',
    farmerStory: 'Dipanen secara lestari untuk menjaga populasi penyerbuk alami hutan.',
    ready: true
  },
  {
    id: 'prod-3',
    name: 'Teh Hijau Herbal Hutan',
    category: 'Tanaman Obat',
    price: 'Rp 45.000',
    unit: '100 gram',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    description: 'Pucuk daun teh pilihan dari zona penyangga hutan yang dikeringkan secara higienis dengan aroma menenangkan.',
    farmerStory: 'Diolah bersama kelompok perempuan tani hutan (KTHP).',
    ready: true
  },
  {
    id: 'prod-4',
    name: 'Alpukat Mentega Super Patengan',
    category: 'Sayur & Buah',
    price: 'Rp 35.000',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=800&q=80',
    description: 'Buah alpukat bertekstur pulen dan legit, ditanam di lahan agroforestri petak 84.',
    farmerStory: 'Dipanen matang pohon langsung dari kebun anggota kelompok.',
    ready: true
  },
  {
    id: 'prod-5',
    name: 'Bibit Tanaman Rumpun Endemik (Puspa & Rasamala)',
    category: 'Tanaman Obat',
    price: 'Rp 15.000',
    unit: '1 polybag siap tanam',
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=80',
    description: 'Bibit tanaman keras endemik hasil pembibitan mandiri KTH berkolaborasi dengan IPB dan UPT terkait.',
    farmerStory: 'Dikelola oleh unit pembibitan mandiri KTH Sasaka Patengan.',
    ready: true
  }
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    date: 'Sabtu, Juni 2025',
    title: 'Kunjungan & Edukasi Tamu Mancanegara bersama KUPS Ranca Upas',
    category: 'Konservasi',
    summary: 'KTH Sasaka Patengan bersama KUPS Ranca Upas menerima kunjungan studi banding dan edukasi dari tamu undangan mancanegara di bawah tegakan kopi hutan.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    content: 'Diskusi interaktif mengenai praktik perhutanan sosial, zonasi lestari 40% konservasi, 30% jasling, dan 30% agroforestri langsung di lapangan.'
  },
  {
    id: 'act-2',
    date: 'Senin, Mei 2025',
    title: 'Reboisasi KTH Sasaka Patengan bersama Petani, Muspika, BKSDA & LMDH',
    category: 'Konservasi',
    summary: 'Aksi penanaman pohon serentak bersama jajaran Muspika, BKSDA, dan LMDH di wilayah kerja KTH Sasaka Patengan.',
    image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80',
    content: 'Penanaman bibit pohon keras dan endemik untuk memperkuat daerah tangkapan air hulu Sungai Ciwidey.'
  },
  {
    id: 'act-3',
    date: 'Rabu, 5 Februari 2025',
    title: 'Sosialisasi Kepmen 1091 tentang Kemitraan KTH Sasaka Patengan',
    category: 'Kemitraan',
    summary: 'Sosialisasi bersama CDK, Pemda Bandung, Muspika, Nahdlatul Ulama (NU), mitra, dan calon mitra serta petani KTH.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    content: 'Penandatanganan kesepakatan kemitraan strategis untuk mendukung ekowisata berkelanjutan dan kesejahteraan masyarakat sekitar hutan.'
  },
  {
    id: 'act-4',
    date: 'Kamis, Desember 2024',
    title: 'Tradisi Hajat Bumi KTH Sasaka Patengan',
    category: 'Budaya',
    summary: 'Warga KTH bersama petani dan LMDH Desa Patengan menggelar tradisi Hajat Bumi sebagai ungkapan syukur.',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80',
    content: 'Ritual budaya tahunan yang memperkuat ikatan spiritual masyarakat terhadap kelestarian alam dan hasil bumi.'
  },
  {
    id: 'act-5',
    date: 'Kamis, 14 November 2024',
    title: 'Silaturahmi & Konsolidasi SK KHDPK KTH Sasaka Patengan',
    category: 'Pelatihan',
    summary: 'Silaturahmi dan konsolidasi bersama Dirjen PSK, Muspika, Nahdlatul Ulama (NU), Perhutani, masyarakat, dan petani KTH.',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    content: 'Konsolidasi perdana pasca terbitnya SK Kemenhut No. 12400 Tahun 2024 tentang Persetujuan Pengelolaan Perhutanan Sosial KHDPK seluas 276 Ha.'
  }
];
