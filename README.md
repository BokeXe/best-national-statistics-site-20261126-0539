# NusaData — Statistik Indonesia dalam Angka

[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/BokeXe/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/BokeXe/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original national statistics portal for Indonesia, built for the
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
bounty on make.fun.

NusaData presents Indonesia's official statistics — population, economy,
labour, health, education, and all 38 provinces — with the source and year
stated for every figure. Headline figures include a population of 284.67
million (BPS, SUPAS 2025), GDP growth of 5.11% in 2025 (BPS), open
unemployment of 4.85% (BPS, Sakernas August 2025), child stunting of 19.8%
(Kemenkes, SSGI 2024), and a Human Development Index of 75.90 (BPS, 2025).

## What the site contains

- **Beranda** — eight headline indicators with deltas and sources, topic
  tiles, and population/IPM trend charts.
- **Penduduk** — population 2010–2025, fertility, dependency ratio, ageing.
- **Ekonomi** — switchable GDP growth / inflation / poverty chart, GDP per
  capita, trade surplus, poverty line.
- **Ketenagakerjaan** — unemployment trend, labour force, informal work, wages.
- **Kesehatan** — life expectancy and the stunting decline 2019–2024.
- **Pendidikan** — gross vs net enrollment by level, years of schooling.
- **Wilayah** — all 38 provinces with population (BPS projections 2024) and
  HDI 2024; searchable, filterable by region, sortable, with a detail page
  per province.
- **Data & Metode** — official sources, definitions, and method notes.

## How it works

Static files only, no build step and no network access. `app/` holds
`index.html`, `style.css`, `data.js` (every figure with its source),
`charts.js` (inline SVG charts), `views.js` (one render function per page),
and `main.js` (hash router and controls). `main.ts` copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with the
kit's `buildDossier`.

NusaData is an independent portal, not an official government site; figures
are transcribed from the cited BPS, Kemenkes, Kemenkeu, and Dukcapil
releases.
