/** Static prototype data for Dealer Inventory module */

export type VelocityTab =
  | "all"
  | "fast"
  | "problem"
  | "aging60"
  | "deficit";

export type ModelVelocityRow = {
  id: string;
  brandLine: string;
  model: string;
  stock: number;
  avgDaysToSale: number;
  velocityMomPct: number;
  aging60PlusPct: number;
  monthlyVelocityUnits: number;
  dealerCoveragePct: number;
  demandTrend: "up" | "down" | "flat";
  segment: VelocityTab[];
};

export type DealerPerformanceRow = {
  id: string;
  dealer: string;
  region: string;
  stock: number;
  avgSaleDays: number;
  salesVelocityPct: number;
  agingPct: number;
  conversionPct: number;
  inventoryHealth: number;
  tier: "top" | "mid" | "risk";
};

export type AgingBucketKey = "d0_30" | "d31_60" | "d61_90" | "d90";

export type AgingStackRow = {
  key: string;
  label: string;
  d0_30: number;
  d31_60: number;
  d61_90: number;
  d90: number;
};

export type VehicleCardDatum = {
  id: string;
  model: string;
  stock: number;
  avgSaleDays: number;
  topRegion: string;
  demandTrend: "up" | "down" | "flat";
  accent: string;
};

export const DEALER_WAREHOUSE_KPIS = [
  {
    id: "stock",
    title: "Vehicles in stock",
    value: "48 240",
    deltaLabel: "+2.4% vs prior mo.",
    positive: true,
    spark: [
      44.2, 44.8, 45.1, 45.9, 46.2, 46.8, 47.1, 47.4, 47.8, 48.0, 48.1, 48.24,
    ],
    stroke: "rgb(56, 189, 248)",
    strokeMuted: "rgba(56, 189, 248, 0.35)",
  },
  {
    id: "avg_sale",
    title: "Avg. days to sale",
    value: "41 days",
    deltaLabel: "-3.1 d vs prior mo.",
    positive: true,
    spark: [46, 45, 44.5, 44, 43.2, 42.8, 42.1, 41.6, 41.2, 41.0, 40.9, 41],
    stroke: "rgb(129, 140, 248)",
    strokeMuted: "rgba(129, 140, 248, 0.35)",
  },
  {
    id: "turnover",
    title: "Network turns",
    value: "8,7×",
    deltaLabel: "+0.4x vs prior mo.",
    positive: true,
    spark: [7.4, 7.5, 7.6, 7.8, 8.0, 8.1, 8.2, 8.35, 8.4, 8.45, 8.5, 8.7],
    stroke: "rgb(52, 211, 153)",
    strokeMuted: "rgba(52, 211, 153, 0.35)",
  },
  {
    id: "aging60",
    title: "Aging 60+ days",
    value: "18%",
    deltaLabel: "+1.2 pp vs prior mo.",
    positive: false,
    spark: [15.2, 15.6, 16.0, 16.4, 16.8, 17.1, 17.4, 17.6, 17.8, 17.9, 18.0, 18],
    stroke: "rgb(251, 191, 36)",
    strokeMuted: "rgba(251, 191, 36, 0.35)",
  },
  {
    id: "health",
    title: "Stock Health Index",
    value: "82/100",
    deltaLabel: "+4 pts vs prior mo.",
    positive: true,
    spark: [72, 74, 75, 76, 77, 78, 79, 79.5, 80, 80.5, 81.2, 82],
    stroke: "rgb(34, 211, 238)",
    strokeMuted: "rgba(34, 211, 238, 0.35)",
  },
  {
    id: "sold30",
    title: "Sold (30d)",
    value: "12 480",
    deltaLabel: "+6.1% vs prior mo.",
    positive: true,
    spark: [
      10.2, 10.6, 10.9, 11.1, 11.4, 11.7, 11.9, 12.0, 12.1, 12.2, 12.35, 12.48,
    ],
    stroke: "rgb(96, 165, 250)",
    strokeMuted: "rgba(96, 165, 250, 0.35)",
  },
  {
    id: "shortage",
    title: "Shortage SKUs",
    value: "14",
    deltaLabel: "+2 vs prior mo.",
    positive: false,
    spark: [9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14],
    stroke: "rgb(248, 113, 113)",
    strokeMuted: "rgba(248, 113, 113, 0.35)",
  },
  {
    id: "surplus",
    title: "Surplus SKUs",
    value: "9",
    deltaLabel: "-1 vs prior mo.",
    positive: true,
    spark: [12, 12, 11, 11, 11, 10, 10, 10, 9, 9, 9, 9],
    stroke: "rgb(244, 114, 182)",
    strokeMuted: "rgba(244, 114, 182, 0.35)",
  },
] as const;

