import type { ExecutiveKpiDatum, KpiDeltaTone } from "@/lib/kpi-brand-datasets";
import {
  kpiByBrand,
  parseCommissionMln,
  parseMoneyRu,
  parsePercentRu,
  parseUnitsRu,
  wobbleSpark,
  type KpiBrandLabel,
  type KpiRowStrings,
} from "@/lib/kpi-by-brand";

const WEEK = "vs prior week" as const;

function brandHash(label: string): number {
  let acc = 0;
  for (let i = 0; i < label.length; i += 1) {
    acc = (acc + label.charCodeAt(i) * (i + 3)) % 2147483647;
  }
  return acc;
}

function deltaToneFor(delta: number, invert?: boolean): KpiDeltaTone {
  if (Math.abs(delta) < 0.05) return "neutral";
  const good = invert ? delta <= 0 : delta >= 0;
  return good ? "positive" : "negative";
}

/** Curated ALL row — matches reference sparklines. */
function kpisAll(): ExecutiveKpiDatum[] {
  return [
    {
      id: "sales",
      title: "Vehicle sales",
      value: 8142,
      valueKind: "units",
      deltaPercent: 12.4,
      compareLabel: WEEK,
      deltaTone: "positive",
      plan: 9200,
      planKind: "units",
      completionPct: 88.4,
      spark: [40, 52, 61, 49, 44, 38, 46, 43, 55, 62, 57, 68],
      footer: "RU · dealer network · consolidated view",
    },
    {
      id: "gmv",
      title: "GMV",
      value: 18.7,
      valueKind: "billions-rub",
      deltaPercent: 9.8,
      compareLabel: WEEK,
      deltaTone: "positive",
      plan: 21.5,
      planKind: "billions-rub",
      completionPct: 87.0,
      spark: [31, 38, 42, 35, 29, 24, 33, 36, 48, 51, 47, 54],
      footer: "OEM revenue + financial products",
    },
    {
      id: "credit",
      title: "Finance penetration",
      value: 61.0,
      valueKind: "percent",
      deltaPercent: 1.8,
      compareLabel: WEEK,
      deltaTone: "positive",
      plan: 64.0,
      planKind: "percent",
      completionPct: 95.3,
      spark: wobbleSpark(56.2, 61.0, 12, 0.55),
      footer: "Approved deals / retail deliveries",
    },
    {
      id: "subsidies",
      title: "Subsidies",
      value: 1.2,
      valueKind: "billions-rub",
      deltaPercent: 6.4,
      compareLabel: WEEK,
      deltaTone: "warning",
      plan: 1.28,
      planKind: "billions-rub",
      completionPct: 93.8,
      spark: wobbleSpark(0.95, 1.2, 12, 1.15),
      footer: "Support programs · limit governance",
    },
    {
      id: "partner",
      title: "Commission income",
      value: 410,
      valueKind: "millions-rub",
      deltaPercent: 4.6,
      compareLabel: WEEK,
      deltaTone: "positive",
      plan: 450,
      planKind: "millions-rub",
      completionPct: 91.1,
      spark: wobbleSpark(352, 410, 12, 2.05),
      footer: "Banks · insurance · service bundles",
    },
    {
      id: "factoring",
      title: "Factoring",
      value: 6.8,
      valueKind: "billions-rub",
      deltaPercent: 2.2,
      compareLabel: WEEK,
      deltaTone: "positive",
      plan: 7.1,
      planKind: "billions-rub",
      completionPct: 95.8,
      spark: wobbleSpark(5.95, 6.8, 12, 0.92),
      footer: "Dealer working capital",
    },
  ];
}

function scaledPlanUnits(v: number, h: number): number {
  const bump = 1.04 + (h % 7) * 0.01;
  return Math.max(v + 40, Math.round(v * bump));
}

function scaledPlanBillions(v: number, h: number): number {
  const bump = 1.03 + (h % 5) * 0.015;
  return Math.round(v * bump * 10) / 10;
}

function scaledPlanMillions(v: number, h: number): number {
  const bump = 1.06 + (h % 6) * 0.012;
  return Math.max(v + 8, Math.round(v * bump));
}

function scaledPlanPercent(v: number, h: number): number {
  const add = 2 + (h % 5);
  return Math.min(78, Math.round((v + add) * 10) / 10);
}

function weekDeltaPercent(h: number, slot: number): number {
  const x = (h + slot * 9973) % 220;
  return Math.round((x / 10 - 8) * 10) / 10;
}

function weekDeltaPoints(h: number, slot: number): number {
  const x = (h + slot * 7919) % 80;
  return Math.round((x / 10 - 3) * 10) / 10;
}

