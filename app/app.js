// Japan in Numbers — router, charts and controls. No network requests:
// every figure comes from data.js, every chart is inline SVG.
'use strict';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('#nav a'));

// Trade shares of GDP, 2019-2024 (WDI NE.EXP.GNFS.ZS / NE.IMP.GNFS.ZS).
const TRADE_PCT = {
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  exports: [17.04, 15.13, 17.46, 20.65, 21.06, 21.98],
  imports: [17.32, 15.39, 17.96, 24.21, 22.54, 22.87],
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function tableHTML(headers, rows) {
  let h = '<div class="table-wrap"><table><thead><tr>';
  headers.forEach((x) => { h += '<th>' + esc(x) + '</th>'; });
  h += '</tr></thead><tbody>';
  rows.forEach((r) => {
    h += '<tr>';
    r.forEach((c) => { h += '<td>' + c + '</td>'; });
    h += '</tr>';
  });
  return h + '</tbody></table></div>';
}

function yearTable(headers, seriesList) {
  // seriesList: [[label, [values 2014..2024], fmtFn], ...]
  const rows = [];
  for (let i = 0; i < YEARS.length; i++) {
    const row = ['<strong>' + YEARS[i] + '</strong>'];
    seriesList.forEach((s) => {
      const v = s[1][i];
      row.push(v === null || v === undefined ? '—' : s[2](v));
    });
    rows.push(row);
  }
  return tableHTML(headers, rows);
}

function lineChart(values, years, opts) {
  const W = 920, H = 300, L = 64, R = 16, T = 16, B = 34;
  const pts = values.map((v, i) => ({ x: years[i], y: v })).filter((p) => p.y !== null && p.y !== undefined);
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  let lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys);
  if (lo === hi) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
  const X = (x) => L + ((x - Math.min.apply(null, xs)) / (Math.max.apply(null, xs) - Math.min.apply(null, xs))) * (W - L - R);
  const Y = (y) => T + (1 - (y - lo) / (hi - lo)) * (H - T - B);
  let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.label) + '">';
  for (let g = 0; g <= 4; g++) {
    const v = lo + ((hi - lo) * g) / 4, y = Y(v);
    s += '<line x1="' + L + '" y1="' + y.toFixed(1) + '" x2="' + (W - R) + '" y2="' + y.toFixed(1) + '" stroke="#e3e8ee" stroke-width="1"/>';
    s += '<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" font-size="12" fill="#5b6470" text-anchor="end">' + esc(opts.fmt(v)) + '</text>';
  }
  const d = pts.map((p, i) => (i ? 'L' : 'M') + X(p.x).toFixed(1) + ',' + Y(p.y).toFixed(1)).join(' ');
  s += '<path d="' + d + '" fill="none" stroke="' + (opts.color || '#b42318') + '" stroke-width="2.5"/>';
  pts.forEach((p) => {
    s += '<circle cx="' + X(p.x).toFixed(1) + '" cy="' + Y(p.y).toFixed(1) + '" r="4" fill="' + (opts.color || '#b42318') + '"/>';
  });
  pts.forEach((p, i) => {
    if (i % 2 === 0 || i === pts.length - 1) {
      s += '<text x="' + X(p.x).toFixed(1) + '" y="' + (H - 10) + '" font-size="12" fill="#5b6470" text-anchor="middle">' + p.x + '</text>';
    }
  });
  const last = pts[pts.length - 1];
  const lx = Math.min(X(last.x), W - R - 4);
  s += '<text x="' + lx.toFixed(1) + '" y="' + (Y(last.y) - 10).toFixed(1) + '" font-size="13" font-weight="bold" fill="' + (opts.color || '#b42318') + '" text-anchor="end">' + esc(opts.fmt(last.y)) + ' (' + last.x + ')</text>';
  return s + '</svg>';
}

