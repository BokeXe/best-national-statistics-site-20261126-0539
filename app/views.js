// NusaData views: one render function per page, built from data.js + charts.js.

const KPI_TREND_SERIES = {
  "Jumlah penduduk": POPULATION_SERIES,
  "Pertumbuhan ekonomi": GDP_GROWTH_SERIES,
  "Inflasi": INFLATION_SERIES,
  "Pengangguran terbuka": UNEMPLOYMENT_SERIES,
  "Penduduk miskin": POVERTY_SERIES,
  "IPM nasional": IPM_SERIES,
  "Stunting balita": STUNTING_SERIES
};

const KPI_TOPICS = {
  "Jumlah penduduk": "Penduduk",
  "Pertumbuhan ekonomi": "Ekonomi",
  "Inflasi": "Ekonomi",
  "Pengangguran terbuka": "Ketenagakerjaan",
  "Penduduk miskin": "Kesejahteraan",
  "IPM nasional": "Pembangunan manusia",
  "Stunting balita": "Kesehatan",
  "Harapan hidup": "Kesehatan"
};

function nationalPopulationTotal() {
  return PROVINCES.reduce((sum, p) => sum + p.population, 0);
}

function provinceRankMap(key) {
  const ranks = {};
  PROVINCES.slice().sort((a, b) => b[key] - a[key]).forEach((p, i) => { ranks[p.name] = i + 1; });
  return ranks;
}

function miniStatHTML(label, value, note) {
  return `<div class="mini-stat"><span>${label}</span><strong>${value}</strong><small>${note}</small></div>`;
}

function statStripHTML(items, source) {
  return `<div class="stat-strip">${items.map(item => miniStatHTML(item.label, item.value, item.note)).join("")}</div><p class="strip-source">Sumber: ${source}</p>`;
}

function homeRegionPanelHTML() {
  const byPopulation = PROVINCES.slice().sort((a, b) => b.population - a.population);
  const byIpm = PROVINCES.slice().sort((a, b) => b.ipm - a.ipm);
  const largest = byPopulation[0];
  const highestIpm = byIpm[0];
  const lowestIpm = byIpm[byIpm.length - 1];
  return `<aside class="hero-panel" aria-label="Ringkasan wilayah Indonesia">
    <h2>Wilayah dalam angka</h2>
    <p>Pangsa penduduk menurut wilayah, 2024</p>
    ${regionShareMiniSVG(PROVINCES)}
    <div class="hero-highlights">
      <span><strong>${largest.name}</strong> terpadat: ${formatNumberID(largest.population, 1)} ribu</span>
      <span><strong>${highestIpm.name}</strong> IPM tertinggi: ${formatNumberID(highestIpm.ipm, 2)}</span>
      <span><strong>${lowestIpm.name}</strong> IPM terendah: ${formatNumberID(lowestIpm.ipm, 2)}</span>
    </div>
    <p class="hero-panel-source">Sumber: BPS, proyeksi penduduk &amp; IPM 2024</p>
  </aside>`;
}

function kpiCardHTML(kpi) {
  const trend = KPI_TREND_SERIES[kpi.label];
  return `<article class="kpi">
    <p class="kpi-topic">${KPI_TOPICS[kpi.label] || "Nasional"}</p>
    <p class="kpi-label">${kpi.label}</p>
    <div class="kpi-value">${kpi.value} <span class="kpi-unit">${kpi.unit}</span></div>
    <div class="kpi-delta ${kpi.direction}">${kpi.delta}</div>
    ${trend ? `<div class="kpi-trend">${sparklineSVG(trend)}</div>` : ""}
    <div class="kpi-source">Sumber: ${kpi.source}</div>
  </article>`;
}

function factListHTML(facts) {
  const items = facts.map(f =>
    `<li><span>${f.label}<span class="fact-note">${f.note}</span></span><span class="fact-value">${f.value}</span></li>`
  ).join("");
  return `<ul class="fact-list">${items}</ul>`;
}

function chartCardHTML(title, subtitle, svg, source) {
  return `<section class="card">
    <h3>${title}</h3>
    <p class="card-sub">${subtitle}</p>
    <div class="chart-wrap">${svg}</div>
    <p class="chart-caption">Sumber: ${source}</p>
  </section>`;
}

