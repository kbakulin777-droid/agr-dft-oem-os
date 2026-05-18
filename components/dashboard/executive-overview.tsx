"use client";

import { useMemo, useState } from "react";

import { CustomerLifecycleBlock } from "@/components/dashboard/executive/customer-lifecycle";
import { DealerPerformanceBlock } from "@/components/dashboard/executive/dealer-performance";
import { EnterpriseKpiCard } from "@/components/dashboard/executive/enterprise-kpi-card";
import { FinancialEcosystemBlock } from "@/components/dashboard/executive/financial-ecosystem";
import { MarketPreviewBlock } from "@/components/dashboard/executive/market-preview";
import { O2oFunnelBlock } from "@/components/dashboard/executive/o2o-funnel";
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
    <div className="mx-auto min-w-0 max-w-[1920px] space-y-5 px-4 py-5 pb-14 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300 md:px-6 md:py-6 md:pb-16">
      <div className="flex justify-end border-b border-white/[0.05] pb-3">
        <p className="text-[11px] text-muted-foreground">
          Updated 2 min ago · RU
          {activeBrand !== "ALL" ? ` · ${activeBrand}` : ""}
        </p>
      </div>

      <div
        className="-mx-1 flex snap-x snap-mandatory flex-nowrap items-stretch gap-0 overflow-x-auto overflow-y-hidden rounded-lg border border-white/[0.07] bg-white/[0.02] px-1 pb-1 sm:mx-0 sm:px-0 sm:pb-0"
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
                "shrink-0 snap-start px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors sm:py-2.5",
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

      <div className="grid grid-cols-1 gap-5 md:gap-5 xl:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] xl:gap-7">
        <DealerPerformanceBlock />
        <O2oFunnelBlock />
      </div>

      <FinancialEcosystemBlock />
      <CustomerLifecycleBlock />
      <MarketPreviewBlock />
    </div>
  );
}