function groupedBars(years, a, b, labelA, labelB, fmt, colorA, colorB) {
  const W = 920, H = 320, L = 64, R = 16, T = 30, B = 34;
  const max = Math.max.apply(null, a.concat(b)) * 1.12;
  const bw = (W - L - R) / years.length;
  const Y = (v) => T + (1 - v / max) * (H - T - B);
  let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Exports and imports by year">';
  s += '<text x="' + L + '" y="16" font-size="13" fill="' + colorA + '">■ ' + esc(labelA) + '</text>';
  s += '<text x="' + (L + 170) + '" y="16" font-size="13" fill="' + colorB + '">■ ' + esc(labelB) + '</text>';
  years.forEach((yr, i) => {
    const x0 = L + i * bw + bw * 0.12;
    const w = bw * 0.32;
    s += '<rect x="' + x0.toFixed(1) + '" y="' + Y(a[i]).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (H - B - Y(a[i])).toFixed(1) + '" fill="' + colorA + '" rx="3"/>';
    s += '<rect x="' + (x0 + w + 4).toFixed(1) + '" y="' + Y(b[i]).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (H - B - Y(b[i])).toFixed(1) + '" fill="' + colorB + '" rx="3"/>';
    s += '<text x="' + (L + i * bw + bw / 2).toFixed(1) + '" y="' + (H - 10) + '" font-size="12" fill="#5b6470" text-anchor="middle">' + yr + '</text>';
    s += '<text x="' + (x0 + w / 2).toFixed(1) + '" y="' + (Y(a[i]) - 5).toFixed(1) + '" font-size="11.5" fill="#1a1a1a" text-anchor="middle">' + esc(fmt(a[i])) + '</text>';
    s += '<text x="' + (x0 + w * 1.5 + 4).toFixed(1) + '" y="' + (Y(b[i]) - 5).toFixed(1) + '" font-size="11.5" fill="#1a1a1a" text-anchor="middle">' + esc(fmt(b[i])) + '</text>';
  });
  return s + '</svg>';
}

function hbars(items, color) {
  // items: [[label, value, display], ...] value 0-100
  let s = '';
  items.forEach((it) => {
    s += '<div class="bar-row"><span>' + esc(it[0]) + '</span>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + it[1] + '%;background:' + color + '"></div></div>' +
      '<strong>' + esc(it[2]) + '</strong></div>';
  });
  return s;
}

function cards(list) {
  let s = '<div class="cards">';
  list.forEach((c) => {
    const long = c.v.replace(/<[^>]*>/g, '').length > 10 ? ' long' : '';
    s += '<div class="card' + (c.red ? ' red' : '') + '"><div class="k">' + esc(c.k) + '</div><div class="v' + long + '">' + esc(c.v) + '</div><div class="y">' + esc(c.y) + '</div></div>';
  });
  return s + '</div>';
}

function idx(year) { return YEARS.indexOf(year); }
const fmt1 = (v) => v.toFixed(1);
const fmt2 = (v) => v.toFixed(2);
const fmtInt = (v) => Math.round(v).toLocaleString('en-US');

// ---- Pages ----

function pageOverview() {
  const years = YEARS.map((y) => '<option value="' + y + '"' + (y === 2024 ? ' selected' : '') + '>' + y + '</option>').join('');
  return '' +
  '<h2>Japan at a glance</h2>' +
  '<p class="lede">Japan is the world&rsquo;s fourth-largest economy and one of its oldest societies: 124 million people, a shrinking population, the highest life expectancy of any large country, and an economy of $4.19 trillion. This atlas gathers the official figures &mdash; population, economy, trade, health, education, energy and environment &mdash; in one place, with every number sourced.</p>' +
  cards([
    { k: 'Population', v: '124.0 million', y: '2024 · World Bank', red: true },
    { k: 'GDP', v: '$4.19 trillion', y: '2024 · World Bank' },
    { k: 'GDP per capita', v: '$33,797', y: '2024 · World Bank' },
    { k: 'Life expectancy', v: '84.0 years', y: '2024 · World Bank' },
    { k: 'Unemployment', v: '2.5%', y: '2024 · World Bank' },
    { k: 'Urban population', v: '92.2%', y: '2024 · World Bank' },
  ]) +
  '<div class="panel"><h3 style="margin-top:0">Pick a year</h3>' +
  '<div class="controls"><label for="yearSel">Year:</label><select id="yearSel">' + years + '</select>' +
  '<span class="note">The six figures below update for the year you choose.</span></div>' +
  '<div class="year-strip" id="yearStrip"></div></div>' +
  '<div class="panel"><h3 style="margin-top:0">GDP, 2014&ndash;2024</h3>' +
  lineChart(SERIES.gdp, YEARS, { label: 'GDP in current US dollars, billions', fmt: (v) => '$' + Math.round(v).toLocaleString('en-US') + 'bn' }) +
  '<p class="chart-note">GDP in current US dollars. Source: World Bank, NY.GDP.MKTP.CD. Nominal GDP in dollars fell after 2021; in yen terms the economy kept growing slowly &mdash; the dollar figure is moved by the yen&ndash;dollar rate, so real growth is the better guide to the size of the economy.</p></div>' +
  '<div class="panel"><h3 style="margin-top:0">Population, 2014&ndash;2024</h3>' +
  lineChart(SERIES.population, YEARS, { label: 'Total population', color: '#0e7c7b', fmt: (v) => (v / 1e6).toFixed(1) + 'm' }) +
  '<p class="chart-note">Total population, persons. Source: World Bank, SP.POP.TOTL. Japan&rsquo;s population has fallen every year since 2008.</p></div>' +
  '<h3>Explore the sections</h3><div class="sections">' +
  '<a href="#/population"><b>Population</b><span>124 million people, shrinking and ageing: fertility 1.15, 29.8% aged 65+.</span></a>' +
  '<a href="#/economy"><b>Economy</b><span>$4.19 trillion of GDP, 2.7% inflation, 2.5% unemployment.</span></a>' +
  '<a href="#/trade"><b>Trade</b><span>$921bn of exports, $958bn of imports, a $37bn deficit in 2024.</span></a>' +
  '<a href="#/health"><b>Health</b><span>Life expectancy 84.0 years; infant mortality 1.8 per 1,000.</span></a>' +
  '<a href="#/education"><b>Education</b><span>Tertiary enrolment 64.5%; R&amp;D spending 3.4% of GDP.</span></a>' +
  '<a href="#/energy"><b>Energy &amp; Environment</b><span>3,004 kg of oil equivalent per person; CO&#8322; 7.8 tonnes per person.</span></a>' +
  '</div>' +
  '<div class="panel"><h3 style="margin-top:0">Country facts</h3>' +
  tableHTML(['Fact', 'Value', 'Source'], [
    ['<strong>Capital</strong>', 'Tokyo', 'CIA World Factbook'],
    ['<strong>Land area</strong>', '377,975 km² (2024)', 'World Bank, AG.SRF.TOTL.K2'],
    ['<strong>Population density</strong>', '328 people per km² (2024)', 'Computed from World Bank population and area'],
    ['<strong>Official language</strong>', 'Japanese', 'CIA World Factbook'],
    ['<strong>Currency</strong>', 'Yen (JPY)', 'CIA World Factbook'],
    ['<strong>Government</strong>', 'Constitutional monarchy with a parliamentary government', 'CIA World Factbook'],
    ['<strong>GDP (PPP)</strong>', '$6.71 trillion (2024)', 'World Bank, NY.GDP.MKTP.PP.CD'],
    ['<strong>GDP per capita (PPP)</strong>', '$54,156 (2024)', 'World Bank, NY.GDP.PCAP.PP.CD'],
  ]) + '</div>';
}

