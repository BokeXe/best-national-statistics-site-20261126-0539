// NusaData dataset: every figure carries its official source and year.
// Values are transcribed from the cited BPS / Kemenkes / Kemenkeu releases.

const POPULATION_SERIES = {
  title: "Jumlah penduduk Indonesia",
  unit: "juta jiwa",
  source: "BPS — Sensus Penduduk 2010 & 2020, SUPAS 2015 & 2025",
  points: [
    { year: 2010, value: 237.64 },
    { year: 2015, value: 255.18 },
    { year: 2020, value: 270.20 },
    { year: 2025, value: 284.67 }
  ]
};

const GDP_GROWTH_SERIES = {
  title: "Pertumbuhan ekonomi (PDB, yoy)",
  unit: "%",
  source: "BPS — Produk Domestik Bruto Indonesia",
  points: [
    { year: 2021, value: 3.70 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 }
  ]
};

const INFLATION_SERIES = {
  title: "Inflasi Desember (yoy)",
  unit: "%",
  source: "BPS — Indeks Harga Konsumen",
  points: [
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
    { year: 2025, value: 2.92 }
  ]
};

const POVERTY_SERIES = {
  title: "Penduduk miskin (Maret)",
  unit: "% penduduk",
  source: "BPS — Susenas Maret",
  points: [
    { year: 2021, value: 10.14 },
    { year: 2022, value: 9.54 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 9.03 },
    { year: 2025, value: 8.47 }
  ]
};

const UNEMPLOYMENT_SERIES = {
  title: "Tingkat pengangguran terbuka (Agustus)",
  unit: "% angkatan kerja",
  source: "BPS — Sakernas Agustus",
  points: [
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
    { year: 2025, value: 4.85 }
  ]
};

const STUNTING_SERIES = {
  title: "Prevalensi stunting balita",
  unit: "% balita",
  source: "Kementerian Kesehatan — SSGI & SKI",
  points: [
    { year: 2019, value: 27.7 },
    { year: 2021, value: 24.4 },
    { year: 2022, value: 21.6 },
    { year: 2023, value: 21.5 },
    { year: 2024, value: 19.8 }
  ]
};

const IPM_SERIES = {
  title: "Indeks Pembangunan Manusia",
  unit: "indeks",
  source: "BPS — Indeks Pembangunan Manusia",
  points: [
    { year: 2021, value: 73.16 },
    { year: 2022, value: 73.77 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.90 }
  ]
};

const HEADLINE_KPIS = [
  { label: "Jumlah penduduk", value: "284,67", unit: "juta jiwa", delta: "+1,08% per tahun", direction: "flat", source: "BPS, SUPAS 2025" },
  { label: "Pertumbuhan ekonomi", value: "5,11", unit: "% (2025)", delta: "▲ 0,08 poin dari 2024", direction: "up", source: "BPS, PDB 2025" },
  { label: "Inflasi", value: "2,92", unit: "% (Des 2025)", delta: "dalam sasaran 2,5±1%", direction: "flat", source: "BPS, IHK 2025" },
  { label: "Pengangguran terbuka", value: "4,85", unit: "% (Agu 2025)", delta: "▼ 0,06 poin dari 2024", direction: "up", source: "BPS, Sakernas 2025" },
  { label: "Penduduk miskin", value: "8,47", unit: "% (Mar 2025)", delta: "▼ 0,56 poin dari 2024", direction: "up", source: "BPS, Susenas 2025" },
  { label: "IPM nasional", value: "75,90", unit: "kategori tinggi", delta: "▲ 0,88 poin dari 2024", direction: "up", source: "BPS, IPM 2025" },
  { label: "Stunting balita", value: "19,8", unit: "% (2024)", delta: "▼ 1,7 poin dari 2023", direction: "up", source: "Kemenkes, SSGI 2024" },
  { label: "Harapan hidup", value: "74,47", unit: "tahun (2025)", delta: "▲ 0,32 tahun dari 2024", direction: "up", source: "BPS, IPM 2025" }
];

