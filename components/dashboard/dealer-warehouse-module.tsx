"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  Minus,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { RussiaSalesChoropleth } from "@/components/dashboard/executive/russia-sales-choropleth";
import { MarketingSparkMini } from "@/components/dashboard/marketing/marketing-spark-mini";
import { PanelCard } from "@/components/dashboard/shared/panel-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AGING_BY_BRAND,
  AGING_BY_DEALER,
  AGING_BY_REGION,
  AI_INVENTORY_INSIGHTS,
  DEALER_PERFORMANCE_ROWS,
  DEALER_WAREHOUSE_KPIS,
  FILTER_BRANDS,
  FILTER_DEALER_CENTERS,
  FILTER_HOLDINGS,
  MODEL_VELOCITY_ROWS,
  VEHICLE_CARD_DATA,
  type ModelVelocityRow,
  type VelocityTab,
} from "@/lib/dealer-warehouse-module-data";
import { cn } from "@/lib/utils";

const VELOCITY_TABS: { id: VelocityTab; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "fast", label: "Fast movers" },
  { id: "problem", label: "Problem stock" },
  { id: "aging60", label: "Aging 60+" },
  { id: "deficit", label: "Shortage" },
];

const AGING_DIMS = [
  { id: "brand" as const, label: "By brand" },
  { id: "dealer" as const, label: "By dealer" },
  { id: "region" as const, label: "By region" },
];

type DealerSortKey =
  | "dealer"
  | "region"
  | "stock"
  | "avgSaleDays"
  | "salesVelocityPct"
  | "agingPct"
  | "conversionPct"
  | "inventoryHealth";

function trendIcon(t: ModelVelocityRow["demandTrend"]) {
  if (t === "up") return <TrendingUp className="size-3.5 text-emerald-400/90" />;
  if (t === "down")
    return <TrendingDown className="size-3.5 text-rose-400/90" />;
  return <Minus className="size-3.5 text-muted-foreground/70" />;
}

function healthStyles(score: number, tier: "top" | "mid" | "risk") {
  if (tier === "top" || score >= 85)
    return {
      dot: "bg-emerald-400/90 shadow-[0_0_10px_rgba(52,211,153,0.45)]",
      text: "text-emerald-300/95",
      bar: "from-emerald-500/50 to-emerald-400/20",
    };
  if (tier === "risk" || score < 68)
    return {
      dot: "bg-rose-400/90 shadow-[0_0_10px_rgba(251,113,133,0.4)]",
      text: "text-rose-300/95",
      bar: "from-rose-500/45 to-rose-400/15",
    };
  return {
    dot: "bg-amber-400/85 shadow-[0_0_10px_rgba(251,191,36,0.35)]",
    text: "text-amber-200/95",
    bar: "from-amber-500/40 to-amber-400/15",
  };
}

function velocityHeat(velocityPct: number, aging: number) {
  const vScore = Math.min(1, Math.max(0, (velocityPct + 15) / 35));
  const aScore = 1 - Math.min(1, aging / 35);
  const blend = vScore * 0.62 + aScore * 0.38;
  if (blend >= 0.62)
    return "bg-gradient-to-r from-emerald-500/35 via-emerald-400/15 to-transparent";
  if (blend >= 0.42)
    return "bg-gradient-to-r from-amber-500/35 via-amber-400/12 to-transparent";
  return "bg-gradient-to-r from-rose-500/35 via-rose-400/12 to-transparent";
}

function ToggleChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-md border px-3 py-2 text-[11px] font-medium transition-colors md:px-2 md:py-1",
        active
          ? "border-cyan-400/35 bg-cyan-500/10 text-cyan-100"
          : "border-border/45 bg-black/15 text-muted-foreground hover:border-white/12 hover:text-foreground/90"
      )}
    >
      {children}
    </button>
  );
}