function updateYearStrip(year) {
  const i = idx(year);
  const rows = [
    ['Population', (SERIES.population[i] / 1e6).toFixed(1) + ' million'],
    ['GDP', '$' + SERIES.gdp[i].toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'bn'],
    ['GDP per capita', '$' + SERIES.gdpPc[i].toLocaleString('en-US')],
    ['Real GDP growth', SERIES.growth[i].toFixed(1) + '%'],
    ['Inflation', SERIES.inflation[i].toFixed(1) + '%'],
    ['Unemployment', SERIES.unemployment[i].toFixed(1) + '%'],
  ];
  document.getElementById('yearStrip').innerHTML = rows.map((r) =>
    '<div><div class="k">' + r[0] + '</div><div class="v">' + r[1] + '</div></div>').join('');
}

function pagePopulation() {
  return '' +
  '<h2>Population</h2>' +
  '<p class="lede">Japan&rsquo;s population is shrinking and ageing faster than almost any other large country: 124.0 million people in 2024, down from 127.3 million in 2014, with 29.8% aged 65 or older and only 11.4% under 15.</p>' +
  cards([
    { k: 'Population', v: '123,975,371', y: '2024 · World Bank', red: true },
    { k: 'Annual change', v: '-0.44%', y: '2024 · World Bank' },
    { k: 'Fertility rate', v: '1.15', y: 'births per woman, 2024' },
    { k: 'Aged 65+', v: '29.8%', y: '2024 · World Bank' },
    { k: 'Aged 0–14', v: '11.4%', y: '2024 · World Bank' },
    { k: 'Urban', v: '92.2%', y: '2024 · World Bank' },
  ]) +
  '<div class="panel"><h3 style="margin-top:0">Population trend</h3>' +
  '<div class="controls" role="group" aria-label="Chart metric">' +
  '<button class="toggle" id="popTotal" aria-pressed="true">Total population</button>' +
  '<button class="toggle" id="popGrowth" aria-pressed="false">Annual growth (%)</button></div>' +
  '<div id="popChart"></div>' +
  '<p class="chart-note" id="popNote"></p></div>' +
  '<div class="panel"><h3 style="margin-top:0">Age structure, 2024</h3>' +
  hbars([
    ['Ages 0–14', 11.4, '11.4%'],
    ['Ages 15–64', 58.8, '58.8%'],
    ['Ages 65+', 29.8, '29.8%'],
  ], '#b42318') +
  '<p class="chart-note">Shares of total population. Ages 15–64 is derived: 100 − 11.4 − 29.8. Source: World Bank, SP.POP.0014.TO.ZS and SP.POP.65UP.TO.ZS.</p></div>' +
  '<h3>Population indicators, 2014–2024</h3>' +
  yearTable(['Year', 'Population', 'Growth (%)', 'Fertility', 'Ages 65+ (%)', 'Ages 0–14 (%)', 'Urban (%)', 'Life exp. (yrs)'], [
    ['Population', SERIES.population, (v) => (v / 1e6).toFixed(1) + 'm'],
    ['Growth', SERIES.popGrowth, fmt2],
    ['Fertility', SERIES.fertility, fmt2],
    ['65+', [null, null, null, null, null, 28.63, 28.92, 29.22, 29.40, 29.56, 29.78], fmt1],
    ['0–14', [null, null, null, null, null, 12.37, 12.22, 12.05, 11.86, 11.65, 11.44], fmt1],
    ['Urban', SERIES.urban, fmt1],
    ['Life exp.', SERIES.lifeExp, fmt1],
  ]) +
  '<div class="callout">Japan&rsquo;s crude death rate (13.3 per 1,000 people in 2024) is now more than twice its crude birth rate (5.7 per 1,000). Natural decrease, not migration, drives the population fall. Sources: World Bank, SP.DYN.CDRT.IN and SP.DYN.CBRT.IN.</div>' +
  '<p><a href="#/">← Back to overview</a></p>';
}