function sectionHeadHTML(title, intro) {
  return `<div class="section-head"><h2>${title}</h2><p>${intro}</p></div>`;
}

function trendTableHTML() {
  const seriesList = [
    { name: "Pertumbuhan PDB (%)", series: GDP_GROWTH_SERIES, decimals: 2 },
    { name: "Inflasi Desember (%)", series: INFLATION_SERIES, decimals: 2 },
    { name: "Penduduk miskin Maret (%)", series: POVERTY_SERIES, decimals: 2 },
    { name: "Pengangguran terbuka Agustus (%)", series: UNEMPLOYMENT_SERIES, decimals: 2 },
    { name: "Indeks Pembangunan Manusia", series: IPM_SERIES, decimals: 2 }
  ];
  const years = [2021, 2022, 2023, 2024, 2025];
  const head = years.map(y => `<th class="num">${y}</th>`).join("");
  const rows = seriesList.map(item => {
    const cells = years.map(y => {
      const point = item.series.points.find(p => p.year === y);
      return `<td class="num">${point ? formatNumberID(point.value, item.decimals) : "—"}</td>`;
    }).join("");
    return `<tr><td>${item.name}</td>${cells}<td>${item.series.source}</td></tr>`;
  }).join("");
  return `<section class="card">
    <h3>Indikator kunci 2021–2025</h3>
    <p class="card-sub">Lima indikator utama dalam satu tabel: ekonomi pulih di kisaran 5%, inflasi kembali ke sasaran, kemiskinan dan pengangguran menurun, dan IPM terus naik.</p>
    <div class="table-wrap"><table class="data-table trend-table">
      <thead><tr><th>Indikator</th>${head}<th>Sumber</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="chart-caption">Sumber: BPS — PDB, IHK, Susenas, Sakernas, dan IPM 2021–2025.</p>
  </section>`;
}

function csvDownloadButtonHTML() {
  return `<button type="button" class="download-button" data-download-csv>Unduh data provinsi (CSV)</button>`;
}

