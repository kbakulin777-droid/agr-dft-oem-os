"use client";

import { useMemo } from "react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { PanelCard } from "@/components/dashboard/shared/panel-card";
import { getExecutiveBrandSlice } from "@/lib/executive-brand-data";

export function MarketPreviewBlock() {
  const { brand } = useDashboardFilters();
  const { shares, competitors, regionalPenetrationPct, dealerPoints } = useMemo(
    () => getExecutiveBrandSlice(brand).marketPreview,
    [brand]
  );

  return (
    <PanelCard
      title="Market & competitors · preview"
      description="Brand share, observable competitor retail, penetration"
    >
      <div
        key={brand}
        className="grid grid-cols-1 gap-8 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300 lg:grid-cols-2"
      >
        <div>
          <p className="mb-2 text-[11px] font-medium text-muted-foreground">
            Brand share (Russia)
          </p>
          <ul className="space-y-2">
            {shares.map((b) => (
              <li
                key={b.brand}
                className="flex items-center justify-between text-[12px]"
              >
                <span>{b.brand}</span>
                <span className="font-mono text-blue-300 transition-all duration-300">
                  {b.share}%
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-[11px] font-medium text-muted-foreground">
            Competitor retail (observed)
          </p>
          <ul className="space-y-2">
            {competitors.map((c) => (
              <li key={c.name} className="text-[12px]">
                <div className="flex justify-between">
                  <span>{c.name}</span>
                  <span className="font-mono">
                    {c.sales.toLocaleString("en-US")}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground">{c.source}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border/40 bg-white/[0.02] p-3 transition-all duration-300">
          <p className="text-[10px] text-muted-foreground">
            Regional penetration
          </p>
          <p className="mt-1 font-mono text-lg font-semibold transition-all duration-300">
            {regionalPenetrationPct}%
          </p>
          <p className="text-[10px] text-muted-foreground">of target regions</p>
        </div>
        <div className="rounded-lg border border-border/40 bg-white/[0.02] p-3 transition-all duration-300">
          <p className="text-[10px] text-muted-foreground">
            Dealer penetration
          </p>
          <p className="mt-1 font-mono text-lg font-semibold transition-all duration-300">
            {dealerPoints}
          </p>
          <p className="text-[10px] text-muted-foreground">active outlets</p>
        </div>
      </div>
    </PanelCard>
  );
}
