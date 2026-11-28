// Japan in Numbers — data
// Every figure below comes from the World Bank's World Development
// Indicators (WDI), API vintage last updated 2026-11-11, accessed
// 2026-11-28, unless a figure is marked otherwise. Indicator codes are
// listed in DOSSIER.md so any value can be checked. CO2 figures are from
// the Global Carbon Budget 2025 via Our World in Data. The population
// density is computed from the WDI population and land-area figures.

const YEARS = [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

const SERIES = {
  // Total population, persons (SP.POP.TOTL)
  population: [127276000, 127141000, 127076000, 126972000, 126811000, 126633000, 126261000, 125681593, 125124989, 124516650, 123975371],
  // Population growth, annual % (SP.POP.GROW)
  popGrowth: [-0.13, -0.11, -0.05, -0.08, -0.13, -0.14, -0.29, -0.46, -0.44, -0.49, -0.44],
  // GDP, current US$ billions (NY.GDP.MKTP.CD)
  gdp: [4985.8, 4534.4, 5110.4, 5038.2, 5154.3, 5245.8, 5189.2, 5225.9, 4448.0, 4384.9, 4190.0],
  // GDP per capita, current US$ (NY.GDP.PCAP.CD)
  gdpPc: [39173, 35665, 40215, 39680, 40645, 41425, 41099, 41581, 35548, 35215, 33797],
  // GDP growth, annual % (NY.GDP.MKTP.KD.ZG)
  growth: [0.91, 1.80, 0.71, 1.62, 0.83, -0.31, -4.28, 3.56, 1.33, 0.72, -0.24],
  // Inflation, consumer prices, annual % (FP.CPI.TOTL.ZG)
  inflation: [2.76, 0.80, -0.13, 0.48, 0.99, 0.47, -0.03, -0.23, 2.50, 3.27, 2.74],
  // Unemployment, % of labour force (SL.UEM.TOTL.ZS)
  unemployment: [3.59, 3.39, 3.13, 2.82, 2.47, 2.35, 2.81, 2.81, 2.61, 2.60, 2.50],
  // Exports of goods and services, current US$ billions (NE.EXP.GNFS.CD)
  exports: [853.0, 775.0, 803.5, 867.4, 923.2, 893.8, 785.1, 912.6, 918.4, 923.4, 921.0],
  // Imports of goods and services, current US$ billions (NE.IMP.GNFS.CD)
  imports: [980.0, 799.7, 763.2, 829.9, 922.2, 908.6, 798.6, 938.8, 1077.0, 988.2, 958.4],
  // Merchandise exports, current US$ billions (TX.VAL.MRCH.CD.WT)
  merchExports: [690.2, 624.9, 645.1, 698.3, 738.1, 705.6, 641.3, 756.0, 746.8, 717.3, 707.0],
  // Merchandise imports, current US$ billions (TM.VAL.MRCH.CD.WT)
  merchImports: [812.2, 648.1, 607.7, 672.1, 748.5, 721.0, 635.5, 769.0, 899.9, 787.2, 743.5],
  // Life expectancy at birth, years (SP.DYN.LE00.IN)
  lifeExp: [83.59, 83.79, 83.98, 84.10, 84.21, 84.36, 84.56, 84.45, 84.00, 84.04, 84.04],
  // Urban population, % of total (SP.URB.TOTL.IN.ZS)
  urban: [91.25, 91.35, 91.45, 91.55, 91.64, 91.72, 91.78, 91.87, 91.98, 92.08, 92.19],
  // Fertility rate, births per woman (SP.DYN.TFRT.IN)
  fertility: [1.42, 1.45, 1.44, 1.43, 1.42, 1.36, 1.33, 1.30, 1.26, 1.20, 1.15],
  // Energy use, kg of oil equivalent per capita (EG.USE.PCAP.KG.OE)
  energyPc: [null, null, null, null, null, 3261.6, 3046.8, 3196.4, 3131.3, 3039.4, 3004.2],
};

// Latest-year headline figures (2024 unless a year is given).
const LATEST = {
  population: { value: '123,975,371', year: 2024 },
  popGrowth: { value: '-0.44%', year: 2024 },
  gdp: { value: '$4.19 trillion', year: 2024 },
  gdpPc: { value: '$33,797', year: 2024 },
  gdpPpp: { value: '$6.71 trillion', year: 2024 },
  gdpPcPpp: { value: '$54,156', year: 2024 },
  growth: { value: '-0.2%', year: 2024 },
  inflation: { value: '2.7%', year: 2024 },
  unemployment: { value: '2.5%', year: 2024 },
  youthUnemployment: { value: '3.9%', year: 2024 },
  lfpr: { value: '63.3%', year: 2024 },
  lifeExp: { value: '84.0 years', year: 2024 },
  infantMortality: { value: '1.8', year: 2024 },
  under5Mortality: { value: '2.4', year: 2024 },
  neonatalMortality: { value: '0.9', year: 2024 },
  maternalMortality: { value: '3', year: 2023 },
  healthSpend: { value: '10.7% of GDP', year: 2023 },
  fertility: { value: '1.15', year: 2024 },
  age65: { value: '29.8%', year: 2024 },
  age014: { value: '11.4%', year: 2024 },
  age1564: { value: '58.8%', year: 2024 },
  urban: { value: '92.2%', year: 2024 },
  birthRate: { value: '5.7 per 1,000', year: 2024 },
  deathRate: { value: '13.3 per 1,000', year: 2024 },
  area: { value: '377,975 km²', year: 2024 },
  density: { value: '328 per km²', year: 2024 },
  exports: { value: '$921.0 billion', year: 2024 },
  imports: { value: '$958.4 billion', year: 2024 },
  tradeBalance: { value: '-$37.4 billion', year: 2024 },
  tradeShare: { value: '44.9% of GDP', year: 2024 },
  exportsShare: { value: '22.0% of GDP', year: 2024 },
  importsShare: { value: '22.9% of GDP', year: 2024 },
  currentAccount: { value: '+4.6% of GDP', year: 2024 },
  merchExports: { value: '$707.0 billion', year: 2024 },
  merchImports: { value: '$743.5 billion', year: 2024 },
  merchBalance: { value: '-$36.5 billion', year: 2024 },
  servicesExports: { value: '$214.0 billion', year: 2024 },
  servicesImports: { value: '$214.9 billion', year: 2024 },
  agriculture: { value: '1.0% of GDP', year: 2024 },
  industry: { value: '26.8% of GDP', year: 2024 },
  services: { value: '71.4% of GDP', year: 2024 },
  primaryEnrol: { value: '101.1%', year: 2023 },
  secondaryEnrol: { value: '101.5%', year: 2023 },
  tertiaryEnrol: { value: '64.5%', year: 2023 },
  educationSpend: { value: '3.3% of GDP', year: 2021 },
  rdSpend: { value: '3.4% of GDP', year: 2023 },
  internetUsers: { value: '85.5%', year: 2024 },
  energyPc: { value: '3,004 kg of oil equivalent', year: 2024 },
  renewables: { value: '8.8%', year: 2021 },
  co2Pc: { value: '7.8 tonnes', year: 2024 },
  co2Total: { value: '962 million tonnes', year: 2024 },
};

// Full source table shown on the Sources page (and in DOSSIER.md).
const SOURCES = [
  { indicator: 'Population, total', value: '123,975,371', year: 2024, code: 'SP.POP.TOTL', source: 'World Bank, World Development Indicators' },
  { indicator: 'Population growth, annual %', value: '-0.44%', year: 2024, code: 'SP.POP.GROW', source: 'World Bank, World Development Indicators' },
  { indicator: 'Urban population, % of total', value: '92.2%', year: 2024, code: 'SP.URB.TOTL.IN.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Fertility rate, births per woman', value: '1.15', year: 2024, code: 'SP.DYN.TFRT.IN', source: 'World Bank, World Development Indicators' },
  { indicator: 'Population ages 65 and above, % of total', value: '29.8%', year: 2024, code: 'SP.POP.65UP.TO.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Population ages 0–14, % of total', value: '11.4%', year: 2024, code: 'SP.POP.0014.TO.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Population ages 15–64, % of total', value: '58.8%', year: 2024, code: 'derived: 100 − 11.4 − 29.8', source: 'World Bank, World Development Indicators' },
  { indicator: 'Life expectancy at birth, years', value: '84.0', year: 2024, code: 'SP.DYN.LE00.IN', source: 'World Bank, World Development Indicators' },
  { indicator: 'Birth rate, crude, per 1,000 people', value: '5.7', year: 2024, code: 'SP.DYN.CBRT.IN', source: 'World Bank, World Development Indicators' },
  { indicator: 'Death rate, crude, per 1,000 people', value: '13.3', year: 2024, code: 'SP.DYN.CDRT.IN', source: 'World Bank, World Development Indicators' },
  { indicator: 'Land area, sq. km', value: '377,975', year: 2024, code: 'AG.SRF.TOTL.K2', source: 'World Bank, World Development Indicators' },
  { indicator: 'Population density, people per sq. km', value: '328', year: 2024, code: 'computed: population ÷ land area', source: 'World Bank, World Development Indicators' },
  { indicator: 'GDP, current US$', value: '$4.190 trillion', year: 2024, code: 'NY.GDP.MKTP.CD', source: 'World Bank, World Development Indicators' },
  { indicator: 'GDP per capita, current US$', value: '$33,797', year: 2024, code: 'NY.GDP.PCAP.CD', source: 'World Bank, World Development Indicators' },
  { indicator: 'GDP, PPP, current international $', value: '$6.714 trillion', year: 2024, code: 'NY.GDP.MKTP.PP.CD', source: 'World Bank, World Development Indicators' },
  { indicator: 'GDP per capita, PPP, current international $', value: '$54,156', year: 2024, code: 'NY.GDP.PCAP.PP.CD', source: 'World Bank, World Development Indicators' },
  { indicator: 'GDP growth, annual %', value: '-0.2%', year: 2024, code: 'NY.GDP.MKTP.KD.ZG', source: 'World Bank, World Development Indicators' },
  { indicator: 'Inflation, consumer prices, annual %', value: '2.7%', year: 2024, code: 'FP.CPI.TOTL.ZG', source: 'World Bank, World Development Indicators' },
  { indicator: 'Unemployment, % of labour force', value: '2.5%', year: 2024, code: 'SL.UEM.TOTL.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Unemployment, youth ages 15–24, %', value: '3.9%', year: 2024, code: 'SL.UEM.1524.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Labour force participation rate, % ages 15+', value: '63.3%', year: 2024, code: 'SL.TLF.CACT.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Agriculture, forestry and fishing, value added, % of GDP', value: '1.0%', year: 2024, code: 'NV.AGR.TOTL.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Industry, value added, % of GDP', value: '26.8%', year: 2024, code: 'NV.IND.TOTL.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Services, value added, % of GDP', value: '71.4%', year: 2024, code: 'NV.SRV.TOTL.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Exports of goods and services, current US$', value: '$921.0 billion', year: 2024, code: 'NE.EXP.GNFS.CD', source: 'World Bank, World Development Indicators' },
  { indicator: 'Imports of goods and services, current US$', value: '$958.4 billion', year: 2024, code: 'NE.IMP.GNFS.CD', source: 'World Bank, World Development Indicators' },
  { indicator: 'Exports of goods and services, % of GDP', value: '22.0%', year: 2024, code: 'NE.EXP.GNFS.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Imports of goods and services, % of GDP', value: '22.9%', year: 2024, code: 'NE.IMP.GNFS.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Trade, % of GDP', value: '44.9%', year: 2024, code: 'NE.TRD.GNFS.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Current account balance, % of GDP', value: '+4.6%', year: 2024, code: 'BN.CAB.XOKA.GD.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Merchandise exports, current US$', value: '$707.0 billion', year: 2024, code: 'TX.VAL.MRCH.CD.WT', source: 'World Bank, World Development Indicators' },
  { indicator: 'Merchandise imports, current US$', value: '$743.5 billion', year: 2024, code: 'TM.VAL.MRCH.CD.WT', source: 'World Bank, World Development Indicators' },
  { indicator: 'Services exports, current US$ (derived)', value: '$214.0 billion', year: 2024, code: 'derived: total exports − merchandise exports', source: 'World Bank, World Development Indicators' },
  { indicator: 'Services imports, current US$ (derived)', value: '$214.9 billion', year: 2024, code: 'derived: total imports − merchandise imports', source: 'World Bank, World Development Indicators' },
  { indicator: 'Mortality rate, infant, per 1,000 live births', value: '1.8', year: 2024, code: 'SP.DYN.IMRT.IN', source: 'World Bank, World Development Indicators' },
  { indicator: 'Mortality rate, under-5, per 1,000 live births', value: '2.4', year: 2024, code: 'SH.DYN.MORT', source: 'World Bank, World Development Indicators' },
  { indicator: 'Mortality rate, neonatal, per 1,000 live births', value: '0.9', year: 2024, code: 'SH.DYN.NMRT', source: 'World Bank, World Development Indicators' },
  { indicator: 'Maternal mortality ratio, per 100,000 live births', value: '3', year: 2023, code: 'SH.STA.MMRT', source: 'World Bank, World Development Indicators' },
  { indicator: 'Current health expenditure, % of GDP', value: '10.7%', year: 2023, code: 'SH.XPD.CHEX.GD.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'School enrolment, primary, % gross', value: '101.1%', year: 2023, code: 'SE.PRM.ENRR', source: 'World Bank, World Development Indicators' },
  { indicator: 'School enrolment, secondary, % gross', value: '101.5%', year: 2023, code: 'SE.SEC.ENRR', source: 'World Bank, World Development Indicators' },
  { indicator: 'School enrolment, tertiary, % gross', value: '64.5%', year: 2023, code: 'SE.TER.ENRR', source: 'World Bank, World Development Indicators' },
  { indicator: 'Government expenditure on education, % of GDP', value: '3.3%', year: 2021, code: 'SE.XPD.TOTL.GD.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Research and development expenditure, % of GDP', value: '3.4%', year: 2023, code: 'GB.XPD.RSDV.GD.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Individuals using the Internet, % of population', value: '85.5%', year: 2024, code: 'IT.NET.USER.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'Energy use, kg of oil equivalent per capita', value: '3,004', year: 2024, code: 'EG.USE.PCAP.KG.OE', source: 'World Bank, World Development Indicators' },
  { indicator: 'Renewable energy consumption, % of total final energy', value: '8.8%', year: 2021, code: 'EG.FEC.RNEW.ZS', source: 'World Bank, World Development Indicators' },
  { indicator: 'CO2 emissions per capita, tonnes', value: '7.8', year: 2024, code: 'Global Carbon Budget 2025', source: 'Global Carbon Budget 2025, via Our World in Data' },
  { indicator: 'CO2 emissions, total, million tonnes', value: '962', year: 2024, code: 'Global Carbon Budget 2025', source: 'Global Carbon Budget 2025, via Our World in Data' },
];