function renderHomeView() {
  const kpis = HEADLINE_KPIS.map(kpiCardHTML).join("");
  const topics = [
    { route: "penduduk", title: "Penduduk", text: "Jumlah, pertumbuhan, fertilitas, dan struktur usia 284,67 juta penduduk.", figure: "284,67 juta jiwa", source: "BPS, SUPAS 2025" },
    { route: "ekonomi", title: "Ekonomi", text: "Pertumbuhan PDB, inflasi, perdagangan, dan kemiskinan nasional.", figure: "PDB tumbuh 5,11%", source: "BPS, 2025" },
    { route: "ketenagakerjaan", title: "Ketenagakerjaan", text: "Angkatan kerja, pengangguran, dan kualitas pekerjaan 153 juta orang.", figure: "TPT 4,85%", source: "BPS, Sakernas Agu 2025" },
    { route: "kesehatan", title: "Kesehatan", text: "Harapan hidup, stunting balita, dan gizi anak di seluruh Indonesia.", figure: "Stunting 19,8%", source: "Kemenkes, SSGI 2024" },
    { route: "pendidikan", title: "Pendidikan", text: "Partisipasi sekolah dari SD sampai SMA dan capaian lama sekolah.", figure: "RLS 9,07 tahun", source: "BPS, 2025" },
    { route: "wilayah", title: "Wilayah & Provinsi", text: "Penduduk dan IPM 38 provinsi, dapat dicari, disaring, dan diurutkan.", figure: "38 provinsi", source: "BPS, 2024" }
  ].map(t => `<a class="topic-tile" href="#/${t.route}">
      <h3>${t.title}</h3><p>${t.text}</p>
      <div class="tile-figure">${t.figure}</div>
      <div class="tile-source">Sumber: ${t.source}</div>
    </a>`).join("");
  return `
  <section class="hero">
    <div class="hero-layout">
      <div>
        <p class="kicker">Portal Statistik Nasional</p>
        <h1>Indonesia dalam angka: 284,67 juta penduduk, ekonomi tumbuh 5,11%</h1>
        <p>NusaData menyajikan statistik resmi Indonesia — penduduk, ekonomi, ketenagakerjaan, kesehatan, pendidikan, dan 38 provinsi — dengan sumber dan tahun pada setiap angka.</p>
        <p class="hero-meta">Data terakhir diperbarui dari rilis BPS, Kemenkes, dan Kemenkeu hingga 2025.</p>
        <div class="hero-chips"><span>38 provinsi</span><span>8 indikator utama</span><span>Sumber resmi 2024–2025</span><span>Setiap angka bersumber &amp; bertahun</span></div>
        <div class="hero-actions"><a class="hero-button primary" href="#/wilayah">Lihat 38 provinsi</a><a class="hero-button" href="#/sumber">Sumber &amp; metode</a></div>
      </div>
      ${homeRegionPanelHTML()}
    </div>
  </section>
  <div class="kpi-grid">${kpis}</div>
  ${trendTableHTML()}
  ${sectionHeadHTML("Sorotan tren", "Dua tren yang membentuk Indonesia hari ini: penduduk yang terus bertambah dan kualitas hidup yang membaik.")}
  <div class="grid-2">
    ${chartCardHTML(POPULATION_SERIES.title, "Dari 237,64 juta pada 2010 menjadi 284,67 juta pada 2025; laju pertumbuhan melambat ke 1,08% per tahun.", lineChartSVG(POPULATION_SERIES, { decimals: 0 }), POPULATION_SERIES.source)}
    ${chartCardHTML(IPM_SERIES.title, "IPM naik ke 75,90 pada 2025 (kategori tinggi), didorong harapan hidup, sekolah, dan pengeluaran per kapita.", lineChartSVG(IPM_SERIES, { decimals: 0 }), IPM_SERIES.source)}
  </div>
  ${sectionHeadHTML("Wilayah dalam angka", "Persebaran penduduk dan pembangunan manusia antarprovinsi menunjukkan ketimpangan yang masih harus dijembatani.")}
  <div class="grid-2">
    ${chartCardHTML("Pangsa penduduk menurut wilayah, 2024", "Jawa menampung lebih dari separuh penduduk Indonesia; Papua dan Maluku bersama-sama sekitar 3%.", regionShareSVG(PROVINCES), "Dihitung NusaData dari BPS, proyeksi penduduk 2024")}
    ${chartCardHTML("Distribusi IPM provinsi, 2024", "Sebagian besar provinsi berada pada kategori IPM tinggi, tetapi Papua Pegunungan masih berada di bawah 60.", ipmDistributionSVG(PROVINCES), "Dihitung NusaData dari BPS, IPM 2024")}
  </div>
  ${sectionHeadHTML("Jelajahi menurut topik", "Enam pintu masuk menuju data yang paling sering dicari warga, pelajar, jurnalis, dan perencana.")}
  <div class="topic-grid">${topics}</div>`;
}

function renderPopulationView() {
  return `
  ${sectionHeadHTML("Penduduk", "Indonesia adalah negara berpenduduk terbesar keempat di dunia. SUPAS 2025 mencatat 284,67 juta jiwa, dengan 55,65% tinggal di Pulau Jawa.")}
  <div class="grid-2">
    ${chartCardHTML(POPULATION_SERIES.title, "Sensus dan survei antar sensus menunjukkan pertumbuhan yang melambat: 1,08% per tahun pada 2020–2025.", lineChartSVG(POPULATION_SERIES, { decimals: 0 }), POPULATION_SERIES.source)}
    <section class="card"><h3>Struktur demografi</h3><p class="card-sub">Bonus demografi masih berlangsung, tetapi penduduk lansia sudah melewati 10%.</p>${factListHTML(DEMOGRAPHY_FACTS)}<p class="chart-caption">Sumber: BPS, SUPAS 2025</p></section>
  </div>
  <div class="note-box">Rasio ketergantungan 45,05 berarti setiap 100 penduduk usia produktif menanggung sekitar 45 penduduk usia nonproduktif. Dengan TFR 2,13 — mendekati tingkat penggantian 2,1 — pertumbuhan penduduk akan terus melambat pada dekade berikutnya. <em>Sumber: BPS, SUPAS 2025.</em></div>`;
}

