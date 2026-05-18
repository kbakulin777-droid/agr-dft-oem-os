import type { ExecutiveKpiDatum, KpiMetricId } from "@/lib/kpi-brand-datasets";

const LOCALE = "en-US";

export function formatPrimaryValue(d: ExecutiveKpiDatum, n: number): string {
  switch (d.valueKind) {
    case "units":
      return Math.round(n).toLocaleString(LOCALE);
    case "billions-rub":
      return `${n.toLocaleString(LOCALE, { maximumFractionDigits: 1, minimumFractionDigits: 1 })} B ₽`;
    case "millions-rub":
      return `${Math.round(n).toLocaleString(LOCALE)} M ₽`;
    case "percent":
      return `${n.toLocaleString(LOCALE, { maximumFractionDigits: 1, minimumFractionDigits: 1 })}%`;
    default:
      return String(n);
  }
}

export function formatPlanValue(d: ExecutiveKpiDatum): string {
  const n = d.plan;
  switch (d.planKind) {
    case "units":
      return `${Math.round(n).toLocaleString(LOCALE)} units`;
    case "billions-rub":
      return `${n.toLocaleString(LOCALE, { maximumFractionDigits: 1, minimumFractionDigits: 1 })} B ₽`;
    case "millions-rub":
      return `${Math.round(n).toLocaleString(LOCALE)} M ₽`;
    case "percent":
      return `${n.toLocaleString(LOCALE, { maximumFractionDigits: 1, minimumFractionDigits: 1 })}%`;
    default:
      return String(n);
  }
}

export function formatSparkTick(
  id: KpiMetricId,
  v: number,
  valueKind?: ExecutiveKpiDatum["valueKind"]
): string {
  switch (id) {
    case "sales":
      return `${Math.round(v).toLocaleString(LOCALE)} units`;
    case "subsidies":
      if (valueKind === "millions-rub") {
        return `${Math.round(v).toLocaleString(LOCALE)} M ₽`;
      }
      return `${v.toLocaleString(LOCALE, { maximumFractionDigits: 2, minimumFractionDigits: 2 })} B ₽`;
    case "gmv":
    case "factoring":
      if (valueKind === "millions-rub") {
        return `${Math.round(v).toLocaleString(LOCALE)} M ₽`;
      }
      return `${v.toLocaleString(LOCALE, { maximumFractionDigits: 2, minimumFractionDigits: 2 })} B ₽`;
    case "partner":
      return `${Math.round(v).toLocaleString(LOCALE)} M ₽`;
    case "credit":
      return `${v.toLocaleString(LOCALE, { maximumFractionDigits: 1, minimumFractionDigits: 1 })}%`;
    default:
      return String(v);
  }
}

export function formatDeltaLine(d: ExecutiveKpiDatum): string {
  const abs = Math.abs(d.deltaPercent);
  const num = abs.toLocaleString(LOCALE, { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  const sign = d.deltaPercent > 0 ? "+" : d.deltaPercent < 0 ? "−" : "";
  if (d.id === "credit") {
    return `${sign}${num} pp ${d.compareLabel}`;
  }
  return `${sign}${num}% ${d.compareLabel}`;
}