export const FILTER_BRANDS = [
  "OMODA",
  "TENET",
  "JAECOO",
  "SOLARIS",
  "JELAND",
  "TENET PLUS",
  "ESTEO",
] as const;

export const FILTER_HOLDINGS = [
  "AutoGrand Group",
  "Region Auto",
  "SibAuto Holding",
  "Premium Motors",
  "YugTrans Auto",
] as const;

export const FILTER_DEALER_CENTERS = [
  "AutoGrand Moscow",
  "AutoGrand St. Petersburg",
  "Region Auto Krasnodar",
  "SibAuto Novosibirsk",
  "Premium Kazan",
  "YugTrans Rostov",
  "OMODA Center Yekaterinburg",
] as const;

export const MODEL_VELOCITY_ROWS: ModelVelocityRow[] = [
  {
    id: "tenet-t7",
    brandLine: "TENET",
    model: "T7",
    stock: 3420,
    avgDaysToSale: 24,
    velocityMomPct: 18,
    aging60PlusPct: 8,
    monthlyVelocityUnits: 1280,
    dealerCoveragePct: 94,
    demandTrend: "up",
    segment: ["all", "fast", "deficit"],
  },
  {
    id: "omoda-c5",
    brandLine: "OMODA",
    model: "C5",
    stock: 5120,
    avgDaysToSale: 38,
    velocityMomPct: -4,
    aging60PlusPct: 21,
    monthlyVelocityUnits: 920,
    dealerCoveragePct: 88,
    demandTrend: "down",
    segment: ["all", "problem", "aging60"],
  },
  {
    id: "jaecoo-j7",
    brandLine: "JAECOO",
    model: "J7",
    stock: 2860,
    avgDaysToSale: 29,
    velocityMomPct: 12,
    aging60PlusPct: 11,
    monthlyVelocityUnits: 740,
    dealerCoveragePct: 91,
    demandTrend: "up",
    segment: ["all", "fast"],
  },
  {
    id: "solaris-hs",
    brandLine: "SOLARIS",
    model: "HS",
    stock: 4180,
    avgDaysToSale: 52,
    velocityMomPct: -9,
    aging60PlusPct: 28,
    monthlyVelocityUnits: 510,
    dealerCoveragePct: 79,
    demandTrend: "down",
    segment: ["all", "problem", "aging60"],
  },
  {
    id: "omoda-c7",
    brandLine: "OMODA",
    model: "C7",
    stock: 1960,
    avgDaysToSale: 33,
    velocityMomPct: 6,
    aging60PlusPct: 14,
    monthlyVelocityUnits: 430,
    dealerCoveragePct: 85,
    demandTrend: "flat",
    segment: ["all"],
  },
  {
    id: "tenet-t5",
    brandLine: "TENET",
    model: "T5",
    stock: 2640,
    avgDaysToSale: 31,
    velocityMomPct: 9,
    aging60PlusPct: 12,
    monthlyVelocityUnits: 610,
    dealerCoveragePct: 89,
    demandTrend: "up",
    segment: ["all", "fast"],
  },
  {
    id: "jaecoo-j8",
    brandLine: "JAECOO",
    model: "J8",
    stock: 1520,
    avgDaysToSale: 27,
    velocityMomPct: 15,
    aging60PlusPct: 9,
    monthlyVelocityUnits: 402,
    dealerCoveragePct: 76,
    demandTrend: "up",
    segment: ["all", "fast", "deficit"],
  },
  {
    id: "jel-x1",
    brandLine: "JELAND",
    model: "X1",
    stock: 980,
    avgDaysToSale: 44,
    velocityMomPct: -2,
    aging60PlusPct: 19,
    monthlyVelocityUnits: 210,
    dealerCoveragePct: 68,
    demandTrend: "flat",
    segment: ["all", "aging60"],
  },
  {
    id: "tenet-plus-p9",
    brandLine: "TENET PLUS",
    model: "P9",
    stock: 1240,
    avgDaysToSale: 36,
    velocityMomPct: 7,
    aging60PlusPct: 16,
    monthlyVelocityUnits: 318,
    dealerCoveragePct: 82,
    demandTrend: "up",
    segment: ["all"],
  },
  {
    id: "este-e3",
    brandLine: "ESTEO",
    model: "E3",
    stock: 760,
    avgDaysToSale: 41,
    velocityMomPct: 3,
    aging60PlusPct: 17,
    monthlyVelocityUnits: 168,
    dealerCoveragePct: 71,
    demandTrend: "flat",
    segment: ["all"],
  },
  {
    id: "solaris-krx",
    brandLine: "SOLARIS",
    model: "KRX",
    stock: 3320,
    avgDaysToSale: 48,
    velocityMomPct: -6,
    aging60PlusPct: 24,
    monthlyVelocityUnits: 445,
    dealerCoveragePct: 81,
    demandTrend: "down",
    segment: ["all", "problem", "aging60"],
  },
  {
    id: "omoda-s5",
    brandLine: "OMODA",
    model: "S5",
    stock: 890,
    avgDaysToSale: 22,
    velocityMomPct: 21,
    aging60PlusPct: 6,
    monthlyVelocityUnits: 290,
    dealerCoveragePct: 73,
    demandTrend: "up",
    segment: ["all", "fast", "deficit"],
  },
];

