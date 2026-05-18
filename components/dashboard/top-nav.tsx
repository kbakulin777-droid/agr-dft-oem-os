"use client";

import {
  Bell,
  ChevronDown,
  Download,
  Sparkles,
} from "lucide-react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  DATE_RANGES,
  REGIONS,
  type DateRangeId,
  type RegionId,
} from "@/lib/brands";

export function DashboardTopNav() {
  const { region, setRegion, dateRange, setDateRange, setActiveModule } =
    useDashboardFilters();

  return (
    <header className="shrink-0 border-b border-border/50 bg-background">
      <div className="flex items-end justify-between gap-8 px-6 py-4">
        <div className="min-w-0">
          <h1 className="text-[17px] font-semibold tracking-tight text-foreground">
            AGR · DFT White Label
          </h1>
          <p className="mt-1 max-w-2xl text-[12px] leading-relaxed text-muted-foreground">
            OEM strategic cockpit: executive overview, dealer inventory, marketing, and O2O
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as DateRangeId)}
            aria-label="Period"
            className="h-8 min-w-[108px] rounded-md border border-border/50 bg-white/[0.02] px-2.5 text-[12px] text-foreground outline-none transition-colors hover:border-white/12 focus:border-blue-500/35 focus:ring-1 focus:ring-blue-500/15"
          >
            {DATE_RANGES.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>

          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as RegionId)}
            aria-label="Region"
            className="h-8 max-w-[148px] rounded-md border border-border/50 bg-white/[0.02] px-2.5 text-[12px] text-foreground outline-none transition-colors hover:border-white/12 focus:border-blue-500/35 focus:ring-1 focus:ring-blue-500/15"
          >
            {REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>

          <Separator orientation="vertical" className="mx-0.5 h-6 bg-border/50" />

          <Button
            variant="outline"
            size="sm"
            className="h-8 border-border/50 bg-transparent text-[12px] text-muted-foreground hover:border-white/12 hover:bg-white/[0.03] hover:text-foreground"
          >
            <Download className="size-3.5" />
            Export
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 border-border/50 bg-transparent text-[12px] text-muted-foreground hover:border-amber-500/25 hover:bg-amber-500/[0.04] hover:text-foreground"
            onClick={() => setActiveModule("ai")}
          >
            <Sparkles className="size-3.5 text-amber-400/80" />
            AI recommendations
          </Button>

          <Button
            variant="ghost"
            size="icon-sm"
            className="relative text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="size-4" />
            <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-amber-500/90" />
          </Button>

          <button
            type="button"
            className="ml-1 flex h-8 items-center gap-2 rounded-md border border-border/50 bg-white/[0.02] py-1 pl-1 pr-2.5 transition-colors hover:border-white/12 hover:bg-white/[0.04]"
          >
            <span className="flex size-6 items-center justify-center rounded bg-white/[0.06] text-[10px] font-semibold text-foreground">
              AK
            </span>
            <span className="hidden text-left lg:block">
              <span className="block text-[11px] font-medium leading-none text-foreground">
                A. Kovaleva
              </span>
              <span className="mt-0.5 block text-[10px] text-muted-foreground">
                Director
              </span>
            </span>
            <ChevronDown className="size-3 text-muted-foreground" />
          </button>
        </div>
      </div>
    </header>
  );
}
