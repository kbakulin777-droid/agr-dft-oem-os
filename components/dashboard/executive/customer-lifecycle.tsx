"use client";

import { useMemo } from "react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { PanelCard } from "@/components/dashboard/shared/panel-card";
import { Sparkline } from "@/components/dashboard/shared/sparkline";
import { getExecutiveBrandSlice } from "@/lib/executive-brand-data";

export function CustomerLifecycleBlock() {
  const { brand } = useDashboardFilters();
  const metrics = useMemo(
    () => getExecutiveBrandSlice(brand).customerLifecycle,
    [brand]
  );

  return (
    <PanelCard
      title="Customer lifecycle"
      description="Retention, upgrade paths, and loyalty"
    >
      <div
        key={brand}
        className="grid grid-cols-1 gap-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4"
      >
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-border/50 bg-white/[0.02] p-3.5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
          >
            <p className="text-[10px] text-muted-foreground">{m.label}</p>
            <p className="mt-2 font-mono text-lg font-semibold transition-all duration-300">
              {m.value}
            </p>
            <p className="mt-1 text-[10px] text-muted-foreground">{m.hint}</p>
            {"spark" in m && m.spark ? (
              <Sparkline
                data={m.spark}
                color="rgb(52, 211, 153)"
                className="mt-2 h-6 w-full transition-opacity duration-300"
              />
            ) : null}
          </div>
        ))}
      </div>
    </PanelCard>
  );
}
