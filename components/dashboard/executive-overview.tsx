"use client";

import { useMemo, useState } from "react";

import { CustomerLifecycleBlock } from "@/components/dashboard/executive/customer-lifecycle";
import { DealerPerformanceBlock } from "@/components/dashboard/executive/dealer-performance";
import { EnterpriseKpiCard } from "@/components/dashboard/executive/enterprise-kpi-card";
import { FinancialEcosystemBlock } from "@/components/dashboard/executive/financial-ecosystem";
import { MarketPreviewBlock } from "@/components/dashboard/executive/market-preview";
import { O2oFunnelBlock } from "@/components/dashboard/executive/o2o-funnel";
import { RussiaMapPreviewBlock } from "@/components/dashboard/executive/russia-map-preview";
import { ExecutiveAnalyticsBoard } from "@/components/dashboard/executive/executive-analytics-board";
import {
  EXECUTIVE_OVERVIEW_BRAND_TABS,
  getExecutiveOverviewKpis,
} from "@/lib/executive-overview-kpi-dataset";
import type { KpiBrandLabel } from "@/lib/kpi-by-brand";
import { cn } from "@/lib/utils";

export function ExecutiveOverview() {
  const [activeBrand, setActiveBrand] = useState<KpiBrandLabel>("ALL");
  const kpis = useMemo(
    () => getExecutiveOverviewKpis(activeBrand),
    [activeBrand]
  );
  const brandKey = `${activeBrand}-overview-kpi`;

  return (
    <div className="mx-auto min-w-0 max-w-[1920px] space-y-6 px-6 py-6 pb-16 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300">
      <div className="flex justify-end border-b border-white/[0.05] pb-3">
        <p className="text-[11px] text-muted-foreground">
          Updated 2 min ago · RU
          {activeBrand !== "ALL" ? ` · ${activeBrand}` : ""}
        </p>
      </div>

      <div
        className="flex flex-wrap items-stretch gap-0 overflow-x-auto rounded-lg border border-white/[0.07] bg-white/[0.02]"
        role="tablist"
        aria-label="Brand selection"
      >
        {EXECUTIVE_OVERVIEW_BRAND_TABS.map((brand) => {
          const isActive = activeBrand === brand;
          return (
            <button
              key={brand}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveBrand(brand)}
              className={cn(
                "shrink-0 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors",
                "border-r border-white/[0.06] last:border-r-0",
                isActive
                  ? "bg-white/[0.08] text-foreground"
                  : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground/90"
              )}
            >
              {brand}
            </button>
          );
        })}
      </div>

      <section className="space-y-3" aria-labelledby="exec-kpi-heading">
        <div className="border-b border-white/[0.07] pb-3">
          <h2
            id="exec-kpi-heading"
            className="text-[13px] font-semibold tracking-[-0.01em] text-foreground/95"
          >
            Key metrics for the period
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {kpis.map((datum) => (
            <EnterpriseKpiCard
              key={`${brandKey}-${datum.id}`}
              datum={datum}
              brandKey={brandKey}
            />
          ))}
        </div>
      </section>

      <ExecutiveAnalyticsBoard />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DealerPerformanceBlock />
        <O2oFunnelBlock />
      </div>

      <RussiaMapPreviewBlock />

      <FinancialEcosystemBlock />
      <CustomerLifecycleBlock />
      <MarketPreviewBlock />
    </div>
  );
}