function renderEconomyView() {
  return `
  ${sectionHeadHTML("Ekonomi", "Ekonomi Indonesia tumbuh 5,11% pada 2025 dengan inflasi terkendali di dalam sasaran Bank Indonesia. Gunakan tombol di bawah untuk berganti indikator.")}
  ${statStripHTML([
    { label: "Pertumbuhan PDB", value: "5,11%", note: "2025" },
    { label: "Inflasi", value: "2,92%", note: "Desember 2025" },
    { label: "Penduduk miskin", value: "8,47%", note: "Maret 2025" },
    { label: "PDB per kapita", value: "Rp83,75 juta", note: "2025" }
  ], "BPS, PDB, IHK, dan Susenas 2025")}
  <section class="card">
    <h3 id="economy-chart-title">${GDP_GROWTH_SERIES.title}</h3>
    <p class="card-sub" id="economy-chart-sub">Pemulihan pascapandemi berlanjut: pertumbuhan bertahan di kisaran 5% selama empat tahun berturut-turut.</p>
    <div class="controls">
      <div class="toggle-group" role="group" aria-label="Pilih indikator ekonomi">
        <button type="button" data-economy="growth" class="active">Pertumbuhan PDB</button>
        <button type="button" data-economy="inflation">Inflasi</button>
        <button type="button" data-economy="poverty">Kemiskinan</button>
      </div>
    </div>
    <div class="chart-wrap" id="economy-chart">${barChartSVG(GDP_GROWTH_SERIES, { decimals: 2 })}</div>
    <p class="chart-caption" id="economy-chart-source">Sumber: ${GDP_GROWTH_SERIES.source}</p>
  </section>
  ${trendTableHTML()}
  <div class="grid-2">
    <section class="card"><h3>Angka kunci ekonomi</h3><p class="card-sub">Skala ekonomi dan kesejahteraan rumah tangga.</p>${factListHTML(ECONOMY_FACTS)}<p class="chart-caption">Sumber: BPS dan Kemenkeu, 2024–2025</p></section>
    ${chartCardHTML(POVERTY_SERIES.title, "Kemiskinan turun ke 8,47% pada Maret 2025, terendah dalam satu dekade terakhir.", lineChartSVG(POVERTY_SERIES, { decimals: 1 }), POVERTY_SERIES.source)}
  </div>`;
}

function renderLabourView() {
  return `
  ${sectionHeadHTML("Ketenagakerjaan", "153,05 juta orang berada di angkatan kerja pada Februari 2025. Pengangguran terbuka turun, tetapi hampir enam dari sepuluh pekerja masih berada di sektor informal.")}
  <div class="grid-2">
    ${chartCardHTML(UNEMPLOYMENT_SERIES.title, "TPT Agustus turun dari 6,49% pada 2021 menjadi 4,85% pada 2025.", barChartSVG(UNEMPLOYMENT_SERIES, { decimals: 2 }), UNEMPLOYMENT_SERIES.source)}
    <section class="card"><h3>Pasar kerja Februari 2025</h3><p class="card-sub">Hasil Sakernas Februari 2025.</p>${factListHTML(LABOUR_FACTS)}<p class="chart-caption">Sumber: BPS, Sakernas Februari 2025</p></section>
  </div>
  <div class="note-box">TPT Februari 2025 sebesar 4,76% adalah yang terendah sejak krisis 1998, namun jumlah penganggur tetap naik menjadi 7,28 juta orang karena angkatan kerja bertambah 3,67 juta orang dalam setahun. <em>Sumber: BPS, Sakernas Februari 2025.</em></div>`;
}

function renderHealthView() {
  return `
  ${sectionHeadHTML("Kesehatan", "Harapan hidup mencapai 74,47 tahun dan stunting balita turun di bawah 20% untuk pertama kalinya, meski kesenjangan antarprovinsi masih lebar.")}
  <div class="grid-2">
    ${chartCardHTML(STUNTING_SERIES.title, "Dari 27,7% pada 2019 menjadi 19,8% pada 2024 — sekitar 357 ribu balita terhindar dari stunting dalam setahun.", lineChartSVG(STUNTING_SERIES, { decimals: 1 }), STUNTING_SERIES.source)}
    <section class="card"><h3>Indikator kesehatan utama</h3><p class="card-sub">Harapan hidup dan gizi anak.</p>${factListHTML(HEALTH_FACTS)}<p class="chart-caption">Sumber: BPS (IPM 2025) dan Kemenkes (SSGI 2024)</p></section>
  </div>
  <div class="note-box">Bali mencatat stunting terendah (8,6%), sedangkan Nusa Tenggara Timur tertinggi (37,0%). Jawa Barat memiliki beban absolut terbesar, sekitar 638 ribu balita stunting, meski prevalensinya 15,9% berada di bawah rata-rata nasional. <em>Sumber: Kemenkes, SSGI 2024.</em></div>`;
}

