import type { BrandId } from "@/lib/brands";
import type { ExecutiveKpiDatum } from "@/lib/kpi-brand-datasets";
import { getExecutiveKpis } from "@/lib/kpi-brand-datasets";
import type {
  PlanFactTableRow,
  TopModelRow,
  RegionTabRow,
} from "@/lib/executive-analytics-board-datasets";

/** Dealer preview row (holding-level mock). */
export type DealerPreviewRow = {
  name: string;
  sales: number;
  credit: number;
  o2o: number;
  casco: number;
  nps: number;
};

export type FunnelStage = {
  label: string;
  count: number;
  pct: number;
};

export type FinancialEcosystemCard = {
  label: string;
  value: string;
  unit: string;
  delta: string;
  tone: string;
};

export type LifecycleMetric = {
  label: string;
  value: string;
  hint: string;
  spark?: number[];
};

export type MarketShareRow = { brand: string; share: number };
export type CompetitorRow = {
  name: string;
  sales: number;
  source: string;
};

export type ExecutiveBrandAnalyticsPreset = {
  legalPct: number;
  creditOfPhys: number;
  cashOfPhys: number;
  planRows: PlanFactTableRow[];
  donutCenterTotal: number;
  topModels: TopModelRow[];
  regionTabRows: RegionTabRow[];
};

export type ExecutiveBrandSlice = {
  /** Choropleth intensity vs portfolio (1 = baseline). */
  choroplethScale: number;
  dealerPointsLabel: string;
  dealers: DealerPreviewRow[];
  funnel: FunnelStage[];
  funnelConversionPct: string;
  funnelDays: string;
  financialEcosystem: FinancialEcosystemCard[];
  customerLifecycle: LifecycleMetric[];
  marketPreview: {
    shares: MarketShareRow[];
    competitors: CompetitorRow[];
    regionalPenetrationPct: number;
    dealerPoints: number;
  };
  analytics: ExecutiveBrandAnalyticsPreset;
};

function donutRows(
  legalPct: number,
  creditOfPhys: number,
  cashOfPhys: number
): Pick<
  ExecutiveBrandAnalyticsPreset,
  "legalPct" | "creditOfPhys" | "cashOfPhys"
> {
  return { legalPct, creditOfPhys, cashOfPhys };
}

const BASE_DEALERS: DealerPreviewRow[] = [
  { name: "AutoGrand Holding", sales: 612, credit: 68, o2o: 24, casco: 71, nps: 62 },
  { name: "Rolf · Moscow", sales: 548, credit: 64, o2o: 22, casco: 69, nps: 58 },
  { name: "Avilon Group", sales: 491, credit: 59, o2o: 19, casco: 66, nps: 55 },
  { name: "TransTechService", sales: 438, credit: 55, o2o: 17, casco: 63, nps: 51 },
  { name: "Panavto", sales: 402, credit: 52, o2o: 16, casco: 61, nps: 49 },
];

function scaleDealers(rows: DealerPreviewRow[], k: number): DealerPreviewRow[] {
  return rows.map((r) => ({
    ...r,
    sales: Math.max(120, Math.round(r.sales * k)),
    credit: Math.min(78, Math.round(r.credit * (0.92 + k * 0.06))),
    o2o: Math.min(32, Math.round(r.o2o * (0.9 + k * 0.08))),
    casco: Math.min(78, Math.round(r.casco * (0.95 + k * 0.05))),
    nps: Math.min(68, Math.round(r.nps + (k - 1) * 4)),
  }));
}

/**
 * Structured mock by brand: dealers, funnel, finance, lifecycle, market,
 * analytics presets and choropleth scale. KPI rows come from `getExecutiveKpis` in
 * `kpi-brand-datasets.ts`; full slice via `getExecutiveBrandDataWithKpis`.
 */
