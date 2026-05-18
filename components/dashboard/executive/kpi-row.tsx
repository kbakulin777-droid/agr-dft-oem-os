"use client";

import { useMemo } from "react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { BRANDS, DATE_RANGES, type BrandId } from "@/lib/brands";
import {
  buildExecutiveKpisFromKpiRow,
  kpiByBrand,
  type KpiBrandLabel,
} from "@/lib/kpi-by-brand";

import { EnterpriseKpiCard } from "./enterprise-kpi-card";

function sliceClock(brand: BrandId) {
  const slots = [
    "14:28",
    "14:31",
    "13:56",
    "15:02",
    "14:18",
    "14:44",
    "14:09",
    "14:37",
  ];
  let acc = 0;
  for (let i = 0; i < brand.length; i += 1) {
    acc += brand.charCodeAt(i);
  }
  return slots[acc % slots.length];
}

function replicationLagMinutes(brand: BrandId) {
  let acc = 0;
  for (let i = 0; i < brand.length; i += 1) {
    acc += brand.charCodeAt(i);
  }
  return 2 + (acc % 3);
}

export type ExecutiveKpiRowProps = {
  /** Passed from parent — same brand id as BrandSelector. */
  selectedBrand: BrandId;
};

/**
 * Memoization is tied to `selectedBrand`, `dateRange`, and the KPI row so filters
 * cannot leave stale datum in edge cases.
 */
export function ExecutiveKpiRow({ selectedBrand }: ExecutiveKpiRowProps) {
  const { dateRange } = useDashboardFilters();

  const brandLabel =
    BRANDS.find((b) => b.id === selectedBrand)?.label ?? "ALL";

  const currentKpis =
    kpiByBrand[brandLabel as KpiBrandLabel] ?? kpiByBrand.ALL;

  const kpis = useMemo(
    () => buildExecutiveKpisFromKpiRow(currentKpis, brandLabel),
    [brandLabel, currentKpis, dateRange, selectedBrand]
  );
  const periodLabel =
    DATE_RANGES.find((r) => r.id === dateRange)?.label ?? "Period";

  const brandKey = `${selectedBrand}:${dateRange}`;

  const clock = useMemo(() => sliceClock(selectedBrand), [selectedBrand]);
  const lag = useMemo(() => replicationLagMinutes(selectedBrand), [selectedBrand]);

  return (
    <section
      className="space-y-3"
      aria-labelledby="exec-kpi-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.07] pb-3">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h2
              id="exec-kpi-heading"
              className="text-[13px] font-semibold tracking-[-0.01em] text-foreground/95"
            >
              Key metrics for the period
            </h2>
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground/70">
              {periodLabel}
            </span>
          </div>
          <p className="font-mono text-[10px] text-amber-400/90 tabular-nums">
            Active brand: {selectedBrand}
          </p>
          <p className="max-w-[52rem] text-[11px] leading-snug text-muted-foreground/88">
            {selectedBrand === "all"
              ? "Consolidated OEM portfolio view. Switch brand to drill into flows and plan performance."
              : `${brandLabel} view: operating metrics, plan vs actual, and momentum for the selected period.`}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-data text-[10px] tabular-nums text-foreground/80">
            Data as of: {clock} MSK
          </p>
          <p className="mt-0.5 text-[10px] text-muted-foreground/85">
            Pipeline replication · ~{lag} min
          </p>
          <p className="mt-0.5 text-[9px] text-muted-foreground/65">
            vs prior month unless noted otherwise
          </p>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-4">
        {kpis.map((datum) => (
          <EnterpriseKpiCard
            key={`${brandKey}-${datum.id}`}
            datum={datum}
            brandKey={brandKey}
          />
        ))}
      </div>
    </section>
  );
}