function buildForBrand(label: KpiBrandLabel, row: KpiRowStrings): ExecutiveKpiDatum[] {
  const h = brandHash(label);

  const sales = parseUnitsRu(row.sales);
  const gmv = parseMoneyRu(row.gmv);
  const credit = parsePercentRu(row.credit);
  const subsidies = parseMoneyRu(row.subsidies);
  const commission = parseCommissionMln(row.commission);
  const factoring = parseMoneyRu(row.factoring);

  const salesPlan = scaledPlanUnits(sales, h);
  const gmvPlan =
    gmv.kind === "billions-rub"
      ? scaledPlanBillions(gmv.value, h + 1)
      : scaledPlanMillions(gmv.value, h + 1);
  const subsidiesPlan =
    subsidies.kind === "billions-rub"
      ? Math.round(subsidies.value * (1.05 + (h % 4) * 0.01) * 100) / 100
      : scaledPlanMillions(subsidies.value, h + 2);
  const factoringPlan =
    factoring.kind === "billions-rub"
      ? scaledPlanBillions(factoring.value, h + 3)
      : scaledPlanMillions(factoring.value, h + 3);

  const creditPlan = scaledPlanPercent(credit, h + 4);
  const commissionPlan = scaledPlanMillions(commission, h + 5);

  const completion = (v: number, p: number) => {
    if (!Number.isFinite(p) || p <= 0) return 88;
    return Math.min(109, Math.max(72, Math.round((v / p) * 1000) / 10));
  };

  const dSales = weekDeltaPercent(h, 1);
  const dGmv = weekDeltaPercent(h + 11, 2);
  const dCredit = weekDeltaPoints(h + 23, 3);
  const dSub = weekDeltaPercent(h + 37, 4);
  const dCom = weekDeltaPercent(h + 41, 5);
  const dFact = weekDeltaPercent(h + 53, 6);

  const spark = (from: number, to: number, slot: number, phase: number) =>
    wobbleSpark(from, to, 12, phase + slot * 0.31 + h * 0.0017);

  return [
    {
      id: "sales" as const,
      title: "Vehicle sales",
      value: sales,
      valueKind: "units",
      deltaPercent: dSales,
      compareLabel: WEEK,
      deltaTone: deltaToneFor(dSales),
      plan: salesPlan,
      planKind: "units",
      completionPct: completion(sales, salesPlan),
      spark: spark(sales * 0.78, sales, 1, 1.1),
      footer: `RU · ${label} · operating view`,
    },
    {
      id: "gmv" as const,
      title: "GMV",
      value: gmv.value,
      valueKind: gmv.kind,
      deltaPercent: dGmv,
      compareLabel: WEEK,
      deltaTone: deltaToneFor(dGmv),
      plan: gmvPlan,
      planKind: gmv.kind,
      completionPct: completion(gmv.value, gmvPlan),
      spark: spark(gmv.value * 0.82, gmv.value, 2, 2.0),
      footer: "OEM revenue + financial products",
    },
    {
      id: "credit" as const,
      title: "Finance penetration",
      value: credit,
      valueKind: "percent",
      deltaPercent: dCredit,
      compareLabel: WEEK,
      deltaTone: deltaToneFor(dCredit),
      plan: creditPlan,
      planKind: "percent",
      completionPct: completion(credit, creditPlan),
      spark: spark(credit - 4.5, credit, 3, 0.4),
      footer: "Approved deals / retail deliveries",
    },
    {
      id: "subsidies" as const,
      title: "Subsidies",
      value: subsidies.value,
      valueKind: subsidies.kind,
      deltaPercent: dSub,
      compareLabel: WEEK,
      deltaTone: dSub > 9 ? "warning" : deltaToneFor(dSub),
      plan: subsidiesPlan,
      planKind: subsidies.kind,
      completionPct: completion(subsidies.value, subsidiesPlan),
      spark: spark(subsidies.value * 0.76, subsidies.value, 4, 1.7),
      footer: "Support programs · limit governance",
    },
    {
      id: "partner" as const,
      title: "Commission income",
      value: commission,
      valueKind: "millions-rub",
      deltaPercent: dCom,
      compareLabel: WEEK,
      deltaTone: deltaToneFor(dCom),
      plan: commissionPlan,
      planKind: "millions-rub",
      completionPct: completion(commission, commissionPlan),
      spark: spark(commission * 0.8, commission, 5, 2.4),
      footer: "Banks · insurance · service bundles",
    },
    {
      id: "factoring" as const,
      title: "Factoring",
      value: factoring.value,
      valueKind: factoring.kind,
      deltaPercent: dFact,
      compareLabel: WEEK,
      deltaTone: deltaToneFor(dFact),
      plan: factoringPlan,
      planKind: factoring.kind,
      completionPct: completion(factoring.value, factoringPlan),
      spark: spark(factoring.value * 0.8, factoring.value, 6, 0.9),
      footer: "Dealer working capital",
    },
  ];
}

export const EXECUTIVE_OVERVIEW_BRAND_TABS: KpiBrandLabel[] = [
  "ALL",
  "OMODA",
  "TENET",
  "JAECOO",
  "SOLARIS",
  "JELAND",
  "TENET PLUS",
  "ESTEO",
];

export function getExecutiveOverviewKpis(brand: KpiBrandLabel): ExecutiveKpiDatum[] {
  if (brand === "ALL") return kpisAll();
  const row = kpiByBrand[brand];
  return buildForBrand(brand, row);
}
