"use client";

import { useMemo } from "react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { PanelCard } from "@/components/dashboard/shared/panel-card";
import { getExecutiveBrandSlice } from "@/lib/executive-brand-data";

function hashBrand(brand: string): number {
  let h = 0;
  for (let i = 0; i < brand.length; i += 1) {
    h = (Math.imul(31, h) + brand.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function DealerPerformanceBlock() {
  const { brand } = useDashboardFilters();
  const slice = useMemo(() => getExecutiveBrandSlice(brand), [brand]);
  const { dealers, dealerPointsLabel } = slice;

  const heatCells = useMemo(
    () =>
      Array.from({ length: 54 }, (_, i) => ({
        id: i,
        intensity: ((i * 13 + 7 + hashBrand(brand)) % 85) + 15,
      })),
    [brand]
  );

  return (
    <PanelCard
      title="Dealer network · preview"
      description="Top holdings and Russia-wide retail intensity heatmap"
    >
      <div
        key={brand}
        className="grid grid-cols-12 gap-5 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300"
      >
        <div className="col-span-12 overflow-x-auto lg:col-span-8">
          <table className="w-full min-w-[480px] text-[11px]">
            <thead>
              <tr className="border-b border-border/40 text-left text-muted-foreground">
                <th className="pb-2 font-medium">Holding</th>
                <th className="pb-2 text-right font-medium">Retail</th>
                <th className="pb-2 text-right font-medium">Finance</th>
                <th className="pb-2 text-right font-medium">O2O</th>
                <th className="pb-2 text-right font-medium">Hull</th>
                <th className="pb-2 text-right font-medium">NPS</th>
              </tr>
            </thead>
            <tbody>
              {dealers.map((d) => (
                <tr
                  key={d.name}
                  className="border-b border-border/20 transition-colors hover:bg-white/[0.03]"
                >
                  <td className="py-2 pr-2 font-medium">{d.name}</td>
                  <td className="py-2 text-right font-mono">{d.sales}</td>
                  <td className="py-2 text-right font-mono text-emerald-300">{d.credit}%</td>
                  <td className="py-2 text-right font-mono text-blue-300">{d.o2o}%</td>
                  <td className="py-2 text-right font-mono text-violet-300">{d.casco}%</td>
                  <td className="py-2 text-right font-mono">{d.nps}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <p className="mb-2 text-[11px] font-medium text-muted-foreground">
            Dealer coverage · retail intensity
          </p>
          <div className="grid grid-cols-9 gap-1.5 rounded-lg border border-border/40 bg-black/20 p-2.5">
            {heatCells.map((c) => (
              <div
                key={c.id}
                className="aspect-[1.4] rounded-[2px] bg-blue-400 transition-all duration-500 ease-out hover:scale-110"
                style={{ opacity: c.intensity / 100 }}
                title={`Region cell ${c.id + 1}`}
              />
            ))}
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground">{dealerPointsLabel}</p>
        </div>
      </div>
    </PanelCard>
  );
}