// Population: BPS projections 2024 (thousands). IPM: BPS 2024.
const PROVINCES = [
  { name: "Aceh", region: "Sumatera", population: 5684.8, ipm: 75.36 },
  { name: "Sumatera Utara", region: "Sumatera", population: 15588.5, ipm: 75.76 },
  { name: "Sumatera Barat", region: "Sumatera", population: 5836.2, ipm: 76.43 },
  { name: "Riau", region: "Sumatera", population: 6642.9, ipm: 75.67 },
  { name: "Jambi", region: "Sumatera", population: 3724.6, ipm: 74.36 },
  { name: "Sumatera Selatan", region: "Sumatera", population: 8837.3, ipm: 73.84 },
  { name: "Bengkulu", region: "Sumatera", population: 2115.6, ipm: 74.91 },
  { name: "Lampung", region: "Sumatera", population: 9419.5, ipm: 73.13 },
  { name: "Kepulauan Bangka Belitung", region: "Sumatera", population: 1500.0, ipm: 74.55 },
  { name: "Kepulauan Riau", region: "Sumatera", population: 2203.2, ipm: 79.89 },
  { name: "DKI Jakarta", region: "Jawa", population: 10684.9, ipm: 84.15 },
  { name: "Jawa Barat", region: "Jawa", population: 50345.2, ipm: 74.92 },
  { name: "Jawa Tengah", region: "Jawa", population: 37892.3, ipm: 73.87 },
  { name: "DI Yogyakarta", region: "Jawa", population: 3761.9, ipm: 81.62 },
  { name: "Jawa Timur", region: "Jawa", population: 41814.5, ipm: 75.35 },
  { name: "Banten", region: "Jawa", population: 12431.4, ipm: 76.35 },
  { name: "Bali", region: "Bali & Nusa Tenggara", population: 4461.3, ipm: 78.63 },
  { name: "Nusa Tenggara Barat", region: "Bali & Nusa Tenggara", population: 5646.0, ipm: 73.10 },
  { name: "Nusa Tenggara Timur", region: "Bali & Nusa Tenggara", population: 5656.0, ipm: 69.14 },
  { name: "Kalimantan Barat", region: "Kalimantan", population: 5623.3, ipm: 71.19 },
  { name: "Kalimantan Tengah", region: "Kalimantan", population: 2809.7, ipm: 74.28 },
  { name: "Kalimantan Selatan", region: "Kalimantan", population: 4273.4, ipm: 75.19 },
  { name: "Kalimantan Timur", region: "Kalimantan", population: 4045.6, ipm: 78.79 },
  { name: "Kalimantan Utara", region: "Kalimantan", population: 739.8, ipm: 73.41 },
  { name: "Sulawesi Utara", region: "Sulawesi", population: 2701.0, ipm: 75.68 },
  { name: "Sulawesi Tengah", region: "Sulawesi", population: 3108.2, ipm: 72.24 },
  { name: "Sulawesi Selatan", region: "Sulawesi", population: 9463.4, ipm: 75.18 },
  { name: "Sulawesi Tenggara", region: "Sulawesi", population: 2793.0, ipm: 73.62 },
  { name: "Gorontalo", region: "Sulawesi", population: 1237.2, ipm: 72.01 },
  { name: "Sulawesi Barat", region: "Sulawesi", population: 1489.3, ipm: 70.46 },
  { name: "Maluku", region: "Maluku", population: 1941.9, ipm: 73.40 },
  { name: "Maluku Utara", region: "Maluku", population: 1363.0, ipm: 71.84 },
  { name: "Papua Barat", region: "Papua", population: 577.9, ipm: 67.69 },
  { name: "Papua Barat Daya", region: "Papua", population: 627.1, ipm: 69.65 },
  { name: "Papua", region: "Papua", population: 1062.2, ipm: 73.83 },
  { name: "Papua Selatan", region: "Papua", population: 543.5, ipm: 68.86 },
  { name: "Papua Tengah", region: "Papua", population: 1435.0, ipm: 60.25 },
  { name: "Papua Pegunungan", region: "Papua", population: 1454.8, ipm: 54.43 }
];

const PROVINCE_SOURCE = "Jumlah penduduk: BPS, proyeksi penduduk 2024 (ribu jiwa). IPM: BPS, Indeks Pembangunan Manusia 2024.";

const DEMOGRAPHY_FACTS = [
  { label: "Penduduk di Pulau Jawa", value: "55,65%", note: "dari total nasional (SUPAS 2025)" },
  { label: "Laju pertumbuhan penduduk", value: "1,08% / tahun", note: "2020–2025, melambat dari 1,10%" },
  { label: "Angka fertilitas total (TFR)", value: "2,13", note: "mendekati tingkat penggantian 2,1" },
  { label: "Rasio ketergantungan", value: "45,05", note: "per 100 penduduk usia produktif" },
  { label: "Penduduk lansia (60+)", value: "11,97%", note: "Indonesia memasuki fase ageing population" },
  { label: "Kematian bayi", value: "14,12", note: "per 1.000 kelahiran hidup" },
  { label: "Kematian ibu", value: "144", note: "per 100.000 kelahiran hidup" }
];

const ECONOMY_FACTS = [
  { label: "PDB per kapita 2025", value: "Rp83,75 juta", note: "setara US$5.082 (BPS)" },
  { label: "PDB nominal 2024", value: "US$1.396,3 miliar", note: "ekonomi terbesar ke-8 dunia (PPP US$4,10 triliun)" },
  { label: "Surplus neraca perdagangan 2025", value: "US$46,0 miliar", note: "Januari–Desember 2025 (BPS/DJBC)" },
  { label: "Penduduk miskin Mar 2025", value: "23,85 juta orang", note: "8,47% penduduk; garis kemiskinan Rp609.160/kapita/bulan" },
  { label: "Kemiskinan ekstrem Mar 2025", value: "0,85%", note: "2,38 juta orang (garis US$2,15 PPP 2017)" }
];