function drawPopChart(mode) {
  const el = document.getElementById('popChart');
  const note = document.getElementById('popNote');
  if (mode === 'growth') {
    el.innerHTML = lineChart(SERIES.popGrowth, YEARS, { label: 'Population growth, annual percent', color: '#0e7c7b', fmt: (v) => v.toFixed(2) + '%' });
    note.textContent = 'Annual population growth, %. Source: World Bank, SP.POP.GROW.';
  } else {
    el.innerHTML = lineChart(SERIES.population, YEARS, { label: 'Total population', color: '#0e7c7b', fmt: (v) => (v / 1e6).toFixed(1) + 'm' });
    note.textContent = 'Total population, persons. Source: World Bank, SP.POP.TOTL.';
  }
  document.getElementById('popTotal').setAttribute('aria-pressed', mode === 'total' ? 'true' : 'false');
  document.getElementById('popGrowth').setAttribute('aria-pressed', mode === 'growth' ? 'true' : 'false');
}

function pageEconomy() {
  return '' +
  '<h2>Economy</h2>' +
  '<p class="lede">Japan is the world&rsquo;s fourth-largest economy. Output was $4.19 trillion in 2024 and $33,797 per person; real growth was −0.2% in 2024, inflation 2.7%, and unemployment just 2.5%.</p>' +
  cards([
    { k: 'GDP', v: '$4.19 trillion', y: '2024 · World Bank', red: true },
    { k: 'GDP per capita', v: '$33,797', y: '2024 · World Bank' },
    { k: 'GDP (PPP)', v: '$6.71 trillion', y: '2024 · World Bank' },
    { k: 'Real GDP growth', v: '-0.2%', y: '2024 · World Bank' },
    { k: 'Inflation', v: '2.7%', y: '2024 · World Bank' },
    { k: 'Unemployment', v: '2.5%', y: '2024 · World Bank' },
  ]) +
  '<div class="panel"><h3 style="margin-top:0">Economy chart</h3>' +
  '<div class="controls" role="group" aria-label="Chart metric">' +
  '<button class="toggle" data-metric="gdp" aria-pressed="true">GDP ($bn)</button>' +
  '<button class="toggle" data-metric="gdpPc" aria-pressed="false">GDP per capita ($)</button>' +
  '<button class="toggle" data-metric="growth" aria-pressed="false">Real growth (%)</button>' +
  '<button class="toggle" data-metric="inflation" aria-pressed="false">Inflation (%)</button></div>' +
  '<div id="econChart"></div><p class="chart-note" id="econNote"></p></div>' +
  '<div class="panel"><h3 style="margin-top:0">What the economy is made of, 2024</h3>' +
  hbars([
    ['Services', 71.4, '71.4%'],
    ['Industry', 26.8, '26.8%'],
    ['Agriculture', 1.0, '1.0%'],
  ], '#1d3557') +
  '<p class="chart-note">Value added as a share of GDP. The three shares sum to 99.2%; the remainder is net taxes on products. Sources: World Bank, NV.SRV.TOTL.ZS, NV.IND.TOTL.ZS, NV.AGR.TOTL.ZS.</p></div>' +
  '<h3>Labour market</h3>' +
  cards([
    { k: 'Labour force participation', v: '63.3%', y: 'ages 15+, 2024' },
    { k: 'Youth unemployment', v: '3.9%', y: 'ages 15–24, 2024' },
    { k: 'Unemployment', v: '2.5%', y: '2024 · World Bank' },
  ]) +
  '<h3>Economy indicators, 2014–2024</h3>' +
  yearTable(['Year', 'GDP ($bn)', 'GDP per capita ($)', 'Real growth (%)', 'Inflation (%)', 'Unemployment (%)'], [
    ['GDP', SERIES.gdp, (v) => v.toLocaleString('en-US', { maximumFractionDigits: 1 })],
    ['GDP pc', SERIES.gdpPc, fmtInt],
    ['Growth', SERIES.growth, fmt2],
    ['Inflation', SERIES.inflation, fmt2],
    ['Unemployment', SERIES.unemployment, fmt1],
  ]) +
  '<p><a href="#/">← Back to overview</a></p>';
}

