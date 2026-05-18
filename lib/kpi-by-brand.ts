import type { ExecutiveKpiDatum, KpiMetricId } from "@/lib/kpi-brand-datasets";

/** One KPI row from backend/mock — values as shown in UI (strings). */
export type KpiRowStrings = {
  sales: string;
  gmv: string;
  credit: string;
  subsidies: string;
  commission: string;
  factoring: string;
};

/**
 * Display KPIs keyed by brand (selector: ALL, OMODA, …).
 * Cards consume this object plus parsers below.
 */
export const kpiByBrand = {
  ALL: {
    sales: "8,142",
    gmv: "18.7 B ₽",
    credit: "61.0%",
    subsidies: "1.2 B ₽",
    commission: "410 M ₽",
    factoring: "6.8 B ₽",
  },
  OMODA: {
    sales: "2,840",
    gmv: "6.4 B ₽",
    credit: "58.2%",
    subsidies: "420 M ₽",
    commission: "138 M ₽",
    factoring: "1.9 B ₽",
  },
  TENET: {
    sales: "2,210",
    gmv: "5.8 B ₽",
    credit: "67.4%",
    subsidies: "510 M ₽",
    commission: "121 M ₽",
    factoring: "2.4 B ₽",
  },
  JAECOO: {
    sales: "1,360",
    gmv: "3.9 B ₽",
    credit: "63.1%",
    subsidies: "270 M ₽",
    commission: "74 M ₽",
    factoring: "1.1 B ₽",
  },
  SOLARIS: {
    sales: "920",
    gmv: "1.7 B ₽",
    credit: "52.6%",
    subsidies: "120 M ₽",
    commission: "41 M ₽",
    factoring: "840 M ₽",
  },
  JELAND: {
    sales: "520",
    gmv: "1.1 B ₽",
    credit: "49.8%",
    subsidies: "82 M ₽",
    commission: "21 M ₽",
    factoring: "390 M ₽",
  },
  "TENET PLUS": {
    sales: "210",
    gmv: "690 M ₽",
    credit: "71.5%",
    subsidies: "96 M ₽",
    commission: "12 M ₽",
    factoring: "140 M ₽",
  },
  ESTEO: {
    sales: "82",
    gmv: "210 M ₽",
    credit: "44.3%",
    subsidies: "18 M ₽",
    commission: "3 M ₽",
    factoring: "35 M ₽",
  },
} as const satisfies Record<string, KpiRowStrings>;

export type KpiBrandLabel = keyof typeof kpiByBrand;

/** "8,142" | "2,840" — strip grouping separators. */
export function parseUnitsRu(s: string): number {
  const compact = s.replace(/\s/g, "").replace(/\u00a0/g, "").replace(/,/g, "");
  const n = Number.parseInt(compact, 10);
  return Number.isFinite(n) ? n : 0;
}

export function parsePercentRu(s: string): number {
  const m = s.replace("%", "").replace(",", ".").match(/-?[\d.]+/);
  return m ? Number.parseFloat(m[0]) : 0;
}

/** Parses amounts like "18.7 B ₽", "420 M ₽", or legacy "18,7 млрд ₽". */
export function parseMoneyRu(s: string): {
  value: number;
  kind: "billions-rub" | "millions-rub";
} {
  const t = s.toLowerCase();
  const isBn =
    /\bb\b/i.test(s) ||
    t.includes("млрд") ||
    t.includes("bn") ||
    t.includes("billion");
  const num = Number.parseFloat(s.replace(/[^\d.]/g, "").replace(",", "."));
  const safe = Number.isFinite(num) ? num : 0;
  return { value: safe, kind: isBn ? "billions-rub" : "millions-rub" };
}

export function parseCommissionMln(s: string): number {
  const num = Number.parseFloat(s.replace(/[^\d.]/g, "").replace(",", "."));
  return Number.isFinite(num) ? num : 0;
}