const LABOUR_FACTS = [
  { label: "Angkatan kerja Feb 2025", value: "153,05 juta orang", note: "naik 3,67 juta dari Feb 2024 (Sakernas)" },
  { label: "Penduduk bekerja Feb 2025", value: "145,77 juta orang", note: "naik 3,59 juta dari Feb 2024" },
  { label: "Penganggur Feb 2025", value: "7,28 juta orang", note: "TPT 4,76%; laki-laki 4,98%, perempuan 4,41%" },
  { label: "TPAK Feb 2025", value: "70,60%", note: "naik 0,80 poin dari Feb 2024" },
  { label: "Pekerja informal Feb 2025", value: "59,40%", note: "86,58 juta orang; formal 40,60%" },
  { label: "Rata-rata upah buruh Feb 2025", value: "Rp3,09 juta/bulan", note: "BPS, Sakernas Februari 2025" }
];

const HEALTH_FACTS = [
  { label: "Umur harapan hidup 2025", value: "74,47 tahun", note: "naik dari 74,15 tahun pada 2024 (BPS)" },
  { label: "Stunting balita 2024", value: "19,8%", note: "sekitar 4,4 juta balita (SSGI 2024)" },
  { label: "Stunting terendah", value: "Bali 8,6%", note: "SSGI 2024" },
  { label: "Stunting tertinggi", value: "NTT 37,0%", note: "disusul Sulawesi Barat 35,4% (SSGI 2024)" },
  { label: "ASI eksklusif 0–5 bulan", value: "74,73%", note: "SSGI 2024" }
];

const EDUCATION_FACTS = [
  { label: "Rata-rata lama sekolah 2025", value: "9,07 tahun", note: "penduduk 25+ (BPS)" },
  { label: "Harapan lama sekolah 2025", value: "13,30 tahun", note: "setara diploma (BPS)" },
  { label: "APS usia 7–12 tahun 2024", value: "99,56%", note: "Susenas 2024" },
  { label: "APS usia 13–15 tahun 2024", value: "98,91%", note: "Susenas 2024" },
  { label: "APS usia 16–18 tahun 2024", value: "86,04%", note: "Susenas 2024" },
  { label: "APM SMA/sederajat 2024", value: "58,05%", note: "APK 86,17% (Susenas 2024)" },
  { label: "Melek aksara 15+ tahun 2025", value: "97,1%", note: "BPS 2025" }
];

const EDUCATION_LEVELS = {
  title: "Partisipasi pendidikan menurut jenjang, 2024",
  unit: "%",
  source: "BPS — Susenas 2024 (APK dan APM)",
  categories: ["SD/MI", "SMP/MTs", "SMA/SMK/MA"],
  apk: [106.34, 88.28, 86.17],
  apm: [98.35, 80.49, 58.05]
};

const NATIONAL_IPM_2024 = 75.02;

const COVERAGE_ROWS = [
  { dataset: "Penduduk dan demografi", source: "BPS, SUPAS 2025", pages: "Beranda, Penduduk" },
  { dataset: "Pertumbuhan ekonomi dan inflasi", source: "BPS, PDB & IHK 2025", pages: "Beranda, Ekonomi" },
  { dataset: "Kemiskinan", source: "BPS, Susenas Maret 2025", pages: "Ekonomi" },
  { dataset: "Ketenagakerjaan", source: "BPS, Sakernas 2025", pages: "Ketenagakerjaan" },
  { dataset: "Kesehatan dan gizi anak", source: "Kemenkes, SSGI 2024; BPS, IPM 2025", pages: "Kesehatan" },
  { dataset: "Pendidikan", source: "BPS, Susenas 2024 & IPM 2025", pages: "Pendidikan" },
  { dataset: "Penduduk dan IPM provinsi", source: "BPS, proyeksi penduduk & IPM 2024", pages: "Wilayah, Provinsi" }
];

const SOURCE_NOTES = [
  { name: "Badan Pusat Statistik (BPS)", items: "Sensus Penduduk 2010 & 2020; SUPAS 2015 & 2025; Proyeksi Penduduk 2020–2050; PDB dan IHK 2021–2025; Sakernas Februari & Agustus 2025; Susenas Maret 2025; Indeks Pembangunan Manusia 2024–2025." },
  { name: "Kementerian Kesehatan (Kemenkes)", items: "Survei Status Gizi Indonesia (SSGI) 2024 dan Survei Kesehatan Indonesia (SKI) 2023 untuk prevalensi stunting dan ASI eksklusif." },
  { name: "Kementerian Keuangan & DJBC", items: "Realisasi APBN 2025 dan data perdagangan Desember 2025 untuk surplus neraca perdagangan." },
  { name: "Ditjen Dukcapil Kemendagri", items: "Data Kependudukan Bersih Semester I 2024 sebagai pembanding persebaran penduduk antarpulau." }
];