export const DEALER_PERFORMANCE_ROWS: DealerPerformanceRow[] = [
  {
    id: "ag-msk",
    dealer: "AutoGrand Moscow",
    region: "Moscow",
    stock: 1840,
    avgSaleDays: 18,
    salesVelocityPct: 24,
    agingPct: 4,
    conversionPct: 38,
    inventoryHealth: 94,
    tier: "top",
  },
  {
    id: "ag-spb",
    dealer: "AutoGrand St. Petersburg",
    region: "Saint Petersburg",
    stock: 1420,
    avgSaleDays: 22,
    salesVelocityPct: 16,
    agingPct: 7,
    conversionPct: 35,
    inventoryHealth: 90,
    tier: "top",
  },
  {
    id: "prem-kzn",
    dealer: "Premium Kazan",
    region: "Tatarstan",
    stock: 980,
    avgSaleDays: 26,
    salesVelocityPct: 11,
    agingPct: 9,
    conversionPct: 33,
    inventoryHealth: 86,
    tier: "mid",
  },
  {
    id: "omoda-ekb",
    dealer: "OMODA Center Yekaterinburg",
    region: "Sverdlovsk Oblast",
    stock: 1120,
    avgSaleDays: 34,
    salesVelocityPct: 4,
    agingPct: 14,
    conversionPct: 29,
    inventoryHealth: 78,
    tier: "mid",
  },
  {
    id: "reg-krd",
    dealer: "Region Auto Krasnodar",
    region: "Krasnodar Krai",
    stock: 1640,
    avgSaleDays: 61,
    salesVelocityPct: -11,
    agingPct: 32,
    conversionPct: 21,
    inventoryHealth: 52,
    tier: "risk",
  },
  {
    id: "sib-nsk",
    dealer: "SibAuto Novosibirsk",
    region: "Novosibirsk Oblast",
    stock: 860,
    avgSaleDays: 39,
    salesVelocityPct: -3,
    agingPct: 18,
    conversionPct: 26,
    inventoryHealth: 71,
    tier: "mid",
  },
  {
    id: "yug-rnd",
    dealer: "YugTrans Rostov",
    region: "Rostov Oblast",
    stock: 720,
    avgSaleDays: 45,
    salesVelocityPct: -7,
    agingPct: 22,
    conversionPct: 24,
    inventoryHealth: 64,
    tier: "risk",
  },
];