function DealerSortTh({
  label,
  sortKey,
  sort,
  align = "right",
  onSort,
}: {
  label: string;
  sortKey: DealerSortKey;
  sort: { key: DealerSortKey; dir: "asc" | "desc" };
  align?: "left" | "right";
  onSort: (key: DealerSortKey) => void;
}) {
  return (
    <th
      className={cn(
        "px-3 py-2.5 font-medium",
        align === "left" ? "text-left" : "text-right"
      )}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className="inline-flex items-center gap-1 rounded px-1 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground/90"
      >
        {label}
        {sort.key === sortKey ? (
          <span className="font-mono text-[9px] text-cyan-400/80">
            {sort.dir === "asc" ? "↑" : "↓"}
          </span>
        ) : null}
      </button>
    </th>
  );
}

export function DealerWarehouseModule() {
  const { brand: globalBrand } = useDashboardFilters();
  const [velocityTab, setVelocityTab] = useState<VelocityTab>("all");
  const [agingDim, setAgingDim] = useState<"brand" | "dealer" | "region">(
    "brand"
  );
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(
    () => new Set()
  );
  const [selectedCenters, setSelectedCenters] = useState<Set<string>>(
    () => new Set()
  );
  const [selectedHoldings, setSelectedHoldings] = useState<Set<string>>(
    () => new Set()
  );
  const [dealerSort, setDealerSort] = useState<{
    key: DealerSortKey;
    dir: "asc" | "desc";
  }>({ key: "inventoryHealth", dir: "desc" });
  const [focusedDealerId, setFocusedDealerId] = useState<string | null>(null);

  const toggleInSet = (set: Set<string>, key: string) => {
    const next = new Set(set);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    return next;
  };

  const filteredVelocity = useMemo(() => {
    let rows = MODEL_VELOCITY_ROWS;
    if (selectedBrands.size > 0) {
      rows = rows.filter((r) => selectedBrands.has(r.brandLine));
    }
    if (velocityTab !== "all") {
      rows = rows.filter((r) => r.segment.includes(velocityTab));
    }
    return rows;
  }, [selectedBrands, velocityTab]);

  const chartModels = useMemo(
    () =>
      filteredVelocity.map((r) => ({
        name: `${r.brandLine} ${r.model}`,
        stock: r.stock,
        avgDays: r.avgDaysToSale,
      })),
    [filteredVelocity]
  );

  const filteredDealers = useMemo(() => {
    let rows = [...DEALER_PERFORMANCE_ROWS];
    if (selectedCenters.size > 0) {
      rows = rows.filter((r) => selectedCenters.has(r.dealer));
    }
    if (selectedHoldings.size > 0) {
      rows = rows.filter((r) =>
        [...selectedHoldings].some((h) => {
          const base = h.replace(/\s+(Group|Holding)$/, "").trim();
          const token = base.split(/\s+/)[0] ?? base;
          return r.dealer.includes(token) || r.dealer.includes(base);
        })
      );
    }
    const mul = dealerSort.dir === "asc" ? 1 : -1;
    rows.sort((a, b) => {
      const av = a[dealerSort.key];
      const bv = b[dealerSort.key];
      if (typeof av === "string" && typeof bv === "string") {
        return av.localeCompare(bv, "en") * mul;
      }
      return ((av as number) - (bv as number)) * mul;
    });
    return rows;
  }, [selectedCenters, selectedHoldings, dealerSort]);

  const agingRows = useMemo(() => {
    if (agingDim === "brand") return AGING_BY_BRAND;
    if (agingDim === "dealer") return AGING_BY_DEALER;
    return AGING_BY_REGION;
  }, [agingDim]);

  const onSort = (key: DealerSortKey) => {
    setDealerSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: key === "dealer" || key === "region" ? "asc" : "desc" }
    );
  };

  return (
    <div className="mx-auto min-w-0 max-w-[1920px] space-y-6 px-4 py-5 pb-14 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300 md:px-6 md:py-6 md:pb-16">
      {/* Page header */}
      <header className="border-b border-white/[0.07] pb-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[1.35rem] font-semibold tracking-tight text-foreground/95">
                Dealer Inventory
              </h1>
              <Badge
                variant="outline"
                className="h-5 border-emerald-500/35 text-[9px] text-emerald-400"
              >
                LIVE
              </Badge>
              <Badge
                variant="outline"
                className="h-5 border-cyan-500/30 text-[9px] text-cyan-200/90"
              >
                OEM · STOCK OPS
              </Badge>
            </div>
            <p className="max-w-4xl text-[13px] leading-relaxed text-muted-foreground">
              Stock governance · turns · dealer performance · vehicle aging
            </p>
            <p className="text-[11px] text-muted-foreground/80">
              Data source:{" "}
              <span className="text-foreground/85">
                Auto.ru Dealer Stock Management Platform
              </span>
            </p>
          </div>
          <div className="rounded-lg border border-border/50 bg-white/[0.02] px-3 py-2 text-[11px] text-muted-foreground">
            <span className="font-medium text-foreground/90">
              Global brand context:{" "}
            </span>
            <span className="font-mono text-[10px] text-cyan-300/85">
              {globalBrand}
            </span>
          </div>
        </div>
      </header>

      {/* 1. KPI Command Center */}
      <section aria-label="Warehouse key performance indicators">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-foreground/95">
              Inventory Command Center
            </h2>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Network · turns · stock risk · m/m momentum
            </p>
          </div>
        </div>
        <div className="grid gap-3 xl:grid-cols-8 lg:grid-cols-4 md:grid-cols-2">
          {DEALER_WAREHOUSE_KPIS.map((kpi) => (
            <article
              key={kpi.id}
              className={cn(
                "group relative flex min-h-[168px] flex-col overflow-hidden rounded-xl border px-3 pb-2.5 pt-3 transition-all duration-300",
                "border-white/[0.07] bg-gradient-to-br from-[oklch(0.15_0.012_250)] via-[oklch(0.128_0.014_255)] to-[oklch(0.11_0.01_250)]",
                "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] hover:border-white/[0.11]"
              )}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-90"
                style={{
                  background: `radial-gradient(100% 70% at 0% 0%, ${kpi.strokeMuted}, transparent 52%)`,
                }}
                aria-hidden
              />
              <h3 className="relative z-[1] text-[9.5px] font-semibold uppercase tracking-[0.11em] text-muted-foreground/85">
                {kpi.title}
              </h3>
              <p className="relative z-[1] mt-2 font-data text-[1.2rem] font-semibold leading-none tracking-[-0.02em] text-foreground/95 tabular-nums">
                {kpi.value}
              </p>
              <p
                className={cn(
                  "relative z-[1] mt-1 flex items-center gap-1 font-data text-[10.5px] font-medium tabular-nums",
                  kpi.positive ? "text-emerald-400/90" : "text-rose-400/90"
                )}
              >
                {kpi.positive ? (
                  <ArrowUpRight className="size-3 shrink-0" />
                ) : (
                  <ArrowDownRight className="size-3 shrink-0" />
                )}
                <span>{kpi.deltaLabel}</span>
              </p>
              <div className="relative z-[1] mt-2 min-h-[44px] flex-1">
                <MarketingSparkMini
                  data={[...kpi.spark]}
                  stroke={kpi.stroke}
                  strokeMuted={kpi.strokeMuted}
                  animKey={`dw-kpi-${kpi.id}`}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Filters */}
      <PanelCard
        title="Dealer network filters"
        description="Multi-select brands and retail centers · slice for field and ops teams"
        className="border-border/50 bg-card/60"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr]">
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Brand
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FILTER_BRANDS.map((b) => (
                <ToggleChip
                  key={b}
                  active={selectedBrands.has(b)}
                  onClick={() =>
                    setSelectedBrands((s) => toggleInSet(s, b))
                  }
                >
                  {b}
                </ToggleChip>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Dealer holding
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FILTER_HOLDINGS.map((h) => (
                <ToggleChip
                  key={h}
                  active={selectedHoldings.has(h)}
                  onClick={() =>
                    setSelectedHoldings((s) => toggleInSet(s, h))
                  }
                >
                  {h}
                </ToggleChip>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Retail center
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FILTER_DEALER_CENTERS.map((d) => (
                <ToggleChip
                  key={d}
                  active={selectedCenters.has(d)}
                  onClick={() =>
                    setSelectedCenters((s) => toggleInSet(s, d))
                  }
                >
                  {d}
                </ToggleChip>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block space-y-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Model
            </span>
            <select className="h-9 w-full rounded-md border border-border/50 bg-white/[0.02] px-2.5 text-[12px] outline-none focus:border-blue-500/35">
              <option>All models</option>
              {MODEL_VELOCITY_ROWS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.brandLine} {m.model}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Region
            </span>
            <select className="h-9 w-full rounded-md border border-border/50 bg-white/[0.02] px-2.5 text-[12px] outline-none focus:border-blue-500/35">
              <option>All regions</option>
              <option>Moscow</option>
              <option>Saint Petersburg</option>
              <option>Krasnodar Krai</option>
              <option>Tatarstan</option>
              <option>Sverdlovsk Oblast</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Aging period
            </span>
            <select className="h-9 w-full rounded-md border border-border/50 bg-white/[0.02] px-2.5 text-[12px] outline-none focus:border-blue-500/35">
              <option>All periods</option>
              <option>0–30 days</option>
              <option>31–60 days</option>
              <option>61–90 days</option>
              <option>90+ days</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Stock status
            </span>
            <select className="h-9 w-full rounded-md border border-border/50 bg-white/[0.02] px-2.5 text-[12px] outline-none focus:border-blue-500/35">
              <option>All statuses</option>
              <option>Healthy</option>
              <option>Watchlist</option>
              <option>Critical aging</option>
              <option>Deficit risk</option>
            </select>
          </label>
        </div>
      </PanelCard>

      {/* 3. Brand & model velocity */}
      <PanelCard
        title="Brand & model sell-through"
        description="Fast vs slow movers · stock density and aging"
        className="border-border/50 bg-card/60"
        action={
          <div className="flex flex-wrap justify-end gap-1">
            {VELOCITY_TABS.map((t) => (
              <Button
                key={t.id}
                type="button"
                variant="ghost"
                size="sm"
                className={cn(
                  "h-7 rounded-md border px-2 text-[11px]",
                  velocityTab === t.id
                    ? "border-cyan-400/35 bg-cyan-500/10 text-cyan-100"
                    : "border-transparent text-muted-foreground hover:bg-white/[0.04]"
                )}
                onClick={() => setVelocityTab(t.id)}
              >
                {t.label}
              </Button>
            ))}
          </div>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="h-[240px] min-h-0 w-full min-w-0 md:h-[300px] xl:h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartModels} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
                <CartesianGrid
                  strokeDasharray="3 6"
                  stroke="oklch(0.35 0.02 250 / 0.2)"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "oklch(0.65 0.02 250)", fontSize: 10 }}
                  axisLine={{ stroke: "oklch(0.35 0.02 250 / 0.35)" }}
                  tickLine={false}
                  interval={0}
                  angle={-18}
                  textAnchor="end"
                  height={68}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: "oklch(0.55 0.02 250)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={44}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: "oklch(0.55 0.02 250)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={36}
                />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.14 0.015 250 / 0.95)",
                    border: "1px solid oklch(0.35 0.02 250 / 0.45)",
                    borderRadius: 8,
                    fontSize: 11,
                  }}
                  labelStyle={{ color: "oklch(0.9 0.01 250)" }}
                />
                <Legend
                  wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
                  formatter={(value) =>
                    value === "stock"
                      ? "Stock (veh.)"
                      : value === "avgDays"
                        ? "Avg. days to sale"
                        : String(value)
                  }
                />
                <Bar
                  yAxisId="left"
                  dataKey="stock"
                  fill="url(#dwBarGrad)"
                  radius={[3, 3, 0, 0]}
                  maxBarSize={28}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="avgDays"
                  stroke="rgb(129, 140, 248)"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "rgb(129, 140, 248)" }}
                  activeDot={{ r: 4 }}
                />
                <defs>
                  <linearGradient id="dwBarGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(56, 189, 248)" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="rgb(56, 189, 248)" stopOpacity={0.15} />
                  </linearGradient>
                </defs>
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="min-h-0 overflow-x-auto rounded-lg border border-border/40 bg-black/20">
            <table className="w-full min-w-[640px] text-left text-[11px]">
              <thead className="sticky top-0 z-[1] border-b border-border/40 bg-[oklch(0.13_0.014_250)]">
                <tr className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  <th className="px-3 py-2 font-medium">Model</th>
                  <th className="px-2 py-2 text-right font-medium">Stock</th>
                  <th className="px-2 py-2 text-right font-medium">Days</th>
                  <th className="px-2 py-2 text-right font-medium">Vel.</th>
                  <th className="px-2 py-2 text-right font-medium">60+</th>
                  <th className="px-2 py-2 text-right font-medium">Mo. sales</th>
                  <th className="px-2 py-2 text-right font-medium">Cov.</th>
                  <th className="w-8 px-1 py-2" />
                </tr>
              </thead>
              <tbody>
                {filteredVelocity.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-white/[0.04] transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-3 py-2">
                      <div className="font-medium text-foreground/95">
                        {row.brandLine}{" "}
                        <span className="text-muted-foreground">{row.model}</span>
                      </div>
                      <div
                        className={cn(
                          "mt-1 h-1 rounded-full",
                          velocityHeat(row.velocityMomPct, row.aging60PlusPct)
                        )}
                      />
                    </td>
                    <td className="px-2 py-2 text-right font-data tabular-nums text-foreground/90">
                      {row.stock.toLocaleString("en-US")}
                    </td>
                    <td className="px-2 py-2 text-right font-data tabular-nums text-muted-foreground">
                      {row.avgDaysToSale}
                    </td>
                    <td
                      className={cn(
                        "px-2 py-2 text-right font-data tabular-nums",
                        row.velocityMomPct >= 0
                          ? "text-emerald-300/90"
                          : "text-rose-300/90"
                      )}
                    >
                      {row.velocityMomPct > 0 ? "+" : ""}
                      {row.velocityMomPct}%
                    </td>
                    <td className="px-2 py-2 text-right font-data tabular-nums text-amber-200/85">
                      {row.aging60PlusPct}%
                    </td>
                    <td className="px-2 py-2 text-right font-data tabular-nums text-sky-200/85">
                      {row.monthlyVelocityUnits.toLocaleString("en-US")}
                    </td>
                    <td className="px-2 py-2 text-right font-data tabular-nums text-muted-foreground">
                      {row.dealerCoveragePct}%
                    </td>
                    <td className="px-1 py-2 text-center">{trendIcon(row.demandTrend)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 border-t border-border/30 pt-3 text-[10px] text-muted-foreground">
          <span>
            Dealer coverage:{" "}
            <span className="font-data text-foreground/90">mean 84%</span>
          </span>
          <span className="hidden sm:inline">·</span>
          <span>
            Fast cluster:{" "}
            <span className="text-emerald-300/90">TENET T7 · OMODA S5</span>
          </span>
          <span className="hidden md:inline">·</span>
          <span>
            Slow cluster:{" "}
            <span className="text-rose-300/85">SOLARIS HS · SOLARIS KRX</span>
          </span>
        </div>
      </PanelCard>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 4. Dealer ranking */}
        <PanelCard
          title="Retail center performance"
          description="Sort · highlight top / underperformers · aging risk"
          className="border-border/50 bg-card/60"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-[11px]">
              <thead>
                <tr className="border-b border-border/40 text-[10px] uppercase tracking-wide text-muted-foreground">
                  <DealerSortTh
                    label="Dealer"
                    sortKey="dealer"
                    sort={dealerSort}
                    align="left"
                    onSort={onSort}
                  />
                  <DealerSortTh
                    label="Region"
                    sortKey="region"
                    sort={dealerSort}
                    align="left"
                    onSort={onSort}
                  />
                  <DealerSortTh label="Stock" sortKey="stock" sort={dealerSort} onSort={onSort} />
                  <DealerSortTh
                    label="Avg sale"
                    sortKey="avgSaleDays"
                    sort={dealerSort}
                    onSort={onSort}
                  />
                  <DealerSortTh
                    label="Velocity"
                    sortKey="salesVelocityPct"
                    sort={dealerSort}
                    onSort={onSort}
                  />
                  <DealerSortTh label="Aging %" sortKey="agingPct" sort={dealerSort} onSort={onSort} />
                  <DealerSortTh
                    label="Conv."
                    sortKey="conversionPct"
                    sort={dealerSort}
                    onSort={onSort}
                  />
                  <DealerSortTh
                    label="Health"
                    sortKey="inventoryHealth"
                    sort={dealerSort}
                    onSort={onSort}
                  />
                </tr>
              </thead>
              <tbody>
                {filteredDealers.map((d) => {
                  const hs = healthStyles(d.inventoryHealth, d.tier);
                  const active = focusedDealerId === d.id;
                  return (
                    <tr
                      key={d.id}
                      className={cn(
                        "cursor-pointer border-b border-white/[0.04] transition-colors",
                        active
                          ? "bg-cyan-500/[0.07]"
                          : "hover:bg-white/[0.03]"
                      )}
                      onClick={() =>
                        setFocusedDealerId((prev) =>
                          prev === d.id ? null : d.id
                        )
                      }
                    >
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn("size-1.5 shrink-0 rounded-full", hs.dot)}
                          />
                          <span className="font-medium text-foreground/95">
                            {d.dealer}
                          </span>
                          {d.tier === "top" ? (
                            <Badge
                              variant="outline"
                              className="h-4 border-emerald-500/30 px-1 text-[8px] text-emerald-300/90"
                            >
                              TOP
                            </Badge>
                          ) : null}
                          {d.tier === "risk" ? (
                            <Badge
                              variant="outline"
                              className="h-4 border-rose-500/30 px-1 text-[8px] text-rose-300/90"
                            >
                              RISK
                            </Badge>
                          ) : null}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground">
                        {d.region}
                      </td>
                      <td className="px-3 py-2.5 text-right font-data tabular-nums">
                        {d.stock.toLocaleString("en-US")}
                      </td>
                      <td className="px-3 py-2.5 text-right font-data tabular-nums">
                        {d.avgSaleDays}{" "}
                        <span className="text-[10px] text-muted-foreground">days</span>
                      </td>
                      <td
                        className={cn(
                          "px-3 py-2.5 text-right font-data tabular-nums",
                          d.salesVelocityPct >= 0
                            ? "text-emerald-300/90"
                            : "text-rose-300/90"
                        )}
                      >
                        {d.salesVelocityPct > 0 ? "+" : ""}
                        {d.salesVelocityPct}%
                      </td>
                      <td className="px-3 py-2.5 text-right font-data tabular-nums text-amber-200/85">
                        {d.agingPct}%
                      </td>
                      <td className="px-3 py-2.5 text-right font-data tabular-nums text-sky-200/85">
                        {d.conversionPct}%
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        <span
                          className={cn(
                            "font-data text-[12px] font-semibold tabular-nums",
                            hs.text
                          )}
                        >
                          {d.inventoryHealth}
                        </span>
                        <div
                          className={cn(
                            "mt-1 h-1 w-full max-w-[72px] rounded-full bg-gradient-to-r",
                            hs.bar,
                            "ml-auto"
                          )}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </PanelCard>

        {/* 7. AI panel */}
        <PanelCard
          title="AI recommendations"
          description="Network interventions · campaigns · subsidies · stock logistics"
          className="border-border/50 bg-card/60"
          action={
            <Sparkles className="size-4 text-amber-400/75" aria-hidden />
          }
        >
          <ul className="space-y-3">
            {AI_INVENTORY_INSIGHTS.map((text, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-lg border border-border/35 bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-white/12"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border border-amber-500/25 bg-amber-500/[0.06] text-[10px] font-semibold text-amber-200/90">
                  {i + 1}
                </span>
                <p className="text-[12px] leading-snug text-foreground/90">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </PanelCard>
      </div>

      {/* 5. Aging heatmap */}
      <PanelCard
        title="Inventory aging"
        description="Aging bucket mix · slice by brand / dealer / region"
        className="border-border/50 bg-card/60"
        action={
          <div className="flex flex-wrap gap-1">
            {AGING_DIMS.map((d) => (
              <Button
                key={d.id}
                type="button"
                variant="ghost"
                size="sm"
                className={cn(
                  "h-7 rounded-md border px-2 text-[11px]",
                  agingDim === d.id
                    ? "border-sky-400/35 bg-sky-500/10 text-sky-100"
                    : "border-transparent text-muted-foreground hover:bg-white/[0.04]"
                )}
                onClick={() => setAgingDim(d.id)}
              >
                {d.label}
              </Button>
            ))}
          </div>
        }
      >
        <div className="h-[240px] w-full min-w-0 md:h-[300px] lg:h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={agingRows} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
              <CartesianGrid
                strokeDasharray="3 6"
                stroke="oklch(0.35 0.02 250 / 0.18)"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fill: "oklch(0.62 0.02 250)", fontSize: 11 }}
                axisLine={{ stroke: "oklch(0.35 0.02 250 / 0.35)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "oklch(0.52 0.02 250)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                width={36}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.14 0.015 250 / 0.95)",
                  border: "1px solid oklch(0.35 0.02 250 / 0.45)",
                  borderRadius: 8,
                  fontSize: 11,
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: 10, paddingTop: 10 }}
                formatter={(v) =>
                  v === "d0_30"
                    ? "0–30 d"
                    : v === "d31_60"
                      ? "31–60"
                      : v === "d61_90"
                        ? "61–90"
                        : "90+"
                }
              />
              <Bar dataKey="d0_30" stackId="a" fill="rgb(45, 212, 191)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="d31_60" stackId="a" fill="rgb(56, 189, 248)" />
              <Bar dataKey="d61_90" stackId="a" fill="rgb(251, 191, 36)" />
              <Bar dataKey="d90" stackId="a" fill="rgb(251, 113, 133)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-[10px] text-muted-foreground/90">
          Moscow · Saint Petersburg · Krasnodar · Kazan · Yekaterinburg — priority
          stock and demand control points (see map below).
        </p>
      </PanelCard>

      {/* 6. Regional map */}
      <PanelCard
        title="Stock & sales geography"
        description="Stock density · velocity · dealer activity · aging hotspots (choropleth)"
        className="border-border/50 bg-card/60"
      >
        <RussiaSalesChoropleth />
      </PanelCard>

      {/* 8. Vehicle cards */}
      <PanelCard
        title="Model cards"
        description="Compact visual slice of stock and demand"
        className="border-border/50 bg-card/60"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VEHICLE_CARD_DATA.map((v) => (
            <article
              key={v.id}
              className="group overflow-hidden rounded-xl border border-border/45 bg-gradient-to-b from-white/[0.04] to-transparent transition-all hover:border-white/14"
            >
              <div
                className={cn(
                  "relative h-24 border-b border-white/[0.06] bg-gradient-to-br",
                  v.accent
                )}
              >
                <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                  <svg viewBox="0 0 120 48" className="h-full w-full text-white/10">
                    <path
                      fill="currentColor"
                      d="M8 38 L24 22 L48 18 L72 20 L96 28 L112 38 Z M32 26 L44 22 L56 24 L52 32 Z"
                    />
                  </svg>
                </div>
                <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between">
                  <span className="text-[11px] font-semibold tracking-wide text-white/90">
                    {v.model}
                  </span>
                  <ChevronRight className="size-4 text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:text-white/55" />
                </div>
              </div>
              <div className="space-y-2 px-3 py-3 text-[11px]">
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Stock</span>
                  <span className="font-data tabular-nums text-foreground/95">
                    {v.stock.toLocaleString("en-US")}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Avg. sale</span>
                  <span className="font-data tabular-nums text-muted-foreground">
                    {v.avgSaleDays} days
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Top region</span>
                  <span className="flex items-center gap-1 font-medium text-foreground/90">
                    <span className="truncate">{v.topRegion}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border/30 pt-2">
                  <span className="text-[10px] text-muted-foreground">Demand</span>
                  {v.demandTrend === "up" ? (
                    <span className="flex items-center gap-1 text-emerald-300/90">
                      <TrendingUp className="size-3.5" /> Up
                    </span>
                  ) : v.demandTrend === "down" ? (
                    <span className="flex items-center gap-1 text-rose-300/85">
                      <TrendingDown className="size-3.5" /> Down
                    </span>
                  ) : (
                    <span className="text-muted-foreground">Flat</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </PanelCard>
    </div>
  );
}