export const brandData: Record<BrandId, ExecutiveBrandSlice> = {
  all: {
    choroplethScale: 1,
    dealerPointsLabel: "412 active outlets · 8 federal districts",
    dealers: BASE_DEALERS,
    funnel: [
      { label: "Online offers captured", count: 42800, pct: 100 },
      { label: "Contact established", count: 31200, pct: 72.9 },
      { label: "Appointment booked", count: 18600, pct: 43.5 },
      { label: "Showroom visit completed", count: 12400, pct: 29.0 },
      { label: "Vehicle delivered", count: 8142, pct: 19.0 },
    ],
    funnelConversionPct: "19.0%",
    funnelDays: "18.4 days",
    financialEcosystem: [
      { label: "Retail finance contracts", value: "4 280", unit: "contracts", delta: "+5,2%", tone: "text-blue-300" },
      { label: "Lease volume", value: "2,1", unit: "B ₽", delta: "+3,1%", tone: "text-violet-300" },
      { label: "Factoring book", value: "6,8", unit: "B ₽", delta: "+1,9%", tone: "text-sky-300" },
      { label: "CASCO policies sold", value: "5 640", unit: "policies", delta: "+4,8%", tone: "text-emerald-300" },
      { label: "Ancillary revenue", value: "286", unit: "M ₽", delta: "+6,4%", tone: "text-amber-300" },
      { label: "Subsidy utilization", value: "1,24", unit: "B ₽", delta: "103% of plan", tone: "text-amber-400" },
      { label: "Partner commission", value: "410", unit: "M ₽", delta: "+3,7%", tone: "text-violet-300" },
    ],
    customerLifecycle: [
      { label: "Avg. ownership cycle", value: "3.4 yrs", hint: "Portfolio median" },
      { label: "Upgrade forecast (6 mo.)", value: "2 840", hint: "High-propensity accounts" },
      { label: "Time-to-maturity", value: "8.2 mo.", hint: "To trade-in readiness" },
      { label: "Repeat purchase", value: "14,6%", hint: "Trailing 24 months" },
      {
        label: "NPS (trend)",
        value: "54 → 57",
        hint: "+3 pp QoQ",
        spark: [48, 49, 50, 51, 52, 53, 54, 55, 56, 57],
      },
    ],
    marketPreview: {
      shares: [
        { brand: "OMODA", share: 8.2 },
        { brand: "TENET", share: 6.4 },
        { brand: "JAECOO", share: 5.1 },
        { brand: "SOLARIS", share: 4.3 },
      ],
      competitors: [
        { name: "Haval", sales: 9840, source: "Public market data" },
        { name: "Chery", sales: 9120, source: "Public market data" },
        { name: "Geely", sales: 8640, source: "Public market data" },
      ],
      regionalPenetrationPct: 74,
      dealerPoints: 412,
    },
    analytics: {
      ...donutRows(28, 61, 28),
      planRows: [
        {
          id: "units",
          label: "Vehicle sales (units)",
          plan: 120_000,
          fact: 58_420,
          forecast: 117_300,
          kind: "units",
          completionOverride: 97,
        },
        {
          id: "gmv",
          label: "GMV",
          plan: 250,
          fact: 112,
          forecast: 248,
          kind: "billions",
          completionOverride: 99,
        },
        {
          id: "creditShare",
          label: "Finance penetration",
          plan: 65,
          fact: 61,
          forecast: 64,
          kind: "percent",
          completionOverride: 98,
        },
        {
          id: "subPlan",
          label: "Subsidies (plan)",
          plan: 3.6,
          fact: 1.24,
          forecast: 3.2,
          kind: "billions2",
          completionOverride: 89,
        },
        {
          id: "subIssue",
          label: "Subsidies (disbursed)",
          plan: 3.2,
          fact: 1.12,
          forecast: 3.05,
          kind: "billions2",
          completionOverride: 95,
        },
      ],
      donutCenterTotal: 8142,
      topModels: [
        { rank: 1, name: "OMODA C5", sales: 1245 },
        { rank: 2, name: "TENET T7", sales: 1102 },
        { rank: 3, name: "JAECOO J7", sales: 987 },
        { rank: 4, name: "SOLARIS HS", sales: 812 },
        { rank: 5, name: "JELAND JL7", sales: 745 },
      ],
      regionTabRows: [
        { region: "Moscow & Moscow Oblast", sales: 2140, share: 26.3 },
        { region: "St. Petersburg & Northwest", sales: 1186, share: 14.6 },
        { region: "Volga", sales: 1042, share: 12.8 },
        { region: "South", sales: 978, share: 12.0 },
        { region: "Urals", sales: 864, share: 10.6 },
      ],
    },
  },

  omoda: {
    choroplethScale: 1.08,
    dealerPointsLabel: "428 active outlets · retail coverage expanded",
    dealers: scaleDealers(BASE_DEALERS, 1.12),
    funnel: [
      { label: "Online offers captured", count: 46200, pct: 100 },
      { label: "Contact established", count: 34100, pct: 73.8 },
      { label: "Appointment booked", count: 21200, pct: 45.9 },
      { label: "Showroom visit completed", count: 14800, pct: 32.0 },
      { label: "Vehicle delivered", count: 9380, pct: 20.3 },
    ],
    funnelConversionPct: "20.3%",
    funnelDays: "16.9 days",
    financialEcosystem: [
      { label: "Retail finance contracts", value: "3 960", unit: "contracts", delta: "+7,8%", tone: "text-blue-300" },
      { label: "Lease volume", value: "1,72", unit: "B ₽", delta: "+2,4%", tone: "text-violet-300" },
      { label: "Factoring book", value: "4,95", unit: "B ₽", delta: "−3.4% · favorable", tone: "text-sky-300" },
      { label: "CASCO policies sold", value: "6 120", unit: "policies", delta: "+6,1%", tone: "text-emerald-300" },
      { label: "Ancillary revenue", value: "342", unit: "M ₽", delta: "+8,2%", tone: "text-amber-300" },
      { label: "Subsidy utilization", value: "1,02", unit: "B ₽", delta: "93% of plan", tone: "text-emerald-300" },
      { label: "Partner commission", value: "486", unit: "M ₽", delta: "+5,2%", tone: "text-violet-300" },
    ],
    customerLifecycle: [
      { label: "Avg. ownership cycle", value: "3.1 yrs", hint: "Mass segment · rapid turnover" },
      { label: "Upgrade forecast (6 mo.)", value: "3 180", hint: "OMODA C5 / C7 cross-sell" },
      { label: "Time-to-maturity", value: "7.4 mo.", hint: "Below portfolio average" },
      { label: "Repeat purchase", value: "16,2%", hint: "Strong showroom & service" },
      {
        label: "NPS (trend)",
        value: "56 → 59",
        hint: "+3 pp · retail",
        spark: [51, 52, 53, 54, 55, 56, 56, 57, 58, 59],
      },
    ],
    marketPreview: {
      shares: [
        { brand: "OMODA", share: 9.4 },
        { brand: "TENET", share: 6.1 },
        { brand: "JAECOO", share: 5.4 },
        { brand: "SOLARIS", share: 4.0 },
      ],
      competitors: [
        { name: "Haval", sales: 9840, source: "Public market data" },
        { name: "Chery", sales: 9120, source: "Public market data" },
        { name: "Geely", sales: 8640, source: "Public market data" },
      ],
      regionalPenetrationPct: 78,
      dealerPoints: 428,
    },
    analytics: {
      ...donutRows(22, 52, 34),
      planRows: [
        {
          id: "units",
          label: "Vehicle sales (units)",
          plan: 102_000,
          fact: 49_200,
          forecast: 98_800,
          kind: "units",
          completionOverride: 96,
        },
        {
          id: "gmv",
          label: "GMV",
          plan: 220,
          fact: 102,
          forecast: 216,
          kind: "billions",
          completionOverride: 98,
        },
        {
          id: "creditShare",
          label: "Finance penetration",
          plan: 58,
          fact: 54,
          forecast: 56,
          kind: "percent",
          completionOverride: 96,
        },
        {
          id: "subPlan",
          label: "Subsidies (plan)",
          plan: 1.1,
          fact: 0.98,
          forecast: 1.05,
          kind: "billions2",
          completionOverride: 92,
        },
        {
          id: "subIssue",
          label: "Subsidies (disbursed)",
          plan: 1.05,
          fact: 0.91,
          forecast: 1.0,
          kind: "billions2",
          completionOverride: 94,
        },
      ],
      donutCenterTotal: 9380,
      topModels: [
        { rank: 1, name: "OMODA C5", sales: 1680 },
        { rank: 2, name: "OMODA C7", sales: 1210 },
        { rank: 3, name: "TENET T7", sales: 1040 },
        { rank: 4, name: "JAECOO J7", sales: 920 },
        { rank: 5, name: "SOLARIS HS", sales: 780 },
      ],
      regionTabRows: [
        { region: "Moscow & Moscow Oblast", sales: 2480, share: 26.4 },
        { region: "St. Petersburg & Northwest", sales: 1380, share: 14.7 },
        { region: "Volga", sales: 1210, share: 12.9 },
        { region: "South", sales: 1120, share: 11.9 },
        { region: "Urals", sales: 980, share: 10.4 },
      ],
    },
  },

  tenet: {
    choroplethScale: 0.94,
    dealerPointsLabel: "396 active outlets · finance-led showrooms",
    dealers: scaleDealers(BASE_DEALERS, 0.96).map((r, i) => ({
      ...r,
      credit: Math.min(76, r.credit + 4 + i),
      o2o: Math.min(30, r.o2o + 3),
    })),
    funnel: [
      { label: "Online offers captured", count: 40100, pct: 100 },
      { label: "Contact established", count: 29800, pct: 74.3 },
      { label: "Appointment booked", count: 17600, pct: 43.9 },
      { label: "Showroom visit completed", count: 12100, pct: 30.2 },
      { label: "Vehicle delivered", count: 6120, pct: 15.3 },
    ],
    funnelConversionPct: "15.3%",
    funnelDays: "19.8 days",
    financialEcosystem: [
      { label: "Retail finance contracts", value: "4 820", unit: "contracts", delta: "+9,4%", tone: "text-blue-300" },
      { label: "Lease volume", value: "2,48", unit: "B ₽", delta: "+5,2%", tone: "text-violet-300" },
      { label: "Factoring book", value: "7,95", unit: "B ₽", delta: "+6,2%", tone: "text-sky-300" },
      { label: "CASCO policies sold", value: "5 420", unit: "policies", delta: "+5,9%", tone: "text-emerald-300" },
      { label: "Ancillary revenue", value: "268", unit: "M ₽", delta: "+4,1%", tone: "text-amber-300" },
      { label: "Subsidy utilization", value: "1,48", unit: "B ₽", delta: "112% of plan", tone: "text-amber-400" },
      { label: "Partner commission", value: "402", unit: "M ₽", delta: "+6,4%", tone: "text-violet-300" },
    ],
    customerLifecycle: [
      { label: "Avg. ownership cycle", value: "3.6 yrs", hint: "Finance programs · long tail" },
      { label: "Upgrade forecast (6 mo.)", value: "2 420", hint: "TENET T7 / T9 family" },
      { label: "Time-to-maturity", value: "8.9 mo.", hint: "Above portfolio average" },
      { label: "Repeat purchase", value: "13,1%", hint: "Below OMODA · higher ticket" },
      {
        label: "NPS (trend)",
        value: "52 → 54",
        hint: "+2 pp · subsidy control",
        spark: [49, 50, 50, 51, 51, 52, 52, 53, 53, 54],
      },
    ],
    marketPreview: {
      shares: [
        { brand: "TENET", share: 7.1 },
        { brand: "OMODA", share: 7.8 },
        { brand: "JAECOO", share: 5.2 },
        { brand: "SOLARIS", share: 4.2 },
      ],
      competitors: [
        { name: "Haval", sales: 9840, source: "Public market data" },
        { name: "Chery", sales: 9120, source: "Public market data" },
        { name: "Geely", sales: 8640, source: "Public market data" },
      ],
      regionalPenetrationPct: 71,
      dealerPoints: 396,
    },
    analytics: {
      ...donutRows(24, 68, 22),
      planRows: [
        {
          id: "units",
          label: "Vehicle sales (units)",
          plan: 68_000,
          fact: 32_800,
          forecast: 65_200,
          kind: "units",
          completionOverride: 95,
        },
        {
          id: "gmv",
          label: "GMV",
          plan: 172,
          fact: 78,
          forecast: 168,
          kind: "billions",
          completionOverride: 97,
        },
        {
          id: "creditShare",
          label: "Finance penetration",
          plan: 70,
          fact: 72,
          forecast: 71,
          kind: "percent",
          completionOverride: 101,
        },
        {
          id: "subPlan",
          label: "Subsidies (plan)",
          plan: 1.32,
          fact: 1.48,
          forecast: 1.38,
          kind: "billions2",
          completionOverride: 104,
        },
        {
          id: "subIssue",
          label: "Subsidies (disbursed)",
          plan: 1.22,
          fact: 1.36,
          forecast: 1.28,
          kind: "billions2",
          completionOverride: 105,
        },
      ],
      donutCenterTotal: 6120,
      topModels: [
        { rank: 1, name: "TENET T7", sales: 1520 },
        { rank: 2, name: "TENET T9", sales: 1180 },
        { rank: 3, name: "OMODA C5", sales: 980 },
        { rank: 4, name: "JAECOO J7", sales: 860 },
        { rank: 5, name: "SOLARIS HS", sales: 720 },
      ],
      regionTabRows: [
        { region: "Moscow & Moscow Oblast", sales: 1880, share: 30.7 },
        { region: "St. Petersburg & Northwest", sales: 1020, share: 16.7 },
        { region: "Volga", sales: 880, share: 14.4 },
        { region: "South", sales: 760, share: 12.4 },
        { region: "Urals", sales: 640, share: 10.5 },
      ],
    },
  },

  jaecoo: {
    choroplethScale: 0.88,
    dealerPointsLabel: "312 premium salons · concentrated network",
    dealers: scaleDealers(BASE_DEALERS, 0.78).map((r) => ({
      ...r,
      credit: Math.min(74, r.credit + 2),
      casco: Math.min(76, r.casco + 3),
    })),
    funnel: [
      { label: "Online offers captured", count: 28600, pct: 100 },
      { label: "Contact established", count: 21400, pct: 74.8 },
      { label: "Appointment booked", count: 13800, pct: 48.3 },
      { label: "Showroom visit completed", count: 9200, pct: 32.2 },
      { label: "Vehicle delivered", count: 5620, pct: 19.7 },
    ],
    funnelConversionPct: "19.7%",
    funnelDays: "21.2 days",
    financialEcosystem: [
      { label: "Retail finance contracts", value: "3 420", unit: "contracts", delta: "+4,2%", tone: "text-blue-300" },
      { label: "Lease volume", value: "2,86", unit: "B ₽", delta: "+6,8%", tone: "text-violet-300" },
      { label: "Factoring book", value: "5,15", unit: "B ₽", delta: "−1,2%", tone: "text-sky-300" },
      { label: "CASCO policies sold", value: "4 180", unit: "policies", delta: "+5,5%", tone: "text-emerald-300" },
      { label: "Ancillary revenue", value: "412", unit: "M ₽", delta: "+9,1%", tone: "text-amber-300" },
      { label: "Subsidy utilization", value: "0,91", unit: "B ₽", delta: "87% of plan", tone: "text-emerald-300" },
      { label: "Partner commission", value: "528", unit: "M ₽", delta: "+4,1%", tone: "text-violet-300" },
    ],
    customerLifecycle: [
      { label: "Avg. ownership cycle", value: "3.9 yrs", hint: "Premium retention effect" },
      { label: "Upgrade forecast (6 mo.)", value: "1 860", hint: "JAECOO J8 / J7 PHEV" },
      { label: "Time-to-maturity", value: "9.4 mo.", hint: "Longer decision cycle" },
      { label: "Repeat purchase", value: "18,4%", hint: "VIP programs" },
      {
        label: "NPS (trend)",
        value: "58 → 61",
        hint: "+3 pp · premium service",
        spark: [53, 54, 55, 55, 56, 57, 57, 58, 59, 61],
      },
    ],
    marketPreview: {
      shares: [
        { brand: "JAECOO", share: 6.2 },
        { brand: "OMODA", share: 7.9 },
        { brand: "TENET", share: 5.8 },
        { brand: "SOLARIS", share: 3.9 },
      ],
      competitors: [
        { name: "Lexus", sales: 4120, source: "Public market data" },
        { name: "Volvo", sales: 3840, source: "Public market data" },
        { name: "Genesis", sales: 2680, source: "Public market data" },
      ],
      regionalPenetrationPct: 62,
      dealerPoints: 312,
    },
    analytics: {
      ...donutRows(20, 58, 30),
      planRows: [
        {
          id: "units",
          label: "Vehicle sales (units)",
          plan: 61_000,
          fact: 29_400,
          forecast: 58_800,
          kind: "units",
          completionOverride: 96,
        },
        {
          id: "gmv",
          label: "GMV",
          plan: 235,
          fact: 108,
          forecast: 242,
          kind: "billions",
          completionOverride: 103,
        },
        {
          id: "creditShare",
          label: "Finance penetration",
          plan: 65,
          fact: 67,
          forecast: 66,
          kind: "percent",
          completionOverride: 101,
        },
        {
          id: "subPlan",
          label: "Subsidies (plan)",
          plan: 1.05,
          fact: 0.88,
          forecast: 0.98,
          kind: "billions2",
          completionOverride: 88,
        },
        {
          id: "subIssue",
          label: "Subsidies (disbursed)",
          plan: 0.98,
          fact: 0.84,
          forecast: 0.94,
          kind: "billions2",
          completionOverride: 90,
        },
      ],
      donutCenterTotal: 5620,
      topModels: [
        { rank: 1, name: "JAECOO J7", sales: 1420 },
        { rank: 2, name: "JAECOO J8", sales: 1180 },
        { rank: 3, name: "TENET T7", sales: 920 },
        { rank: 4, name: "OMODA C5", sales: 780 },
        { rank: 5, name: "SOLARIS HS", sales: 640 },
      ],
      regionTabRows: [
        { region: "Moscow & Moscow Oblast", sales: 1680, share: 29.9 },
        { region: "St. Petersburg & Northwest", sales: 980, share: 17.4 },
        { region: "Volga", sales: 820, share: 14.6 },
        { region: "South", sales: 700, share: 12.5 },
        { region: "Urals", sales: 580, share: 10.3 },
      ],
    },
  },

  solaris: {
    choroplethScale: 1.12,
    dealerPointsLabel: "468 active outlets · regional density",
    dealers: scaleDealers(BASE_DEALERS, 1.18).map((r) => ({
      ...r,
      credit: Math.max(44, r.credit - 8),
      o2o: Math.max(12, r.o2o - 4),
    })),
    funnel: [
      { label: "Online offers captured", count: 51200, pct: 100 },
      { label: "Contact established", count: 36800, pct: 71.9 },
      { label: "Appointment booked", count: 21400, pct: 41.8 },
      { label: "Showroom visit completed", count: 15200, pct: 29.7 },
      { label: "Vehicle delivered", count: 10890, pct: 21.3 },
    ],
    funnelConversionPct: "21.3%",
    funnelDays: "17.6 days",
    financialEcosystem: [
      { label: "Retail finance contracts", value: "4 960", unit: "contracts", delta: "+2,8%", tone: "text-blue-300" },
      { label: "Lease volume", value: "3,24", unit: "B ₽", delta: "+7,4%", tone: "text-violet-300" },
      { label: "Factoring book", value: "8,55", unit: "B ₽", delta: "+4,4%", tone: "text-sky-300" },
      { label: "CASCO policies sold", value: "5 020", unit: "policies", delta: "+3,2%", tone: "text-emerald-300" },
      { label: "Ancillary revenue", value: "212", unit: "M ₽", delta: "+2,1%", tone: "text-amber-300" },
      { label: "Subsidy utilization", value: "1,18", unit: "B ₽", delta: "105% of plan", tone: "text-amber-400" },
      { label: "Partner commission", value: "286", unit: "M ₽", delta: "+1,8%", tone: "text-violet-300" },
    ],
    customerLifecycle: [
      { label: "Avg. ownership cycle", value: "3.2 yrs", hint: "Fleet & lease mix" },
      { label: "Upgrade forecast (6 mo.)", value: "3 420", hint: "Fleet contracts" },
      { label: "Time-to-maturity", value: "7.9 mo.", hint: "Below premium benchmark" },
      { label: "Repeat purchase", value: "12,4%", hint: "B2B reselection" },
      {
        label: "NPS (trend)",
        value: "51 → 53",
        hint: "+2 pp · regions",
        spark: [48, 49, 49, 50, 50, 51, 51, 52, 52, 53],
      },
    ],
    marketPreview: {
      shares: [
        { brand: "SOLARIS", share: 5.6 },
        { brand: "OMODA", share: 7.6 },
        { brand: "TENET", share: 5.9 },
        { brand: "JAECOO", share: 4.4 },
      ],
      competitors: [
        { name: "Lada", sales: 12400, source: "Public market data" },
        { name: "Kia", sales: 8960, source: "Public market data" },
        { name: "Hyundai", sales: 8720, source: "Public market data" },
      ],
      regionalPenetrationPct: 81,
      dealerPoints: 468,
    },
    analytics: {
      ...donutRows(34, 48, 26),
      planRows: [
        {
          id: "units",
          label: "Vehicle sales (units)",
          plan: 118_000,
          fact: 58_200,
          forecast: 114_800,
          kind: "units",
          completionOverride: 97,
        },
        {
          id: "gmv",
          label: "GMV",
          plan: 162,
          fact: 74,
          forecast: 158,
          kind: "billions",
          completionOverride: 97,
        },
        {
          id: "creditShare",
          label: "Finance penetration",
          plan: 52,
          fact: 47,
          forecast: 50,
          kind: "percent",
          completionOverride: 94,
        },
        {
          id: "subPlan",
          label: "Subsidies (plan)",
          plan: 1.12,
          fact: 1.18,
          forecast: 1.14,
          kind: "billions2",
          completionOverride: 101,
        },
        {
          id: "subIssue",
          label: "Subsidies (disbursed)",
          plan: 1.02,
          fact: 1.08,
          forecast: 1.04,
          kind: "billions2",
          completionOverride: 102,
        },
      ],
      donutCenterTotal: 10890,
      topModels: [
        { rank: 1, name: "SOLARIS HS", sales: 1580 },
        { rank: 2, name: "SOLARIS KRS", sales: 1120 },
        { rank: 3, name: "OMODA C5", sales: 980 },
        { rank: 4, name: "TENET T7", sales: 860 },
        { rank: 5, name: "JAECOO J7", sales: 720 },
      ],
      regionTabRows: [
        { region: "Volga", sales: 1420, share: 13.0 },
        { region: "South", sales: 1380, share: 12.7 },
        { region: "Moscow & Moscow Oblast", sales: 1320, share: 12.1 },
        { region: "St. Petersburg & Northwest", sales: 1180, share: 10.8 },
        { region: "Urals", sales: 1120, share: 10.3 },
      ],
    },
  },

  jeland: {
    choroplethScale: 0.62,
    dealerPointsLabel: "186 active outlets · niche footprint",
    dealers: scaleDealers(BASE_DEALERS, 0.52),
    funnel: [
      { label: "Online offers captured", count: 14800, pct: 100 },
      { label: "Contact established", count: 11000, pct: 74.3 },
      { label: "Appointment booked", count: 6400, pct: 43.2 },
      { label: "Showroom visit completed", count: 4200, pct: 28.4 },
      { label: "Vehicle delivered", count: 1980, pct: 13.4 },
    ],
    funnelConversionPct: "13.4%",
    funnelDays: "22.6 days",
    financialEcosystem: [
      { label: "Retail finance contracts", value: "980", unit: "contracts", delta: "+11,2%", tone: "text-blue-300" },
      { label: "Lease volume", value: "0,62", unit: "B ₽", delta: "+4,8%", tone: "text-violet-300" },
      { label: "Factoring book", value: "2,15", unit: "B ₽", delta: "−4,1%", tone: "text-sky-300" },
      { label: "CASCO policies sold", value: "1 420", unit: "policies", delta: "+6,4%", tone: "text-emerald-300" },
      { label: "Ancillary revenue", value: "86", unit: "M ₽", delta: "+9.8%", tone: "text-amber-300" },
      { label: "Subsidy utilization", value: "0,42", unit: "B ₽", delta: "88% of plan", tone: "text-emerald-300" },
      { label: "Partner commission", value: "118", unit: "M ₽", delta: "−0,8%", tone: "text-violet-300" },
    ],
    customerLifecycle: [
      { label: "Avg. ownership cycle", value: "2.9 yrs", hint: "Early brand · young parc" },
      { label: "Upgrade forecast (6 mo.)", value: "620", hint: "Narrow early-adopter segment" },
      { label: "Time-to-maturity", value: "6.8 mo.", hint: "Faster demand maturation" },
      { label: "Repeat purchase", value: "9.8%", hint: "Customer base still forming" },
      {
        label: "NPS (trend)",
        value: "46 → 51",
        hint: "+5 pp · loyalty build",
        spark: [42, 43, 44, 45, 46, 47, 48, 49, 50, 51],
      },
    ],
    marketPreview: {
      shares: [
        { brand: "JELAND", share: 1.8 },
        { brand: "OMODA", share: 8.1 },
        { brand: "TENET", share: 6.2 },
        { brand: "JAECOO", share: 5.0 },
      ],
      competitors: [
        { name: "Tank", sales: 3210, source: "Public market data" },
        { name: "Jaecoo", sales: 2980, source: "Public market data" },
        { name: "Omoda", sales: 2840, source: "Public market data" },
      ],
      regionalPenetrationPct: 48,
      dealerPoints: 186,
    },
    analytics: {
      ...donutRows(26, 56, 28),
      planRows: [
        {
          id: "units",
          label: "Vehicle sales (units)",
          plan: 24_000,
          fact: 11_200,
          forecast: 22_800,
          kind: "units",
          completionOverride: 94,
        },
        {
          id: "gmv",
          label: "GMV",
          plan: 58,
          fact: 26,
          forecast: 56,
          kind: "billions",
          completionOverride: 96,
        },
        {
          id: "creditShare",
          label: "Finance penetration",
          plan: 57,
          fact: 58,
          forecast: 57,
          kind: "percent",
          completionOverride: 100,
        },
        {
          id: "subPlan",
          label: "Subsidies (plan)",
          plan: 0.48,
          fact: 0.42,
          forecast: 0.46,
          kind: "billions2",
          completionOverride: 90,
        },
        {
          id: "subIssue",
          label: "Subsidies (disbursed)",
          plan: 0.44,
          fact: 0.38,
          forecast: 0.42,
          kind: "billions2",
          completionOverride: 91,
        },
      ],
      donutCenterTotal: 1980,
      topModels: [
        { rank: 1, name: "JELAND JL7", sales: 620 },
        { rank: 2, name: "JELAND JL5", sales: 480 },
        { rank: 3, name: "OMODA C5", sales: 420 },
        { rank: 4, name: "TENET T7", sales: 380 },
        { rank: 5, name: "JAECOO J7", sales: 340 },
      ],
      regionTabRows: [
        { region: "Moscow & Moscow Oblast", sales: 420, share: 21.2 },
        { region: "St. Petersburg & Northwest", sales: 310, share: 15.7 },
        { region: "Volga", sales: 280, share: 14.1 },
        { region: "South", sales: 260, share: 13.1 },
        { region: "Urals", sales: 220, share: 11.1 },
      ],
    },
  },

  "tenet-plus": {
    choroplethScale: 0.82,
    dealerPointsLabel: "268 salons · premium line",
    dealers: scaleDealers(BASE_DEALERS, 0.84).map((r) => ({
      ...r,
      credit: Math.min(76, r.credit + 5),
      casco: Math.min(76, r.casco + 2),
    })),
    funnel: [
      { label: "Online offers captured", count: 22400, pct: 100 },
      { label: "Contact established", count: 16800, pct: 75.0 },
      { label: "Appointment booked", count: 10400, pct: 46.4 },
      { label: "Showroom visit completed", count: 7200, pct: 32.1 },
      { label: "Vehicle delivered", count: 4450, pct: 19.9 },
    ],
    funnelConversionPct: "19.9%",
    funnelDays: "20.4 days",
    financialEcosystem: [
      { label: "Retail finance contracts", value: "3 680", unit: "contracts", delta: "+8,1%", tone: "text-blue-300" },
      { label: "Lease volume", value: "2,86", unit: "B ₽", delta: "+6,2%", tone: "text-violet-300" },
      { label: "Factoring book", value: "7,10", unit: "B ₽", delta: "+3,5%", tone: "text-sky-300" },
      { label: "CASCO policies sold", value: "4 680", unit: "policies", delta: "+7,2%", tone: "text-emerald-300" },
      { label: "Ancillary revenue", value: "368", unit: "M ₽", delta: "+10,4%", tone: "text-amber-300" },
      { label: "Subsidy utilization", value: "1,36", unit: "B ₽", delta: "112% of plan", tone: "text-amber-400" },
      { label: "Partner commission", value: "468", unit: "M ₽", delta: "+5,9%", tone: "text-violet-300" },
    ],
    customerLifecycle: [
      { label: "Avg. ownership cycle", value: "4.1 yrs", hint: "Premium LTV" },
      { label: "Upgrade forecast (6 mo.)", value: "1 420", hint: "TENET PLUS trims" },
      { label: "Time-to-maturity", value: "9.1 mo.", hint: "Above OEM average" },
      { label: "Repeat purchase", value: "17,2%", hint: "In-line upgrades" },
      {
        label: "NPS (trend)",
        value: "57 → 60",
        hint: "+3 pp · premium service",
        spark: [52, 53, 54, 55, 55, 56, 57, 58, 59, 60],
      },
    ],
    marketPreview: {
      shares: [
        { brand: "TENET PLUS", share: 3.4 },
        { brand: "TENET", share: 6.8 },
        { brand: "JAECOO", share: 5.6 },
        { brand: "OMODA", share: 8.0 },
      ],
      competitors: [
        { name: "Genesis", sales: 2680, source: "Public market data" },
        { name: "Lexus", sales: 4120, source: "Public market data" },
        { name: "BMW", sales: 5240, source: "Public market data" },
      ],
      regionalPenetrationPct: 58,
      dealerPoints: 268,
    },
    analytics: {
      ...donutRows(21, 64, 24),
      planRows: [
        {
          id: "units",
          label: "Vehicle sales (units)",
          plan: 48_000,
          fact: 23_200,
          forecast: 46_400,
          kind: "units",
          completionOverride: 96,
        },
        {
          id: "gmv",
          label: "GMV",
          plan: 174,
          fact: 80,
          forecast: 180,
          kind: "billions",
          completionOverride: 103,
        },
        {
          id: "creditShare",
          label: "Finance penetration",
          plan: 68,
          fact: 69,
          forecast: 69,
          kind: "percent",
          completionOverride: 101,
        },
        {
          id: "subPlan",
          label: "Subsidies (plan)",
          plan: 1.22,
          fact: 1.36,
          forecast: 1.28,
          kind: "billions2",
          completionOverride: 105,
        },
        {
          id: "subIssue",
          label: "Subsidies (disbursed)",
          plan: 1.12,
          fact: 1.24,
          forecast: 1.18,
          kind: "billions2",
          completionOverride: 106,
        },
      ],
      donutCenterTotal: 4450,
      topModels: [
        { rank: 1, name: "TENET T9 PLUS", sales: 1280 },
        { rank: 2, name: "TENET T7 PLUS", sales: 1040 },
        { rank: 3, name: "JAECOO J8", sales: 820 },
        { rank: 4, name: "OMODA C7", sales: 680 },
        { rank: 5, name: "SOLARIS HS", sales: 540 },
      ],
      regionTabRows: [
        { region: "Moscow & Moscow Oblast", sales: 1420, share: 31.9 },
        { region: "St. Petersburg & Northwest", sales: 820, share: 18.4 },
        { region: "Volga", sales: 620, share: 13.9 },
        { region: "South", sales: 540, share: 12.1 },
        { region: "Urals", sales: 480, share: 10.8 },
      ],
    },
  },

  esteo: {
    choroplethScale: 0.72,
    dealerPointsLabel: "124 pilot sites · brand launch",
    dealers: scaleDealers(BASE_DEALERS, 0.38),
    funnel: [
      { label: "Online offers captured", count: 18600, pct: 100 },
      { label: "Contact established", count: 13200, pct: 71.0 },
      { label: "Appointment booked", count: 7800, pct: 41.9 },
      { label: "Showroom visit completed", count: 5200, pct: 28.0 },
      { label: "Vehicle delivered", count: 1820, pct: 9.8 },
    ],
    funnelConversionPct: "9.8%",
    funnelDays: "24.1 days",
    financialEcosystem: [
      { label: "Retail finance contracts", value: "1 420", unit: "contracts", delta: "+14,2%", tone: "text-blue-300" },
      { label: "Lease volume", value: "0,48", unit: "B ₽", delta: "+18,0%", tone: "text-violet-300" },
      { label: "Factoring book", value: "1,86", unit: "B ₽", delta: "+22,4%", tone: "text-sky-300" },
      { label: "CASCO policies sold", value: "980", unit: "policies", delta: "+12,8%", tone: "text-emerald-300" },
      { label: "Ancillary revenue", value: "62", unit: "M ₽", delta: "+16,2%", tone: "text-amber-300" },
      { label: "Subsidy utilization", value: "0,38", unit: "B ₽", delta: "118% of plan", tone: "text-amber-400" },
      { label: "Partner commission", value: "96", unit: "M ₽", delta: "+8,4%", tone: "text-violet-300" },
    ],
    customerLifecycle: [
      { label: "Avg. ownership cycle", value: "2.4 yrs", hint: "Young parc · early-cycle sales" },
      { label: "Upgrade forecast (6 mo.)", value: "280", hint: "Limited history · modelled forecast" },
      { label: "Time-to-maturity", value: "10.6 mo.", hint: "Extended trust cycle" },
      { label: "Repeat purchase", value: "4,2%", hint: "Brand in launch phase" },
      {
        label: "NPS (trend)",
        value: "44 → 48",
        hint: "+4 pp · launch cohort",
        spark: [40, 41, 42, 43, 44, 45, 45, 46, 47, 48],
      },
    ],
    marketPreview: {
      shares: [
        { brand: "ESTEO", share: 1.1 },
        { brand: "OMODA", share: 8.0 },
        { brand: "TENET", share: 6.4 },
        { brand: "JAECOO", share: 5.2 },
      ],
      competitors: [
        { name: "Exeed", sales: 2240, source: "Public market data" },
        { name: "Renault", sales: 4120, source: "Public market data" },
        { name: "Nissan", sales: 3840, source: "Public market data" },
      ],
      regionalPenetrationPct: 36,
      dealerPoints: 124,
    },
    analytics: {
      ...donutRows(19, 54, 31),
      planRows: [
        {
          id: "units",
          label: "Vehicle sales (units)",
          plan: 9100,
          fact: 4200,
          forecast: 8800,
          kind: "units",
          completionOverride: 96,
        },
        {
          id: "gmv",
          label: "GMV",
          plan: 130,
          fact: 58,
          forecast: 126,
          kind: "billions",
          completionOverride: 96,
        },
        {
          id: "creditShare",
          label: "Finance penetration",
          plan: 60,
          fact: 60,
          forecast: 59,
          kind: "percent",
          completionOverride: 98,
        },
        {
          id: "subPlan",
          label: "Subsidies (plan)",
          plan: 1.04,
          fact: 1.09,
          forecast: 1.02,
          kind: "billions2",
          completionOverride: 99,
        },
        {
          id: "subIssue",
          label: "Subsidies (disbursed)",
          plan: 0.96,
          fact: 1.02,
          forecast: 0.94,
          kind: "billions2",
          completionOverride: 100,
        },
      ],
      donutCenterTotal: 1820,
      topModels: [
        { rank: 1, name: "ESTEO ES5", sales: 520 },
        { rank: 2, name: "ESTEO ES3", sales: 420 },
        { rank: 3, name: "OMODA C5", sales: 380 },
        { rank: 4, name: "JAECOO J7", sales: 320 },
        { rank: 5, name: "TENET T7", sales: 280 },
      ],
      regionTabRows: [
        { region: "Moscow & Moscow Oblast", sales: 480, share: 26.4 },
        { region: "St. Petersburg & Northwest", sales: 320, share: 17.6 },
        { region: "Volga", sales: 280, share: 15.4 },
        { region: "South", sales: 240, share: 13.2 },
        { region: "Urals", sales: 200, share: 11.0 },
      ],
    },
  },
};

export function getExecutiveBrandSlice(brand: BrandId): ExecutiveBrandSlice {
  return brandData[brand];
}

export type ExecutiveBrandDataWithKpis = ExecutiveBrandSlice & {
  kpis: ExecutiveKpiDatum[];
};

export function getExecutiveBrandDataWithKpis(
  brand: BrandId
): ExecutiveBrandDataWithKpis {
  return { ...brandData[brand], kpis: getExecutiveKpis(brand) };
}