function renderEducationView() {
  return `
  ${sectionHeadHTML("Pendidikan", "Partisipasi sekolah dasar nyaris universal, tetapi hanya 58,05% anak usia SMA yang bersekolah tepat di jenjangnya.")}
  <div class="grid-2">
    ${chartCardHTML(EDUCATION_LEVELS.title, "APK di atas 100% berarti ada siswa di luar kelompok usia resmi pada jenjang tersebut.", groupedBarSVG(EDUCATION_LEVELS), EDUCATION_LEVELS.source)}
    <section class="card"><h3>Capaian pendidikan</h3><p class="card-sub">Lama sekolah dan partisipasi menurut kelompok usia.</p>${factListHTML(EDUCATION_FACTS)}<p class="chart-caption">Sumber: BPS, Susenas 2024 dan IPM 2025</p></section>
  </div>
  <div class="note-box">Harapan lama sekolah 13,30 tahun berarti anak berusia tujuh tahun berpeluang menempuh pendidikan hingga setara diploma, sementara rata-rata lama sekolah penduduk dewasa adalah 9,07 tahun. <em>Sumber: BPS, IPM 2025.</em></div>`;
}

function provinceSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function ipmBadge(ipm) {
  if (ipm >= 80) return `<span class="badge high">Sangat tinggi</span>`;
  if (ipm >= 70) return `<span class="badge high">Tinggi</span>`;
  if (ipm >= 60) return `<span class="badge mid">Sedang</span>`;
  return `<span class="badge low">Rendah</span>`;
}

function provinceRowsHTML(rows) {
  const national = nationalPopulationTotal();
  const maxPop = Math.max.apply(null, PROVINCES.map(p => p.population));
  const populationRanks = provinceRankMap("population");
  if (!rows.length) return `<tr><td colspan="6" class="empty-state">Tidak ada provinsi yang cocok dengan pencarian. Coba kata kunci atau wilayah lain.</td></tr>`;
  return rows.map(p => {
    const share = p.population / national * 100;
    const ipmDelta = p.ipm - NATIONAL_IPM_2024;
    const deltaText = `${ipmDelta >= 0 ? "+" : "−"}${formatNumberID(Math.abs(ipmDelta), 2)} vs nasional`;
    return `<tr>
      <td class="num rank-cell">${populationRanks[p.name]}</td>
      <td><a class="province-link" href="#/provinsi/${provinceSlug(p.name)}">${p.name}</a></td>
      <td>${p.region}</td>
      <td class="num">${formatNumberID(p.population, 1)}</td>
      <td><span class="share-bar" style="width:${Math.max(3, p.population / maxPop * 90)}px"></span> ${formatNumberID(share, 2)}%</td>
      <td class="num">${formatNumberID(p.ipm, 2)} ${ipmBadge(p.ipm)}<span class="ipm-delta">${deltaText}</span></td>
    </tr>`;
  }).join("");
}

function provinceCompareRows(a, b) {
  const national = PROVINCES.reduce((sum, p) => sum + p.population, 0);
  const maxPop = Math.max(a.population, b.population);
  return [
    { label: "Penduduk (ribu)", aName: a.name, bName: b.name, aShare: a.population / maxPop, bShare: b.population / maxPop, aText: formatNumberID(a.population, 1), bText: formatNumberID(b.population, 1) },
    { label: "Pangsa nasional", aName: a.name, bName: b.name, aShare: (a.population / national * 100) / 20, bShare: (b.population / national * 100) / 20, aText: formatNumberID(a.population / national * 100, 2) + "%", bText: formatNumberID(b.population / national * 100, 2) + "%" },
    { label: "IPM 2024", aName: a.name, bName: b.name, aShare: a.ipm / 100, bShare: b.ipm / 100, aText: formatNumberID(a.ipm, 2), bText: formatNumberID(b.ipm, 2) }
  ];
}