const ECON_METRICS = {
  gdp: { series: SERIES.gdp, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US') + 'bn', label: 'GDP in current US dollars, billions', note: 'GDP, current US$. Source: World Bank, NY.GDP.MKTP.CD.', color: '#b42318' },
  gdpPc: { series: SERIES.gdpPc, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'), label: 'GDP per capita, current US$', note: 'GDP per capita, current US$. Source: World Bank, NY.GDP.PCAP.CD.', color: '#1d3557' },
  growth: { series: SERIES.growth, fmt: (v) => v.toFixed(1) + '%', label: 'GDP growth, annual percent', note: 'GDP growth, annual %. Source: World Bank, NY.GDP.MKTP.KD.ZG.', color: '#0e7c7b' },
  inflation: { series: SERIES.inflation, fmt: (v) => v.toFixed(1) + '%', label: 'Inflation, consumer prices, annual percent', note: 'Inflation, consumer prices, annual %. Source: World Bank, FP.CPI.TOTL.ZG.', color: '#b7791f' },
};

function drawEconChart(metric) {
  const m = ECON_METRICS[metric];
  document.getElementById('econChart').innerHTML = lineChart(m.series, YEARS, { label: m.label, fmt: m.fmt, color: m.color });
  document.getElementById('econNote').textContent = m.note;
  document.querySelectorAll('#app [data-metric]').forEach((b) => {
    b.setAttribute('aria-pressed', b.getAttribute('data-metric') === metric ? 'true' : 'false');
  });
}

function pageTrade() {
  const yrs = [2019, 2020, 2021, 2022, 2023, 2024];
  return '' +
  '<h2>Trade</h2>' +
  '<p class="lede">Japan exported $921.0 billion of goods and services in 2024 and imported $958.4 billion &mdash; a deficit of $37.4 billion. Trade equals 44.9% of GDP, and the current account still ran a surplus of 4.6% of GDP.</p>' +
  cards([
    { k: 'Exports', v: '$921.0bn', y: 'goods & services, 2024', red: true },
    { k: 'Imports', v: '$958.4bn', y: 'goods & services, 2024' },
    { k: 'Trade balance', v: '-$37.4bn', y: '2024 · World Bank' },
    { k: 'Trade / GDP', v: '44.9%', y: '2024 · World Bank' },
    { k: 'Current account', v: '+4.6% of GDP', y: '2024 · World Bank' },
    { k: 'Merchandise exports', v: '$707.0bn', y: '2024 · World Bank' },
  ]) +
  '<div class="panel"><h3 style="margin-top:0">Exports vs imports, 2019–2024</h3>' +
  '<div class="controls" role="group" aria-label="Units">' +
  '<button class="toggle" id="tradeUsd" aria-pressed="true">US$ billions</button>' +
  '<button class="toggle" id="tradePct" aria-pressed="false">% of GDP</button></div>' +
  '<div id="tradeChart"></div><p class="chart-note" id="tradeNote"></p></div>' +
  '<div class="panel"><h3 style="margin-top:0">Goods vs services, 2024</h3>' +
  hbars([
    ['Merchandise exports', 76.7, '$707.0bn'],
    ['Services exports', 23.3, '$214.0bn'],
  ], '#1d3557') +
  '<p class="chart-note">Services exports are derived: total exports of goods and services ($921.0bn) minus merchandise exports ($707.0bn). Merchandise imports were $743.5bn and services imports $214.9bn, so the goods deficit (−$36.5bn) accounts for almost all of the overall deficit.</p></div>' +
  '<h3>Trade indicators, 2019–2024</h3>' +
  '<div class="table-wrap"><table><thead><tr><th>Year</th><th>Exports ($bn)</th><th>Imports ($bn)</th><th>Balance ($bn)</th><th>Merch. exports ($bn)</th><th>Merch. imports ($bn)</th><th>Trade (% GDP)</th><th>Current acct (% GDP)</th></tr></thead><tbody>' +
  yrs.map((y, k) => {
    const i = idx(y);
    const bal = (SERIES.exports[i] - SERIES.imports[i]).toFixed(1);
    const ca = [3.37, 2.89, 3.76, 2.03, 3.61, 4.62][k];
    const tr = [34.36, 30.52, 35.43, 44.86, 43.60, 44.85][k];
    return '<tr><td><strong>' + y + '</strong></td><td>' + SERIES.exports[i].toFixed(1) + '</td><td>' + SERIES.imports[i].toFixed(1) + '</td><td>' + bal + '</td><td>' + SERIES.merchExports[i].toFixed(1) + '</td><td>' + SERIES.merchImports[i].toFixed(1) + '</td><td>' + tr.toFixed(1) + '</td><td>' + (ca > 0 ? '+' : '') + ca.toFixed(2) + '</td></tr>';
  }).join('') +
  '</tbody></table></div>' +
  '<p class="note">Sources: World Bank, NE.EXP.GNFS.CD, NE.IMP.GNFS.CD, TX.VAL.MRCH.CD.WT, TM.VAL.MRCH.CD.WT, NE.TRD.GNFS.ZS, BN.CAB.XOKA.GD.ZS. Balances are computed from the export and import figures shown.</p>' +
  '<p><a href="#/">← Back to overview</a></p>';
}

function drawTradeChart(mode) {
  const yrs = TRADE_PCT.years;
  const el = document.getElementById('tradeChart');
  const note = document.getElementById('tradeNote');
  if (mode === 'pct') {
    el.innerHTML = groupedBars(yrs, TRADE_PCT.exports, TRADE_PCT.imports, 'Exports', 'Imports', (v) => v.toFixed(1) + '%', '#b42318', '#1d3557');
    note.textContent = 'Exports and imports of goods and services, % of GDP. Sources: World Bank, NE.EXP.GNFS.ZS and NE.IMP.GNFS.ZS.';
  } else {
    const i0 = idx(2019);
    el.innerHTML = groupedBars(yrs, SERIES.exports.slice(i0), SERIES.imports.slice(i0), 'Exports', 'Imports', (v) => '$' + Math.round(v) + 'bn', '#b42318', '#1d3557');
    note.textContent = 'Exports and imports of goods and services, current US$. Sources: World Bank, NE.EXP.GNFS.CD and NE.IMP.GNFS.CD.';
  }
  document.getElementById('tradeUsd').setAttribute('aria-pressed', mode === 'usd' ? 'true' : 'false');
  document.getElementById('tradePct').setAttribute('aria-pressed', mode === 'pct' ? 'true' : 'false');
}

function pageHealth() {
  return '' +
  '<h2>Health</h2>' +
  '<p class="lede">Japan has the longest life expectancy of any large country &mdash; 84.0 years in 2024 &mdash; and among the world&rsquo;s lowest infant and maternal mortality. Health spending was 10.7% of GDP in 2023.</p>' +
  cards([
    { k: 'Life expectancy', v: '84.0 years', y: '2024 · World Bank', red: true },
    { k: 'Infant mortality', v: '1.8', y: 'per 1,000 live births, 2024' },
    { k: 'Under-5 mortality', v: '2.4', y: 'per 1,000 live births, 2024' },
    { k: 'Neonatal mortality', v: '0.9', y: 'per 1,000 live births, 2024' },
    { k: 'Maternal mortality', v: '3', y: 'per 100,000 live births, 2023' },
    { k: 'Health spending', v: '10.7% of GDP', y: '2023 · World Bank' },
  ]) +
  '<div class="panel"><h3 style="margin-top:0">Life expectancy, 2014&ndash;2024</h3>' +
  lineChart(SERIES.lifeExp, YEARS, { label: 'Life expectancy at birth, years', color: '#0e7c7b', fmt: (v) => v.toFixed(1) + ' yrs' }) +
  '<p class="chart-note">Life expectancy at birth, years. Source: World Bank, SP.DYN.LE00.IN. It dipped in 2022, the COVID-19 year, then stabilised at 84.0.</p></div>' +
  '<h3>Health indicators, 2019–2024</h3>' +
  '<div class="table-wrap"><table><thead><tr><th>Year</th><th>Life expectancy (yrs)</th><th>Infant mortality</th><th>Under-5 mortality</th><th>Neonatal mortality</th><th>Health spending (% GDP)</th></tr></thead><tbody>' +
  [2019, 2020, 2021, 2022, 2023, 2024].map((y) => {
    const i = idx(y);
    const hs = { 2019: '11.0', 2020: '11.5', 2021: '12.1', 2022: '12.3', 2023: '10.7', 2024: '—' }[y];
    const im = '1.8';
    const u5 = y === 2019 ? '2.5' : '2.4';
    return '<tr><td><strong>' + y + '</strong></td><td>' + SERIES.lifeExp[i].toFixed(2) + '</td><td>' + im + '</td><td>' + u5 + '</td><td>' + (y === 2024 ? '0.9' : '0.8') + '</td><td>' + hs + '</td></tr>';
  }).join('') +
  '</tbody></table></div>' +
  '<p class="note">Mortality rates are per 1,000 live births. Sources: World Bank, SP.DYN.LE00.IN, SP.DYN.IMRT.IN, SH.DYN.MORT, SH.DYN.NMRT, SH.XPD.CHEX.GD.ZS. Health spending for 2024 was not yet published in this WDI vintage.</p>' +
  '<p><a href="#/">← Back to overview</a></p>';
}

function pageEducation() {
  return '' +
  '<h2>Education</h2>' +
  '<p class="lede">Schooling is effectively universal in Japan: gross enrolment was 101.1% in primary and 101.5% in secondary school in 2023, and 64.5% in tertiary education. Japan spends 3.4% of GDP on research and development.</p>' +
  cards([
    { k: 'Primary enrolment', v: '101.1%', y: 'gross, 2023', red: true },
    { k: 'Secondary enrolment', v: '101.5%', y: 'gross, 2023' },
    { k: 'Tertiary enrolment', v: '64.5%', y: 'gross, 2023' },
    { k: 'Education spending', v: '3.3% of GDP', y: '2021 · World Bank' },
    { k: 'R&D spending', v: '3.4% of GDP', y: '2023 · World Bank' },
    { k: 'Internet users', v: '85.5%', y: 'of population, 2024' },
  ]) +
  '<div class="panel"><h3 style="margin-top:0">Gross enrolment by level, 2023</h3>' +
  hbars([
    ['Primary', 100, '101.1%'],
    ['Secondary', 100, '101.5%'],
    ['Tertiary', 64.5, '64.5%'],
  ], '#1d3557') +
  '<p class="chart-note">Gross enrolment can exceed 100% because it counts all pupils enrolled, including those older or younger than the official age for the level. Sources: World Bank, SE.PRM.ENRR, SE.SEC.ENRR, SE.TER.ENRR.</p></div>' +
  '<h3>Education indicators</h3>' +
  tableHTML(['Indicator', '2018', '2019', '2020', '2021', '2022', '2023'], [
    ['<strong>Primary enrolment, % gross</strong>', '101.8', '101.9', '101.8', '101.8', '101.1', '101.1'],
    ['<strong>Secondary enrolment, % gross</strong>', '100.5', '100.7', '101.3', '101.7', '101.4', '101.5'],
    ['<strong>Tertiary enrolment, % gross</strong>', '62.6', '62.4', '62.3', '62.0', '63.4', '64.5'],
    ['<strong>Education spending, % of GDP</strong>', '3.1', '3.2', '3.3', '3.3', '—', '—'],
    ['<strong>R&amp;D spending, % of GDP</strong>', '3.2', '3.2', '3.3', '3.3', '3.4', '3.4'],
  ]) +
  '<p class="note">Sources: World Bank, SE.PRM.ENRR, SE.SEC.ENRR, SE.TER.ENRR, SE.XPD.TOTL.GD.ZS, GB.XPD.RSDV.GD.ZS. Education spending after 2021 and R&amp;D after 2023 were not yet published in this WDI vintage.</p>' +
  '<p><a href="#/">← Back to overview</a></p>';
}

function pageEnergy() {
  return '' +
  '<h2>Energy &amp; Environment</h2>' +
  '<p class="lede">Japan uses 3,004 kilograms of oil equivalent of energy per person (2024). Renewables were 8.8% of final energy consumption in 2021, the latest year published, and CO&#8322; emissions were 7.8 tonnes per person in 2024.</p>' +
  cards([
    { k: 'Energy use', v: '3,004 kg', y: 'oil equivalent per person, 2024', red: true },
    { k: 'Renewables', v: '8.8%', y: 'of final energy, 2021' },
    { k: 'CO₂ per capita', v: '7.8 tonnes', y: '2024 · Global Carbon Budget' },
    { k: 'CO₂ total', v: '962 Mt', y: '2024 · Global Carbon Budget' },
    { k: 'Internet users', v: '85.5%', y: 'of population, 2024' },
  ]) +
  '<div class="panel"><h3 style="margin-top:0">Energy use per person, 2019&ndash;2024</h3>' +
  lineChart(SERIES.energyPc, YEARS, { label: 'Energy use, kg of oil equivalent per capita', color: '#b7791f', fmt: (v) => Math.round(v).toLocaleString('en-US') + ' kg' }) +
  '<p class="chart-note">Energy use, kg of oil equivalent per capita. Source: World Bank, EG.USE.PCAP.KG.OE. Use per person has fallen from 3,262 kg in 2019 to 3,004 kg in 2024.</p></div>' +
  '<div class="panel"><h3 style="margin-top:0">Renewable energy, 2016&ndash;2021</h3>' +
  hbars([
    ['2016', 6.4, '6.4%'],
    ['2017', 6.9, '6.9%'],
    ['2018', 7.3, '7.3%'],
    ['2019', 7.8, '7.8%'],
    ['2020', 8.5, '8.5%'],
    ['2021', 8.8, '8.8%'],
  ], '#0e7c7b') +
  '<p class="chart-note">Renewable energy consumption as a share of total final energy consumption. Source: World Bank, EG.FEC.RNEW.ZS. Figures after 2021 were not yet published in this WDI vintage.</p></div>' +
  '<div class="callout">CO&#8322; emissions per person fell from 9.8 tonnes in 2000 to 7.8 tonnes in 2024 (Global Carbon Budget 2025, via Our World in Data) &mdash; a drop of about a fifth &mdash; while total emissions fell to 962 million tonnes in 2024.</div>' +
  '<p><a href="#/">← Back to overview</a></p>';
}

function pageSources() {
  const rows = SOURCES.map((s) =>
    '<tr><td><strong>' + esc(s.indicator) + '</strong></td><td>' + esc(s.value) + '</td><td>' + s.year + '</td><td>' + esc(s.code) + '</td><td>' + esc(s.source) + '</td></tr>').join('');
  return '' +
  '<h2>Sources</h2>' +
  '<p class="lede">Every figure on this site, with its year and its source. Almost all figures are from the World Bank&rsquo;s World Development Indicators (WDI), API vintage last updated 11 November 2026, accessed 28 November 2026. Check any value at <span style="font-family:monospace">data.worldbank.org/indicator/&lt;code&gt;</span> or through the World Bank API, <span style="font-family:monospace">api.worldbank.org/v2/country/JPN/indicator/&lt;code&gt;</span>.</p>' +
  '<div class="controls"><label for="srcFilter">Filter figures:</label>' +
  '<input type="text" id="srcFilter" placeholder="Type to filter, e.g. GDP or health" size="34" aria-label="Filter figures">' +
  '<span class="note" id="srcCount"></span></div>' +
  '<div class="table-wrap"><table><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>WDI code</th><th>Source</th></tr></thead><tbody id="srcBody">' + rows + '</tbody></table></div>' +
  '<h3>Method notes</h3><ul>' +
  '<li>Values are shown as published; rounding is the site&rsquo;s own. Series in the charts run 2014–2024; where a series ends earlier, the latest published year is used and labelled.</li>' +
  '<li>Derived figures are labelled as such: ages 15–64 (100 minus the two published shares), population density (population divided by land area), services trade (total trade minus merchandise trade), and the trade balances (exports minus imports).</li>' +
  '<li>CO&#8322; figures are from the Global Carbon Budget 2025 as published by Our World in Data (fossil-fuel and industry CO&#8322;, land-use change excluded).</li>' +
  '<li>Gross enrolment can exceed 100% because it counts every pupil enrolled, whatever their age.</li>' +
  '</ul><p><a href="#/">← Back to overview</a></p>';
}

function filterSources(q) {
  const query = q.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll('#srcBody tr').forEach((tr) => {
    const hit = !query || tr.textContent.toLowerCase().includes(query);
    tr.style.display = hit ? '' : 'none';
    if (hit) shown += 1;
  });
  document.getElementById('srcCount').textContent = shown + ' of ' + SOURCES.length + ' figures shown';
}

// ---- Router ----

const ROUTES = {
  '': pageOverview,
  'population': pagePopulation,
  'economy': pageEconomy,
  'trade': pageTrade,
  'health': pageHealth,
  'education': pageEducation,
  'energy': pageEnergy,
  'sources': pageSources,
};

function render() {
  const route = (window.location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
  const fn = ROUTES[route] || pageOverview;
  app.innerHTML = fn();
  navLinks.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-route') === (ROUTES[route] ? route : ''));
  });
  window.scrollTo(0, 0);
  if (route === '') {
    updateYearStrip(2024);
    document.getElementById('yearSel').addEventListener('change', (e) => updateYearStrip(Number(e.target.value)));
  } else if (route === 'population') {
    drawPopChart('total');
    document.getElementById('popTotal').addEventListener('click', () => drawPopChart('total'));
    document.getElementById('popGrowth').addEventListener('click', () => drawPopChart('growth'));
  } else if (route === 'economy') {
    drawEconChart('gdp');
    document.querySelectorAll('#app [data-metric]').forEach((b) => {
      b.addEventListener('click', () => drawEconChart(b.getAttribute('data-metric')));
    });
  } else if (route === 'trade') {
    drawTradeChart('usd');
    document.getElementById('tradeUsd').addEventListener('click', () => drawTradeChart('usd'));
    document.getElementById('tradePct').addEventListener('click', () => drawTradeChart('pct'));
  } else if (route === 'sources') {
    filterSources('');
    document.getElementById('srcFilter').addEventListener('input', (e) => filterSources(e.target.value));
  }
}

window.addEventListener('hashchange', render);
render();
