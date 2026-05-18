"use client";

import { useMemo } from "react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { PanelCard } from "@/components/dashboard/shared/panel-card";
import { getExecutiveBrandSlice } from "@/lib/executive-brand-data";
import { cn } from "@/lib/utils";

export function O2oFunnelBlock() {
  const { brand } = useDashboardFilters();
  const { funnel, funnelConversionPct, funnelDays } = useMemo(
    () => getExecutiveBrandSlice(brand),
    [brand]
  );

  return (
    <PanelCard
      title="Online → offline funnel"
      description="Conversion and stage velocity"
    >
      <div
        key={brand}
        className="space-y-2 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300"
      >
        {funnel.map((s, i) => (
          <div key={s.label} className="group">
            <div className="mb-1 flex items-center justify-between text-[12px]">
              <span className="text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                {s.label}
              </span>
              <span className="font-mono text-foreground transition-opacity duration-300">
                {s.count.toLocaleString("en-US")}{" "}
                <span className="text-muted-foreground">({s.pct}%)</span>
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className={cn(
                  "h-full rounded-full transition-[width] duration-500 ease-out",
                  i === funnel.length - 1
                    ? "bg-emerald-500/80"
                    : "bg-blue-500/60 group-hover:bg-blue-400/80"
                )}
                style={{ width: `${s.pct}%` }}
                title={`${s.pct}% of top-of-funnel volume`}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-border/40 bg-white/[0.02] p-3">
        <div>
          <p className="text-[10px] text-muted-foreground">End-to-end conversion</p>
          <p className="font-mono text-lg font-semibold text-emerald-400 transition-all duration-300">
            {funnelConversionPct}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground">Avg. time to delivery</p>
          <p className="font-mono text-lg font-semibold transition-all duration-300">{funnelDays}</p>
        </div>
      </div>
    </PanelCard>
  );
}
