// NusaData chart builders: inline SVG generated from the data in data.js.
// Every chart draws axis labels and gridlines; captions are added by views.

const CHART_COLORS = { main: "#1b365e", accent: "#b91c2e", soft: "#7d92b5", grid: "#e3e9f1", axis: "#68748c" };

function formatNumberID(value, decimals) {
  const fixed = Math.abs(value).toFixed(decimals);
  const parts = fixed.split(".");
  const grouped = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const sign = value < 0 ? "-" : "";
  return sign + grouped + (parts[1] ? "," + parts[1] : "");
}

function niceScale(minValue, maxValue) {
  const span = maxValue - minValue || 1;
  const stepBase = Math.pow(10, Math.floor(Math.log10(span / 4)));
  const steps = [1, 2, 2.5, 5, 10];
  let step = stepBase * 10;
  for (const s of steps) {
    if (span / (stepBase * s) <= 5) { step = stepBase * s; break; }
  }
  const lo = Math.floor(minValue / step) * step;
  const hi = Math.ceil(maxValue / step) * step;
  return { lo, hi, step };
}

function lineChartSVG(series, options) {
  const opts = options || {};
  const width = 720, height = 300;
  const padL = 52, padR = 18, padT = 18, padB = 38;
  const values = series.points.map(p => p.value);
  const rawMin = opts.zeroBase ? 0 : Math.min.apply(null, values);
  const scale = niceScale(rawMin, Math.max.apply(null, values));
  const decimals = opts.decimals != null ? opts.decimals : 1;
  const x = i => padL + (width - padL - padR) * (i / (series.points.length - 1));
  const y = v => padT + (height - padT - padB) * (1 - (v - scale.lo) / (scale.hi - scale.lo));
  let grid = "", labels = "";
  for (let v = scale.lo; v <= scale.hi + 1e-9; v += scale.step) {
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="${CHART_COLORS.grid}"/>`;
    labels += `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11.5" fill="${CHART_COLORS.axis}">${formatNumberID(v, decimals)}</text>`;
  }
  let xLabels = "", dots = "";
  series.points.forEach((p, i) => {
    xLabels += `<text x="${x(i)}" y="${height - 14}" text-anchor="middle" font-size="11.5" fill="${CHART_COLORS.axis}">${p.year}</text>`;
    dots += `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.6" fill="${CHART_COLORS.accent}"><title>${p.year}: ${formatNumberID(p.value, decimals)} ${series.unit}</title></circle>`;
  });
  const path = series.points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const area = `${path} L${x(series.points.length - 1).toFixed(1)},${y(scale.lo).toFixed(1)} L${x(0).toFixed(1)},${y(scale.lo).toFixed(1)} Z`;
  const last = series.points[series.points.length - 1];
  const endLabel = `<text x="${x(series.points.length - 1) - 4}" y="${y(last.value) - 10}" text-anchor="end" font-size="13" font-weight="700" fill="${CHART_COLORS.main}">${formatNumberID(last.value, decimals)}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${series.title}">${grid}${labels}<path d="${area}" fill="${CHART_COLORS.main}" opacity="0.08"/><path d="${path}" fill="none" stroke="${CHART_COLORS.main}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>${dots}${endLabel}${xLabels}<text x="${padL}" y="12" font-size="11" fill="${CHART_COLORS.axis}">${series.unit}</text></svg>`;
}

