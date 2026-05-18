import type { BrandId } from "@/lib/brands";
import { getExecutiveBrandSlice } from "@/lib/executive-brand-data";

export type PlanFactKind = "units" | "billions" | "percent" | "billions2";

export type PlanFactTableRow = {
  id: string;
  label: string;
  plan: number;
  fact: number;
  forecast: number;
  kind: PlanFactKind;
  /** When set, used for the completion bar instead of forecast/plan. */
  completionOverride?: number;
};

export type TopModelRow = {
  rank: number;
  name: string;
  sales: number;
};

export type ModelTabRow = {
  model: string;
  sales: number;
  share: number;
};

export type RegionTabRow = {
  region: string;
  sales: number;
  share: number;
};

export type SalesStructureSlice = {
  name: string;
  value: number;
  fill: string;
};

export type ExecutiveAnalyticsBoardData = {
  planRows: PlanFactTableRow[];
  /** Donut segments (percent of total mix). */
  donutSlices: SalesStructureSlice[];
  /** Total in center of donut (e.g. deals). */
  donutCenterTotal: number;
  /** Legend lines for physical-person breakdown (percent of physical). */
  physLegend: { label: string; pct: number; fill: string }[];
  legalPct: number;
  topModels: TopModelRow[];
  modelTabRows: ModelTabRow[];
  regionTabRows: RegionTabRow[];
};

const DONUT_COLORS = {
  legal: "#1d4ed8",
  credit: "#0891b2",
  cash: "#0e7490",
  lease: "#047857",
} as const;

/** Completion: forecast trajectory vs plan (0–100). */
export function completionPct(row: PlanFactTableRow): number {
  if (row.completionOverride != null) return row.completionOverride;
  if (row.plan <= 0) return 0;
  return Math.min(100, Math.round((row.forecast / row.plan) * 100));
}

function buildDonutSlices(
  legalPct: number,
  creditOfPhys: number,
  cashOfPhys: number,
  leaseOfPhys: number
): SalesStructureSlice[] {
  const phys = 100 - legalPct;
  const vCredit = (phys * creditOfPhys) / 100;
  const vCash = (phys * cashOfPhys) / 100;
  const vLease = (phys * leaseOfPhys) / 100;
  return [
    { name: "Corporate", value: legalPct, fill: DONUT_COLORS.legal },
    { name: "Retail · credit", value: vCredit, fill: DONUT_COLORS.credit },
    { name: "Retail · cash", value: vCash, fill: DONUT_COLORS.cash },
    { name: "Retail · lease", value: vLease, fill: DONUT_COLORS.lease },
  ];
}

export function getExecutiveAnalyticsBoardData(
  brand: BrandId
): ExecutiveAnalyticsBoardData {
  const preset = getExecutiveBrandSlice(brand).analytics;
  const {
    legalPct,
    creditOfPhys: rawCredit,
    cashOfPhys: rawCash,
    planRows,
    donutCenterTotal,
    topModels: presetTop,
    regionTabRows,
  } = preset;

  let creditOfPhys = rawCredit;
  let cashOfPhys = rawCash;
  if (creditOfPhys + cashOfPhys > 88) {
    const scale = 88 / (creditOfPhys + cashOfPhys);
    creditOfPhys = Math.round(creditOfPhys * scale);
    cashOfPhys = Math.round(cashOfPhys * scale);
  }
  const leaseOfPhys = Math.max(8, 100 - creditOfPhys - cashOfPhys);

  const topModels = [...presetTop]
    .sort((a, b) => b.sales - a.sales)
    .map((row, i) => ({ ...row, rank: i + 1 }));

  const totalModelSales = topModels.reduce((s, x) => s + x.sales, 0) || 1;
  const modelTabRows: ModelTabRow[] = topModels.map((m) => ({
    model: m.name,
    sales: m.sales,
    share: Math.round((m.sales / totalModelSales) * 1000) / 10,
  }));

  return {
    planRows,
    donutSlices: buildDonutSlices(
      legalPct,
      creditOfPhys,
      cashOfPhys,
      leaseOfPhys
    ),
    donutCenterTotal,
    physLegend: [
      { label: "Credit", pct: creditOfPhys, fill: DONUT_COLORS.credit },
      { label: "Cash", pct: cashOfPhys, fill: DONUT_COLORS.cash },
      { label: "Lease", pct: leaseOfPhys, fill: DONUT_COLORS.lease },
    ],
    legalPct,
    topModels,
    modelTabRows,
    regionTabRows,
  };
}

export function formatPlanCell(kind: PlanFactKind, n: number): string {
  switch (kind) {
    case "units":
      return `${Math.round(n).toLocaleString("en-US")}`;
    case "billions":
      return `${n.toLocaleString("en-US", { maximumFractionDigits: 1, minimumFractionDigits: 0 })} B ₽`;
    case "billions2":
      return `${n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 })} B ₽`;
    case "percent":
      return `${Math.round(n)}%`;
    default:
      return String(n);
  }
}