function provinceCompareCardHTML() {
  const sorted = PROVINCES.slice().sort((x, y) => x.name.localeCompare(y.name));
  const options = selected => sorted.map(p => `<option value="${p.name}"${p.name === selected ? " selected" : ""}>${p.name}</option>`).join("");
  const a = PROVINCES.find(p => p.name === "Jawa Barat") || PROVINCES[0];
  const b = PROVINCES.find(p => p.name === "Papua") || PROVINCES[1];
  return `<section class="card">
    <h3>Bandingkan dua provinsi</h3>
    <p class="card-sub">Pilih dua provinsi untuk membandingkan penduduk, pangsa nasional, dan IPM 2024 secara berdampingan.</p>
    <div class="controls">
      <select class="filter-select" id="compare-a" aria-label="Provinsi pertama">${options(a.name)}</select>
      <span class="compare-vs">vs</span>
      <select class="filter-select" id="compare-b" aria-label="Provinsi kedua">${options(b.name)}</select>
    </div>
    <div class="compare-legend"><span class="legend-a">■ <span id="compare-a-name">${a.name}</span></span><span class="legend-b">■ <span id="compare-b-name">${b.name}</span></span></div>
    <div class="chart-wrap" id="province-compare">${provinceCompareBarsSVG(provinceCompareRows(a, b))}</div>
    <p class="chart-caption">Sumber: ${PROVINCE_SOURCE}</p>
  </section>`;
}

function renderRegionsView() {
  const regions = ["Semua wilayah"].concat(Array.from(new Set(PROVINCES.map(p => p.region))));
  const options = regions.map(r => `<option value="${r}">${r}</option>`).join("");
  const sorted = PROVINCES.slice().sort((a, b) => b.population - a.population);
  const byIpm = PROVINCES.slice().sort((a, b) => b.ipm - a.ipm);
  const regionCount = new Set(PROVINCES.map(p => p.region)).size;
  return `
  ${sectionHeadHTML("Wilayah & Provinsi", "38 provinsi dengan jumlah penduduk dan Indeks Pembangunan Manusia. Cari nama provinsi, saring menurut wilayah, atau klik judul kolom untuk mengurutkan. Klik nama provinsi untuk rincian.")}
  ${statStripHTML([
    { label: "Provinsi", value: "38", note: `${regionCount} wilayah` },
    { label: "Total proyeksi 2024", value: `${formatNumberID(nationalPopulationTotal(), 1)} ribu`, note: "jumlah 38 provinsi" },
    { label: "Terpadat", value: sorted[0].name, note: `${formatNumberID(sorted[0].population, 1)} ribu jiwa` },
    { label: "IPM tertinggi", value: byIpm[0].name, note: formatNumberID(byIpm[0].ipm, 2) }
  ], PROVINCE_SOURCE)}
  <p class="compare-strip">Perbandingan cepat: <strong>Jawa Barat</strong> 50.345,2 ribu jiwa · IPM 74,92 vs <strong>Papua</strong> ${formatNumberID((PROVINCES.find(p => p.name === "Papua") || {}).population || 0, 1)} ribu jiwa · IPM ${formatNumberID((PROVINCES.find(p => p.name === "Papua") || {}).ipm || 0, 2)} — bandingkan dua provinsi apa pun pada kartu di bawah tabel. Sumber: BPS, proyeksi penduduk &amp; IPM 2024.</p>
  <section class="card">
    <h3>Tabel provinsi</h3>
    <p class="card-sub">Peringkat menurut jumlah penduduk; jumlah penduduk dalam ribu jiwa (2024) dan IPM 2024.</p>
    <div class="controls">
      <input class="search-box" id="province-search" type="search" placeholder="Cari provinsi, misalnya Papua…" aria-label="Cari provinsi">
      <select class="filter-select" id="province-region" aria-label="Saring wilayah">${options}</select>
      <span class="result-count" id="province-count">Menampilkan 38 dari 38 provinsi</span>
      ${csvDownloadButtonHTML()}
    </div>
    <div class="table-wrap">
      <table class="data-table" id="province-table">
        <thead><tr>
          <th class="num">Peringkat</th>
          <th class="sortable" data-sort="name">Provinsi <span class="arrow"></span></th>
          <th class="sortable" data-sort="region">Wilayah <span class="arrow"></span></th>
          <th class="sortable num" data-sort="population">Penduduk (ribu) <span class="arrow">▼</span></th>
          <th class="sortable" data-sort="share">Pangsa nasional <span class="arrow"></span></th>
          <th class="sortable num" data-sort="ipm">IPM 2024 <span class="arrow"></span></th>
        </tr></thead>
        <tbody id="province-rows">${provinceRowsHTML(sorted)}</tbody>
      </table>
    </div>
    <p class="chart-caption">Sumber: ${PROVINCE_SOURCE} Pangsa nasional dan selisih IPM dihitung NusaData dari data provinsi.</p>
  </section>
  <div class="grid-2">
    ${provinceCompareCardHTML()}
    ${chartCardHTML("Pangsa penduduk menurut wilayah, 2024", "Jawa menampung lebih dari separuh penduduk Indonesia; Papua dan Maluku bersama-sama sekitar 3%.", regionShareSVG(PROVINCES), "Dihitung NusaData dari BPS, proyeksi penduduk 2024")}
  </div>
  <div class="grid-2">
    ${chartCardHTML("Delapan provinsi terpadat, 2024", "Jawa Barat sendiri menampung sekitar seperenam penduduk Indonesia.", provincePopulationTopSVG(PROVINCES), "BPS, proyeksi penduduk 2024")}
    ${chartCardHTML("Distribusi IPM provinsi, 2024", "Kategori IPM menunjukkan kesenjangan pembangunan manusia antarprovinsi.", ipmDistributionSVG(PROVINCES), "Dihitung NusaData dari BPS, IPM 2024")}
  </div>`;
}