export const AGING_BY_BRAND: AgingStackRow[] = [
  { key: "omoda", label: "OMODA", d0_30: 62, d31_60: 24, d61_90: 10, d90: 4 },
  { key: "tenet", label: "TENET", d0_30: 71, d31_60: 18, d61_90: 8, d90: 3 },
  { key: "jaecoo", label: "JAECOO", d0_30: 68, d31_60: 20, d61_90: 9, d90: 3 },
  { key: "solaris", label: "SOLARIS", d0_30: 48, d31_60: 28, d61_90: 16, d90: 8 },
  { key: "jel", label: "JELAND", d0_30: 55, d31_60: 26, d61_90: 12, d90: 7 },
];

export const AGING_BY_DEALER: AgingStackRow[] = [
  {
    key: "ag-msk",
    label: "AutoGrand MSK",
    d0_30: 78,
    d31_60: 15,
    d61_90: 5,
    d90: 2,
  },
  {
    key: "reg-krd",
    label: "Region Auto",
    d0_30: 38,
    d31_60: 30,
    d61_90: 20,
    d90: 12,
  },
  {
    key: "prem-kzn",
    label: "Premium Kazan",
    d0_30: 64,
    d31_60: 22,
    d61_90: 10,
    d90: 4,
  },
  {
    key: "sib-nsk",
    label: "SibAuto",
    d0_30: 52,
    d31_60: 28,
    d61_90: 14,
    d90: 6,
  },
];

export const AGING_BY_REGION: AgingStackRow[] = [
  { key: "msk", label: "Moscow", d0_30: 72, d31_60: 18, d61_90: 7, d90: 3 },
  { key: "spb", label: "SPB", d0_30: 68, d31_60: 20, d61_90: 9, d90: 3 },
  { key: "krd", label: "South", d0_30: 44, d31_60: 32, d61_90: 16, d90: 8 },
  { key: "kzn", label: "Volga", d0_30: 58, d31_60: 26, d61_90: 12, d90: 4 },
  { key: "ekb", label: "Urals", d0_30: 54, d31_60: 28, d61_90: 13, d90: 5 },
];

export const AI_INVENTORY_INSIGHTS = [
  "OMODA C5 is building in the Southern Federal District. Increase digital spend and tune subsidy terms.",
  "TENET T7 is selling unusually fast in Krasnodar. Stock-out risk in ~18 days.",
  "Dealer Region Auto is losing warehouse throughput: 60+ aging up 14%.",
  "JAECOO J7 outperforming in premium dealer clusters.",
  "SOLARIS HS underperforming in leasing-heavy regions.",
] as const;

export const VEHICLE_CARD_DATA: VehicleCardDatum[] = [
  {
    id: "vc1",
    model: "TENET T7",
    stock: 3420,
    avgSaleDays: 24,
    topRegion: "Krasnodar",
    demandTrend: "up",
    accent: "from-cyan-500/25 via-sky-500/10 to-transparent",
  },
  {
    id: "vc2",
    model: "OMODA C5",
    stock: 5120,
    avgSaleDays: 38,
    topRegion: "Moscow",
    demandTrend: "down",
    accent: "from-amber-500/20 via-orange-500/8 to-transparent",
  },
  {
    id: "vc3",
    model: "JAECOO J7",
    stock: 2860,
    avgSaleDays: 29,
    topRegion: "SPB",
    demandTrend: "up",
    accent: "from-emerald-500/22 via-teal-500/10 to-transparent",
  },
  {
    id: "vc4",
    model: "SOLARIS HS",
    stock: 4180,
    avgSaleDays: 52,
    topRegion: "Samara",
    demandTrend: "down",
    accent: "from-rose-500/18 via-fuchsia-500/8 to-transparent",
  },
];
