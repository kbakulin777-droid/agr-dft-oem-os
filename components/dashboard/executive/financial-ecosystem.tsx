"use client";

import { useMemo } from "react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { PanelCard } from "@/components/dashboard/shared/panel-card";
import { getExecutiveBrandSlice } from "@/lib/executive-brand-data";

export function FinancialEcosystemBlock() {
  const { brand } = useDashboardFilters();
  const items = useMemo(
    () => getExecutiveBrandSlice(brand).financialEcosystem,
    [brand]
  );

  return (
    <PanelCard
      title="Financial ecosystem"
      description="Credit, leasing, factoring, insurance, and subsidies in one control plane"
    >
      <div
        key={brand}
        className="grid grid-cols-1 gap-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
      >
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-border/50 bg-white/[0.02] p-3.5 transition-all duration-300 hover:border-white/12 hover:bg-white/[0.04]"
          >
            <p className="text-[11px] text-muted-foreground">{item.label}</p>
            <p className="mt-2 font-mono text-xl font-semibold transition-all duration-300">
              {item.value}{" "}
              <span className="text-sm font-normal text-muted-foreground">
                {item.unit}
              </span>
            </p>
            <p className={`mt-1 font-mono text-[11px] transition-opacity duration-300 ${item.tone}`}>
              {item.delta}
            </p>
          </div>
        ))}
      </div>
    </PanelCard>
  );
}