function barChartSVG(series, options) {
  const opts = options || {};
  const width = 720, height = 300;
  const padL = 52, padR = 18, padT = 22, padB = 38;
  const values = series.points.map(p => p.value);
  const scale = niceScale(0, Math.max.apply(null, values));
  const decimals = opts.decimals != null ? opts.decimals : 1;
  const band = (width - padL - padR) / series.points.length;
  const barW = Math.min(64, band * 0.58);
  const y = v => padT + (height - padT - padB) * (1 - (v - scale.lo) / (scale.hi - scale.lo));
  let grid = "", labels = "", bars = "";
  for (let v = scale.lo; v <= scale.hi + 1e-9; v += scale.step) {
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="${CHART_COLORS.grid}"/>`;
    labels += `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11.5" fill="${CHART_COLORS.axis}">${formatNumberID(v, decimals)}</text>`;
  }
  series.points.forEach((p, i) => {
    const cx = padL + band * i + band / 2;
    const isLast = i === series.points.length - 1;
    bars += `<rect x="${cx - barW / 2}" y="${y(p.value)}" width="${barW}" height="${y(scale.lo) - y(p.value)}" rx="3" fill="${isLast ? CHART_COLORS.accent : CHART_COLORS.main}"><title>${p.year}: ${formatNumberID(p.value, decimals)} ${series.unit}</title></rect>`;
    bars += `<text x="${cx}" y="${y(p.value) - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="${CHART_COLORS.main}">${formatNumberID(p.value, decimals)}</text>`;
    bars += `<text x="${cx}" y="${height - 14}" text-anchor="middle" font-size="11.5" fill="${CHART_COLORS.axis}">${p.year}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${series.title}">${grid}${labels}${bars}<text x="${padL}" y="12" font-size="11" fill="${CHART_COLORS.axis}">${series.unit}</text></svg>`;
}

function groupedBarSVG(data) {
  const width = 720, height = 320;
  const padL = 46, padR = 18, padT = 34, padB = 40;
  const scale = niceScale(0, 110);
  const band = (width - padL - padR) / data.categories.length;
  const barW = Math.min(52, band * 0.3);
  const y = v => padT + (height - padT - padB) * (1 - (v - scale.lo) / (scale.hi - scale.lo));
  let grid = "", labels = "", bars = "";
  for (let v = scale.lo; v <= scale.hi + 1e-9; v += scale.step) {
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="${CHART_COLORS.grid}"/>`;
    labels += `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11.5" fill="${CHART_COLORS.axis}">${formatNumberID(v, 0)}</text>`;
  }
  data.categories.forEach((cat, i) => {
    const cx = padL + band * i + band / 2;
    const pairs = [
      { value: data.apk[i], color: CHART_COLORS.main, dx: -barW - 3, label: "APK" },
      { value: data.apm[i], color: CHART_COLORS.accent, dx: 3, label: "APM" }
    ];
    pairs.forEach(bar => {
      bars += `<rect x="${cx + bar.dx}" y="${y(bar.value)}" width="${barW}" height="${y(scale.lo) - y(bar.value)}" rx="3" fill="${bar.color}"><title>${cat} ${bar.label}: ${formatNumberID(bar.value, 2)}%</title></rect>`;
      bars += `<text x="${cx + bar.dx + barW / 2}" y="${y(bar.value) - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="${CHART_COLORS.main}">${formatNumberID(bar.value, 1)}</text>`;
    });
    bars += `<text x="${cx}" y="${height - 14}" text-anchor="middle" font-size="12.5" fill="${CHART_COLORS.axis}">${cat}</text>`;
  });
  const legend = `<rect x="${padL}" y="8" width="12" height="12" fill="${CHART_COLORS.main}"/><text x="${padL + 17}" y="18" font-size="12" fill="${CHART_COLORS.axis}">APK (kasar)</text><rect x="${padL + 120}" y="8" width="12" height="12" fill="${CHART_COLORS.accent}"/><text x="${padL + 137}" y="18" font-size="12" fill="${CHART_COLORS.axis}">APM (murni)</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${data.title}">${grid}${labels}${bars}${legend}</svg>`;
}

function sparklineSVG(series) {
  const width = 220, height = 44, pad = 4;
  const values = series.points.map(p => p.value);
  const lo = Math.min.apply(null, values), hi = Math.max.apply(null, values);
  const x = i => pad + (width - pad * 2) * (i / (series.points.length - 1));
  const y = v => height - pad - (height - pad * 2) * ((v - lo) / ((hi - lo) || 1));
  const path = series.points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const area = `${path} L${x(series.points.length - 1).toFixed(1)},${height - pad} L${x(0).toFixed(1)},${height - pad} Z`;
  const last = series.points[series.points.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Tren ${series.title}"><path d="${area}" fill="${CHART_COLORS.main}" opacity="0.10"/><path d="${path}" fill="none" stroke="${CHART_COLORS.main}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(series.points.length - 1)}" cy="${y(last.value)}" r="3.2" fill="${CHART_COLORS.accent}"/></svg>`;
}

function provinceCompareBarsSVG(rows) {
  const width = 720, rowH = 40, height = rows.length * rowH + 14;
  const labelW = 170, barMax = width - labelW - 150;
  let body = "";
  rows.forEach((row, i) => {
    const y = 8 + i * rowH;
    body += `<text x="${labelW - 10}" y="${y + 20}" text-anchor="end" font-size="13" fill="${CHART_COLORS.main}">${row.label}</text>`;
    body += `<rect x="${labelW}" y="${y + 4}" width="${Math.max(3, barMax * row.aShare)}" height="11" rx="3" fill="${CHART_COLORS.main}"><title>${row.aName}: ${row.aText}</title></rect>`;
    body += `<text x="${labelW + Math.max(3, barMax * row.aShare) + 7}" y="${y + 14}" font-size="12" font-weight="700" fill="${CHART_COLORS.main}">${row.aText}</text>`;
    body += `<rect x="${labelW}" y="${y + 19}" width="${Math.max(3, barMax * row.bShare)}" height="11" rx="3" fill="${CHART_COLORS.accent}"><title>${row.bName}: ${row.bText}</title></rect>`;
    body += `<text x="${labelW + Math.max(3, barMax * row.bShare) + 7}" y="${y + 29}" font-size="12" font-weight="700" fill="${CHART_COLORS.accent}">${row.bText}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Perbandingan dua provinsi">${body}</svg>`;
}

function regionShareSVG(provinces) {
  const totals = {};
  provinces.forEach(p => { totals[p.region] = (totals[p.region] || 0) + p.population; });
  const national = provinces.reduce((sum, p) => sum + p.population, 0);
  const rows = Object.keys(totals).map(region => ({ region, share: totals[region] / national * 100 }))
    .sort((a, b) => b.share - a.share);
  const width = 720, rowH = 34, height = rows.length * rowH + 16;
  const labelW = 190, barMax = width - labelW - 90;
  let body = "";
  rows.forEach((row, i) => {
    const y = 10 + i * rowH;
    body += `<text x="${labelW - 10}" y="${y + 17}" text-anchor="end" font-size="13" fill="${CHART_COLORS.main}">${row.region}</text>`;
    body += `<rect x="${labelW}" y="${y + 4}" width="${Math.max(3, barMax * row.share / 60)}" height="17" rx="3" fill="${i === 0 ? CHART_COLORS.accent : CHART_COLORS.main}"><title>${row.region}: ${formatNumberID(row.share, 1)}%</title></rect>`;
    body += `<text x="${labelW + Math.max(3, barMax * row.share / 60) + 8}" y="${y + 17}" font-size="12.5" font-weight="700" fill="${CHART_COLORS.main}">${formatNumberID(row.share, 1)}%</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Pangsa penduduk menurut wilayah">${body}</svg>`;
}

function regionShareMiniSVG(provinces) {
  const totals = {};
  provinces.forEach(p => { totals[p.region] = (totals[p.region] || 0) + p.population; });
  const national = provinces.reduce((sum, p) => sum + p.population, 0);
  const rows = Object.keys(totals).map(region => ({ region, share: totals[region] / national * 100 }))
    .sort((a, b) => b.share - a.share);
  const width = 430, rowH = 25, height = rows.length * rowH + 8;
  const labelW = 132, barMax = width - labelW - 58;
  let body = "";
  rows.forEach((row, i) => {
    const y = 4 + i * rowH;
    const barW = Math.max(3, barMax * row.share / 60);
    body += `<text x="${labelW - 8}" y="${y + 15}" text-anchor="end" font-size="12.5" fill="#d7e0ef">${row.region}</text>`;
    body += `<rect x="${labelW}" y="${y + 4}" width="${barW}" height="13" rx="3" fill="${i === 0 ? "#f0b7bd" : "#9fb0cc"}"><title>${row.region}: ${formatNumberID(row.share, 1)}%</title></rect>`;
    body += `<text x="${labelW + barW + 6}" y="${y + 15}" font-size="12" font-weight="700" fill="#ffffff">${formatNumberID(row.share, 1)}%</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Pangsa penduduk menurut wilayah">${body}</svg>`;
}

function provincePopulationTopSVG(provinces) {
  const rows = provinces.slice().sort((a, b) => b.population - a.population).slice(0, 8);
  const maxPop = rows[0].population;
  const width = 720, rowH = 34, height = rows.length * rowH + 16;
  const labelW = 190, barMax = width - labelW - 120;
  let body = "";
  rows.forEach((p, i) => {
    const y = 10 + i * rowH;
    const barW = Math.max(3, barMax * p.population / maxPop);
    body += `<text x="${labelW - 10}" y="${y + 17}" text-anchor="end" font-size="13" fill="${CHART_COLORS.main}">${p.name}</text>`;
    body += `<rect x="${labelW}" y="${y + 4}" width="${barW}" height="17" rx="3" fill="${i === 0 ? CHART_COLORS.accent : CHART_COLORS.main}"><title>${p.name}: ${formatNumberID(p.population, 1)} ribu jiwa</title></rect>`;
    body += `<text x="${labelW + barW + 8}" y="${y + 17}" font-size="12.5" font-weight="700" fill="${CHART_COLORS.main}">${formatNumberID(p.population, 1)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Delapan provinsi terpadat">${body}</svg>`;
}

function ipmDistributionSVG(provinces) {
  const bins = [
    { label: "Di bawah 60", test: v => v < 60 },
    { label: "60–69,9", test: v => v >= 60 && v < 70 },
    { label: "70–74,9", test: v => v >= 70 && v < 75 },
    { label: "75–79,9", test: v => v >= 75 && v < 80 },
    { label: "80 ke atas", test: v => v >= 80 }
  ].map(bin => ({ label: bin.label, count: provinces.filter(p => bin.test(p.ipm)).length }));
  const maxCount = Math.max.apply(null, bins.map(b => b.count));
  const width = 720, rowH = 38, height = bins.length * rowH + 16;
  const labelW = 150, barMax = width - labelW - 100;
  let body = "";
  bins.forEach((bin, i) => {
    const y = 10 + i * rowH;
    const barW = Math.max(3, barMax * bin.count / maxCount);
    body += `<text x="${labelW - 10}" y="${y + 19}" text-anchor="end" font-size="13" fill="${CHART_COLORS.main}">${bin.label}</text>`;
    body += `<rect x="${labelW}" y="${y + 5}" width="${barW}" height="19" rx="3" fill="${i === bins.length - 1 ? CHART_COLORS.accent : CHART_COLORS.main}"><title>${bin.label}: ${bin.count} provinsi</title></rect>`;
    body += `<text x="${labelW + barW + 8}" y="${y + 19}" font-size="12.5" font-weight="700" fill="${CHART_COLORS.main}">${bin.count} provinsi</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Distribusi IPM provinsi">${body}</svg>`;
}

function provinceContextSVG(province, maxPopulation, regionPopulation) {
  const rows = [
    { label: "IPM provinsi", share: province.ipm / 100, text: formatNumberID(province.ipm, 2), color: CHART_COLORS.main },
    { label: "IPM nasional 2024", share: NATIONAL_IPM_2024 / 100, text: formatNumberID(NATIONAL_IPM_2024, 2), color: CHART_COLORS.soft },
    { label: "Penduduk vs terpadat", share: province.population / maxPopulation, text: `${formatNumberID(province.population, 1)} ribu`, color: CHART_COLORS.accent },
    { label: "Pangsa wilayah", share: province.population / regionPopulation, text: `${formatNumberID(province.population / regionPopulation * 100, 1)}%`, color: CHART_COLORS.main }
  ];
  const width = 720, rowH = 42, height = rows.length * rowH + 16;
  const labelW = 190, barMax = width - labelW - 130;
  let body = "";
  rows.forEach((row, i) => {
    const y = 10 + i * rowH;
    const barW = Math.max(3, barMax * row.share);
    body += `<text x="${labelW - 10}" y="${y + 20}" text-anchor="end" font-size="13" fill="${CHART_COLORS.main}">${row.label}</text>`;
    body += `<rect x="${labelW}" y="${y + 6}" width="${barW}" height="18" rx="3" fill="${row.color}"><title>${row.label}: ${row.text}</title></rect>`;
    body += `<text x="${labelW + barW + 8}" y="${y + 20}" font-size="12.5" font-weight="700" fill="${CHART_COLORS.main}">${row.text}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Konteks nasional ${province.name}">${body}</svg>`;
}
