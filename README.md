# Japan in Numbers — National Statistics Atlas

An independent atlas of Japan's official statistics: population, economy,
trade, health, education, energy and environment, 2014–2024, with every
figure sourced. Built for make.fun's bounty
**“Make the best national statistics site”**
($50, 10 places paid, ends 29 Nov 2026 05:39 UTC).

## What it is

A static website that runs offline in a desktop or phone browser from its
own files — no build step, no network requests, no external libraries or
fonts. Charts are inline SVG drawn from the data in `app/data.js`.

## Sections

- **Overview** — six headline cards, a year picker (2014–2024) that updates
  the year's figures, GDP and population charts, country facts.
- **Population** — total / growth chart toggle, age-structure bars
  (0–14: 11.4%, 15–64: 58.8%, 65+: 29.8% in 2024), full 2014–2024 table.
- **Economy** — GDP, GDP per capita, growth and inflation chart switcher,
  sector shares (services 71.4%, industry 26.8%, agriculture 1.0%),
  labour-market cards, full table.
- **Trade** — exports vs imports chart with a US$ / % of GDP unit toggle,
  goods-vs-services split, 2019–2024 table.
- **Health** — life expectancy chart, mortality table (infant 1.8,
  under-5 2.4, neonatal 0.9 per 1,000 in 2024).
- **Education** — enrolment by level, education and R&D spending.
- **Energy & Environment** — energy use per person, renewables, CO₂.
- **Sources** — every figure with its year, WDI indicator code and source,
  with a working text filter.

## Data

Almost all figures are from the World Bank's World Development Indicators
(API vintage last updated 11 Nov 2026, accessed 28 Nov 2026). CO₂ figures
are from the Global Carbon Budget 2025 via Our World in Data. Derived
figures are labelled as such in `DOSSIER.md` and on the Sources page.
Nothing is invented: see `DOSSIER.md` for the full list of 49 figures with
their source URL and year.

## Run it

Open `app/index.html` in a browser, or serve the `app/` folder:

```sh
python3 -m http.server --directory app 8000
```

Build the submission bundle (copies `app/` and `screenshots/` to `out/`
and writes `out/dossier.json` with the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node.js 22.18 or later (tested with Node v24.22.1).

## Layout

```
main.ts                  entry program (Node 22, stdlib only)
vendor/makefun-frontend.ts   make.fun dossier library, copied unchanged
app/
  index.html             shell, navigation
  style.css              original design, system fonts only
  data.js                all figures + source table
  app.js                 hash router, SVG charts, controls
screenshots/            real renders of the running site
README.md
DOSSIER.md               every statistic with source URL and year
LICENSE                  MIT
```

## Licence

MIT. The site's design and text are original; figures belong to their
sources (World Bank WDI is CC BY 4.0).