function renderProvinceDetailView(slug) {
  const province = PROVINCES.find(p => provinceSlug(p.name) === slug);
  if (!province) {
    return `${sectionHeadHTML("Provinsi tidak ditemukan", "Provinsi yang Anda cari tidak ada dalam daftar 38 provinsi.")}<p><a class="back-link" href="#/wilayah">← Kembali ke tabel provinsi</a></p>`;
  }
  const national = PROVINCES.reduce((sum, p) => sum + p.population, 0);
  const byPopulation = PROVINCES.slice().sort((a, b) => b.population - a.population);
  const byIpm = PROVINCES.slice().sort((a, b) => b.ipm - a.ipm);
  const popRank = byPopulation.indexOf(province) + 1;
  const ipmRank = byIpm.indexOf(province) + 1;
  const share = province.population / national * 100;
  const regionPeers = PROVINCES.filter(p => p.region === province.region && p !== province)
    .sort((a, b) => b.population - a.population);
  const peerRows = regionPeers.map(p =>
    `<tr><td><a class="province-link" href="#/provinsi/${provinceSlug(p.name)}">${p.name}</a></td><td class="num">${formatNumberID(p.population, 1)}</td><td class="num">${formatNumberID(p.ipm, 2)}</td></tr>`
  ).join("");
  const regionPopulation = PROVINCES.filter(p => p.region === province.region).reduce((sum, p) => sum + p.population, 0);
  const maxPopulation = Math.max.apply(null, PROVINCES.map(p => p.population));
  const ipmDelta = province.ipm - NATIONAL_IPM_2024;
  const facts = [
    { label: "Jumlah penduduk 2024", value: `${formatNumberID(province.population, 1)} ribu jiwa`, note: `peringkat ${popRank} dari 38 provinsi` },
    { label: "Pangsa penduduk nasional", value: `${formatNumberID(share, 2)}%`, note: "dihitung dari proyeksi BPS 2024" },
    { label: "Pangsa penduduk wilayah", value: `${formatNumberID(province.population / regionPopulation * 100, 2)}%`, note: `dari total ${province.region}` },
    { label: "IPM 2024", value: formatNumberID(province.ipm, 2), note: `peringkat ${ipmRank} dari 38 provinsi` },
    { label: "Selisih IPM vs nasional", value: `${ipmDelta >= 0 ? "+" : "−"}${formatNumberID(Math.abs(ipmDelta), 2)}`, note: `IPM nasional 2024: ${formatNumberID(NATIONAL_IPM_2024, 2)}` },
    { label: "Wilayah", value: province.region, note: `${regionPeers.length + 1} provinsi dalam wilayah ini` }
  ];
  return `
  <p><a class="back-link" href="#/wilayah">← Semua provinsi</a></p>
  <div class="detail-hero">
    <div>${sectionHeadHTML(province.name, `Provinsi di wilayah ${province.region} dengan ${formatNumberID(province.population, 1)} ribu penduduk pada 2024.`)}</div>
    <div>${ipmBadge(province.ipm)}</div>
  </div>
  ${statStripHTML([
    { label: "Peringkat penduduk", value: `#${popRank} / 38`, note: "proyeksi 2024" },
    { label: "Peringkat IPM", value: `#${ipmRank} / 38`, note: "IPM 2024" },
    { label: "Pangsa nasional", value: `${formatNumberID(share, 2)}%`, note: "dari 38 provinsi" },
    { label: "Selisih IPM", value: `${ipmDelta >= 0 ? "+" : "−"}${formatNumberID(Math.abs(ipmDelta), 2)}`, note: "vs nasional 2024" }
  ], PROVINCE_SOURCE)}
  <div class="grid-2">
    <section class="card"><h3>Angka kunci ${province.name}</h3><p class="card-sub">Penduduk dan pembangunan manusia.</p>${factListHTML(facts)}<p class="chart-caption">Sumber: ${PROVINCE_SOURCE}</p></section>
    ${chartCardHTML(`Posisi ${province.name} dalam konteks nasional`, "IPM dibandingkan dengan rata-rata nasional; penduduk dibandingkan dengan provinsi terpadat.", provinceContextSVG(province, maxPopulation, regionPopulation), PROVINCE_SOURCE)}
  </div>
  <section class="card"><h3>Provinsi lain di ${province.region}</h3><p class="card-sub">Diurutkan menurut jumlah penduduk.</p>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Provinsi</th><th class="num">Penduduk (ribu)</th><th class="num">IPM 2024</th></tr></thead><tbody>${peerRows}</tbody></table></div>
    <p class="chart-caption">Sumber: ${PROVINCE_SOURCE}</p>
  </section>`;
}

function renderSourcesView() {
  const sources = SOURCE_NOTES.map(s => `<li><strong>${s.name}.</strong> ${s.items}</li>`).join("");
  const coverageRows = COVERAGE_ROWS.map(row => `<tr><td>${row.dataset}</td><td>${row.source}</td><td>${row.pages}</td></tr>`).join("");
  return `
  ${sectionHeadHTML("Data & Metode", "NusaData hanya menampilkan angka dari rilis resmi. Halaman ini menjelaskan sumber, definisi, dan batasan setiap indikator.")}
  <section class="card">
    <h3>Cakupan data</h3>
    <p class="card-sub">Setiap halaman topik terhubung ke dataset resmi dan tahun rujukannya.</p>
    <div class="table-wrap"><table class="data-table coverage-table"><thead><tr><th>Dataset</th><th>Sumber &amp; tahun</th><th>Dipakai pada</th></tr></thead><tbody>${coverageRows}</tbody></table></div>
    <div class="controls"><span class="result-count">Data 38 provinsi dapat diunduh untuk diolah lebih lanjut:</span>${csvDownloadButtonHTML()}</div>
  </section>
  <div class="grid-2">
    <section class="card"><h3>Sumber resmi</h3><p class="card-sub">Setiap angka di situs ini dapat ditelusuri ke salah satu rilis berikut.</p><ul class="source-list">${sources}</ul></section>
    <section class="card"><h3>Definisi singkat</h3><p class="card-sub">Istilah yang dipakai pada halaman topik.</p>${factListHTML([
      { label: "TPT", value: "Pengangguran terbuka", note: "persentase angkatan kerja yang tidak bekerja dan mencari pekerjaan" },
      { label: "IPM", value: "Indeks 0–100", note: "gabungan umur harapan hidup, pendidikan, dan pengeluaran per kapita" },
      { label: "APK / APM", value: "Partisipasi sekolah", note: "kasar: semua usia; murni: hanya usia resmi jenjang" },
      { label: "Stunting", value: "Balita pendek", note: "tinggi badan menurut umur di bawah −2 SD standar WHO" },
      { label: "Garis kemiskinan", value: "Rp609.160", note: "per kapita per bulan, Maret 2025 (BPS)" }
    ])}</section>
  </div>
  <div class="note-box">Catatan metode: pangsa penduduk provinsi dan wilayah dihitung NusaData dari proyeksi penduduk BPS 2024 sehingga totalnya 100%. Angka proyeksi dapat berbeda tipis dari data administrasi Dukcapil karena perbedaan konsep (de facto vs de jure). NusaData adalah portal independen dan bukan situs resmi pemerintah; untuk keperluan resmi, rujuk publikasi sumbernya.</div>`;
}
