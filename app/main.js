// NusaData router and page controls: hash routes, economy toggle,
// province search/filter/sort. No network access anywhere.

const ECONOMY_INDICATORS = {
  growth: { series: GDP_GROWTH_SERIES, decimals: 2, sub: "Pemulihan pascapandemi berlanjut: pertumbuhan bertahan di kisaran 5% selama empat tahun berturut-turut." },
  inflation: { series: INFLATION_SERIES, decimals: 2, sub: "Inflasi melonjak ke 5,51% pada 2022 lalu kembali ke dalam sasaran 2,5±1% sejak 2023." },
  poverty: { series: POVERTY_SERIES, decimals: 2, sub: "Kemiskinan Maret turun setiap tahun sejak 2021, mencapai 8,47% pada 2025." }
};

function wireEconomyToggle() {
  const buttons = document.querySelectorAll("[data-economy]");
  if (!buttons.length) return;
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const picked = ECONOMY_INDICATORS[button.dataset.economy];
      buttons.forEach(b => b.classList.toggle("active", b === button));
      document.getElementById("economy-chart-title").textContent = picked.series.title;
      document.getElementById("economy-chart-sub").textContent = picked.sub;
      document.getElementById("economy-chart").innerHTML = barChartSVG(picked.series, { decimals: picked.decimals });
      document.getElementById("economy-chart-source").textContent = "Sumber: " + picked.series.source;
    });
  });
}

function wireProvinceTable() {
  const search = document.getElementById("province-search");
  if (!search) return;
  const regionSelect = document.getElementById("province-region");
  const tbody = document.getElementById("province-rows");
  const count = document.getElementById("province-count");
  const national = PROVINCES.reduce((sum, p) => sum + p.population, 0);
  let sortKey = "population", sortDir = -1;
  function currentRows() {
    const query = search.value.trim().toLowerCase();
    const region = regionSelect.value;
    let rows = PROVINCES.filter(p =>
      (region === "Semua wilayah" || p.region === region) &&
      p.name.toLowerCase().includes(query)
    );
    rows.sort((a, b) => {
      const av = sortKey === "share" ? a.population / national : a[sortKey];
      const bv = sortKey === "share" ? b.population / national : b[sortKey];
      if (typeof av === "string") return av.localeCompare(bv) * sortDir;
      return (av - bv) * sortDir;
    });
    return rows;
  }
  function refresh() {
    const rows = currentRows();
    tbody.innerHTML = provinceRowsHTML(rows);
    count.textContent = `Menampilkan ${rows.length} dari 38 provinsi`;
    document.querySelectorAll("#province-table th.sortable").forEach(th => {
      const arrow = th.querySelector(".arrow");
      const active = th.dataset.sort === sortKey;
      arrow.textContent = active ? (sortDir === 1 ? "▲" : "▼") : "";
      th.setAttribute("aria-sort", active ? (sortDir === 1 ? "ascending" : "descending") : "none");
    });
  }
  search.addEventListener("input", refresh);
  regionSelect.addEventListener("change", refresh);
  document.querySelectorAll("#province-table th.sortable").forEach(th => {
    th.tabIndex = 0;
    function applySort() {
      if (sortKey === th.dataset.sort) sortDir = -sortDir;
      else { sortKey = th.dataset.sort; sortDir = sortKey === "name" || sortKey === "region" ? 1 : -1; }
      refresh();
    }
    th.addEventListener("click", applySort);
    th.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); applySort(); }
    });
  });
}

function wireProvinceCompare() {
  const selectA = document.getElementById("compare-a");
  const selectB = document.getElementById("compare-b");
  if (!selectA || !selectB) return;
  function refreshCompare() {
    const a = PROVINCES.find(p => p.name === selectA.value);
    const b = PROVINCES.find(p => p.name === selectB.value);
    if (!a || !b) return;
    document.getElementById("compare-a-name").textContent = a.name;
    document.getElementById("compare-b-name").textContent = b.name;
    document.getElementById("province-compare").innerHTML = provinceCompareBarsSVG(provinceCompareRows(a, b));
  }
  selectA.addEventListener("change", refreshCompare);
  selectB.addEventListener("change", refreshCompare);
}

function provinceCsvText() {
  const national = PROVINCES.reduce((sum, p) => sum + p.population, 0);
  const lines = ["provinsi,wilayah,penduduk_ribu_2024,pangsa_nasional_persen,ipm_2024,sumber"];
  PROVINCES.slice().sort((a, b) => b.population - a.population).forEach(p => {
    const share = (p.population / national * 100).toFixed(2);
    lines.push([p.name, p.region, p.population.toFixed(1), share, p.ipm.toFixed(2), "BPS proyeksi penduduk & IPM 2024"].join(","));
  });
  return lines.join("\n") + "\n";
}

function wireCsvDownload() {
  document.querySelectorAll("[data-download-csv]").forEach(button => {
    button.addEventListener("click", () => {
      const blob = new Blob([provinceCsvText()], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "nusadata-provinsi-2024.csv";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  });
}

function setActiveNav(route) {
  document.querySelectorAll(".main-nav a").forEach(link => {
    const active = link.dataset.route === route;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function renderRoute() {
  const hash = window.location.hash.replace(/^#\//, "") || "beranda";
  const [route, param] = hash.split("/");
  const app = document.getElementById("app");
  const titles = {
    beranda: "NusaData — Statistik Indonesia dalam Angka",
    penduduk: "Penduduk — NusaData",
    ekonomi: "Ekonomi — NusaData",
    ketenagakerjaan: "Ketenagakerjaan — NusaData",
    kesehatan: "Kesehatan — NusaData",
    pendidikan: "Pendidikan — NusaData",
    wilayah: "Wilayah & Provinsi — NusaData",
    provinsi: "Provinsi — NusaData",
    sumber: "Data & Metode — NusaData"
  };
  document.title = titles[route] || titles.beranda;
  if (route === "penduduk") app.innerHTML = renderPopulationView();
  else if (route === "ekonomi") { app.innerHTML = renderEconomyView(); wireEconomyToggle(); }
  else if (route === "ketenagakerjaan") app.innerHTML = renderLabourView();
  else if (route === "kesehatan") app.innerHTML = renderHealthView();
  else if (route === "pendidikan") app.innerHTML = renderEducationView();
  else if (route === "wilayah") { app.innerHTML = renderRegionsView(); wireProvinceTable(); wireProvinceCompare(); wireCsvDownload(); }
  else if (route === "provinsi") app.innerHTML = renderProvinceDetailView(param || "");
  else if (route === "sumber") { app.innerHTML = renderSourcesView(); wireCsvDownload(); }
  else app.innerHTML = renderHomeView();
  setActiveNav(route === "provinsi" ? "wilayah" : route);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", renderRoute);
renderRoute();