export function wobbleSpark(from: number, to: number, points = 16, phase = 0): number[] {
  return Array.from({ length: points }, (_, i) => {
    const t = points === 1 ? 0 : i / (points - 1);
    const base = from + (to - from) * t;
    const w =
      (Math.sin(i * 0.85 + phase) * 0.35 + Math.cos(i * 0.55 + phase * 0.3) * 0.25) *
      (Math.abs(to - from) * 0.04 + Math.abs(to) * 0.012);
    return Math.round((base + w) * 100) / 100;
  });
}

function completionFrom(label: string, slot: number): number {
  let acc = 0;
  for (let i = 0; i < label.length; i += 1) acc += label.charCodeAt(i);
  return 86 + ((acc + slot * 7) % 12);
}

function makeDatum(
  id: KpiMetricId,
  title: string,
  value: number,
  valueKind: ExecutiveKpiDatum["valueKind"],
  plan: number,
  planKind: ExecutiveKpiDatum["planKind"],
  spark: number[],
  label: string,
  slot: number,
  footer: string
): ExecutiveKpiDatum {
  const completionPct = completionFrom(label, slot);
  return {
    id,
    title,
    value,
    valueKind,
    deltaPercent: 0,
    compareLabel: "vs prior period",
    deltaTone: "neutral",
    plan,
    planKind,
    completionPct,
    spark,
    footer,
  };
}

export function buildExecutiveKpisFromKpiRow(
  currentKpis: (typeof kpiByBrand)[KpiBrandLabel],
  brandLabel: string
): ExecutiveKpiDatum[] {
  const row = currentKpis;

  const gmv = parseMoneyRu(row.gmv);
  const subsidies = parseMoneyRu(row.subsidies);
  const factoring = parseMoneyRu(row.factoring);
  const credit = parsePercentRu(row.credit);
  const commission = parseCommissionMln(row.commission);

  const sales = parseUnitsRu(row.sales);

  return [
    makeDatum(
      "sales",
      "Vehicle sales",
      sales,
      "units",
      Math.round(sales * 1.08),
      "units",
      wobbleSpark(sales * 0.78, sales, 16, 1.1),
      brandLabel,
      1,
      "RU · dealer network · selected brand"
    ),
    makeDatum(
      "gmv",
      "GMV",
      gmv.value,
      gmv.kind,
      gmv.kind === "billions-rub"
        ? Math.round(gmv.value * 1.05 * 10) / 10
        : Math.round(gmv.value * 1.06),
      gmv.kind,
      wobbleSpark(gmv.value * 0.82, gmv.value, 16, 2.0),
      brandLabel,
      2,
      "OEM revenue + financial products"
    ),
    makeDatum(
      "credit",
      "Finance penetration",
      credit,
      "percent",
      Math.min(78, Math.round(credit + 3)),
      "percent",
      wobbleSpark(credit - 4, credit, 16, 0.4),
      brandLabel,
      3,
      "Approved deals / retail deliveries"
    ),
    makeDatum(
      "subsidies",
      "Subsidy utilization",
      subsidies.value,
      subsidies.kind,
      subsidies.kind === "billions-rub"
        ? Math.round(subsidies.value * 1.04 * 100) / 100
        : Math.round(subsidies.value * 1.08),
      subsidies.kind,
      wobbleSpark(subsidies.value * 0.75, subsidies.value, 16, 1.7),
      brandLabel,
      4,
      "Support programs · limit governance"
    ),
    makeDatum(
      "partner",
      "Partner commission income",
      commission,
      "millions-rub",
      Math.round(commission * 1.1),
      "millions-rub",
      wobbleSpark(commission * 0.82, commission, 16, 2.4),
      brandLabel,
      5,
      "Banks · insurance · service bundles"
    ),
    makeDatum(
      "factoring",
      "Factoring book",
      factoring.value,
      factoring.kind,
      factoring.kind === "billions-rub"
        ? Math.round(factoring.value * 1.05 * 10) / 10
        : Math.round(factoring.value * 1.12),
      factoring.kind,
      wobbleSpark(factoring.value * 0.8, factoring.value, 16, 0.9),
      brandLabel,
      6,
      "Dealer working capital"
    ),
  ];
}
