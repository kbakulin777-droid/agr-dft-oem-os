"use client";

import {
  Bell,
  ChevronDown,
  Download,
  Menu,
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
import { cn } from "@/lib/utils";

export function DashboardTopNav() {
  const {
    region,
    setRegion,
    dateRange,
    setDateRange,
    setActiveModule,
    setMobileSidebarOpen,
  } = useDashboardFilters();

  return (
    <header className="shrink-0 border-b border-border/50 bg-background">
      <div className="flex flex-col gap-4 px-4 py-3 md:px-6 md:py-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <div className="flex min-w-0 items-start gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mt-0.5 h-10 w-10 shrink-0 border-border/55 bg-white/[0.02] lg:hidden"
            aria-label="Open navigation menu"
            onClick={() => setMobileSidebarOpen(true)}
          >
            <Menu className="size-5" strokeWidth={1.75} />
          </Button>
          <div className="min-w-0 flex-1">
            <h1 className="text-[15px] font-semibold tracking-tight text-foreground md:text-[17px]">
              AGR · DFT White Label
            </h1>
            <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-muted-foreground md:text-[12px]">
              OEM strategic cockpit: executive overview, dealer inventory, marketing,
              and O2O
            </p>
          </div>
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-2 md:gap-2.5">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as DateRangeId)}
            aria-label="Period"
            className={cn(
              "h-10 min-w-0 flex-1 rounded-md border border-border/50 bg-white/[0.02] px-2.5 text-[12px] text-foreground outline-none transition-colors sm:min-w-[108px] sm:flex-none",
              "hover:border-white/12 focus:border-blue-500/35 focus:ring-1 focus:ring-blue-500/15"
            )}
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
            className={cn(
              "h-10 min-w-0 flex-1 rounded-md border border-border/50 bg-white/[0.02] px-2.5 text-[12px] text-foreground outline-none transition-colors sm:max-w-[160px] sm:flex-none",
              "hover:border-white/12 focus:border-blue-500/35 focus:ring-1 focus:ring-blue-500/15"
            )}
          >
            {REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>

          <Separator
            orientation="vertical"
            className="mx-0.5 hidden h-8 bg-border/50 sm:block"
          />

          <Button
            variant="outline"
            size="sm"
            className="h-10 shrink-0 border-border/50 bg-transparent px-3 text-[12px] text-muted-foreground hover:border-white/12 hover:bg-white/[0.03] hover:text-foreground md:px-3"
          >
            <Download className="size-3.5 sm:mr-1.5" />
            <span className="hidden sm:inline">Export</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-10 shrink-0 border-border/50 bg-transparent px-3 text-[12px] text-muted-foreground hover:border-amber-500/25 hover:bg-amber-500/[0.04] hover:text-foreground md:px-3"
            onClick={() => setActiveModule("ai")}
          >
            <Sparkles className="size-3.5 shrink-0 text-amber-400/80 sm:mr-1.5" />
            <span>AI</span>
            <span className="hidden md:inline"> recommendations</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative h-10 w-10 shrink-0 text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="size-4" />
            <span className="absolute right-2 top-2 size-1.5 rounded-full bg-amber-500/90" />
          </Button>

          <button
            type="button"
            className="ml-auto flex h-10 shrink-0 items-center gap-2 rounded-md border border-border/50 bg-white/[0.02] py-1 pl-1 pr-2.5 transition-colors hover:border-white/12 hover:bg-white/[0.04] sm:ml-0"
          >
            <span className="flex size-8 items-center justify-center rounded bg-white/[0.06] text-[10px] font-semibold text-foreground">
              AK
            </span>
            <span className="hidden text-left sm:block">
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
