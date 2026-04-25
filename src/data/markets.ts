export interface MarketRow {
  name: string;
  symbol: string;
  value: number;
  change: number;
  changePercent: number;
}

export const markets: MarketRow[] = [
  { name: "Dow Jones Islamic Market World", symbol: "DJIM", value: 6842.31, change: 38.2, changePercent: 0.56 },
  { name: "S&P Global BMI Shariah", symbol: "SPSH", value: 4128.77, change: -12.4, changePercent: -0.3 },
  { name: "FTSE Shariah All-World", symbol: "FTSESH", value: 3210.55, change: 15.6, changePercent: 0.49 },
  { name: "Bloomberg AAOIFI Sukuk Index", symbol: "BSUK", value: 112.84, change: 0.21, changePercent: 0.19 },
  { name: "Gold Spot (USD/oz)", symbol: "XAU", value: 2384.5, change: 22.1, changePercent: 0.94 },
  { name: "Saudi Tadawul All Share", symbol: "TASI", value: 12184.6, change: 64.3, changePercent: 0.53 },
  { name: "Dubai Financial Market", symbol: "DFM", value: 4521.18, change: -8.9, changePercent: -0.2 },
  { name: "FTSE Bursa Malaysia Hijrah", symbol: "FBMHS", value: 14802.4, change: 102.7, changePercent: 0.7 },
];

export const sukukYields = [
  { date: "Jan", yield: 4.85, sp: 5.1 },
  { date: "Feb", yield: 4.72, sp: 5.05 },
  { date: "Mar", yield: 4.65, sp: 4.98 },
  { date: "Apr", yield: 4.58, sp: 4.92 },
  { date: "May", yield: 4.7, sp: 5.0 },
  { date: "Jun", yield: 4.62, sp: 4.95 },
  { date: "Jul", yield: 4.55, sp: 4.88 },
  { date: "Aug", yield: 4.48, sp: 4.82 },
  { date: "Sep", yield: 4.52, sp: 4.85 },
  { date: "Oct", yield: 4.45, sp: 4.78 },
  { date: "Nov", yield: 4.4, sp: 4.72 },
  { date: "Dec", yield: 4.35, sp: 4.68 },
];

export const breakingNews = [
  "Saudi Arabia mandates additional Sukuk issuance for Vision 2030 funding",
  "AAOIFI publishes new digital asset Shariah standard",
  "Indonesia's green Sukuk oversubscribed 4x",
  "Malaysia's Islamic banking assets cross RM 1.2 trillion",
  "UK FCA approves first retail Halal robo-advisor",
  "Qatar Islamic Bank reports 18% profit jump in Q1",
  "Bahrain launches CBDC pilot with Shariah supervisory board",
];
