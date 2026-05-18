"use client";

import { useMemo, useState } from "react";
import { GitBranch } from "lucide-react";

import {
  O2O_ONLINE_OFFLINE_BY_BRAND,
  formatDashboardInt,
  stageConversionPct,
} from "@/lib/o2o-online-offline-data";
import { BRANDS, type BrandId } from "@/lib/brands";
import { cn } from "@/lib/utils";

const BRAND_TAB_LABEL: Record<BrandId, string> = {
  all: "All brands",
  omoda: "OMODA",
  tenet: "TENET",
  jaecoo: "JAECOO",
  solaris: "SOLARIS",
  jeland: "JELAND",
  "tenet-plus": "TENET PLUS",
  esteo: "ESTEO",
};

export function O2oOnlineOfflineModule() {
  const [tabBrand, setTabBrand] = useState<BrandId>("all");
  const row = O2O_ONLINE_OFFLINE_BY_BRAND[tabBrand];

  const conversions = useMemo(() => {
    const offerToCall = stageConversionPct(row.contacted, row.offers);
    const callToVisit = stageConversionPct(row.visits, row.contacted);
    const visitToSale = stageConversionPct(row.sales, row.visits);
    return { offerToCall, callToVisit, visitToSale };
  }, [row]);

  const funnelBars = useMemo(() => {
    const base = row.offers || 1;
    const w = (n: number) =>
      `${Math.max(8, Math.min(100, (100 * n) / base))}%`;
    return {
      offers: w(row.offers),
      contacted: w(row.contacted),
      visits: w(row.visits),
      sales: w(row.sales),
    };
  }, [row]);

  return (
    <div className="mx-auto min-h-0 min-w-0 max-w-[1920px] space-y-5 px-4 py-5 pb-14 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300 md:space-y-6 md:px-6 md:py-6 md:pb-16">
      <header className="border-b border-white/[0.06] pb-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-6">
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground/80">
              <span className="flex size-7 items-center justify-center rounded-md border border-blue-500/25 bg-blue-500/[0.07] text-blue-300/90">
                <GitBranch className="size-3.5" strokeWidth={1.75} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                O2O · 2026
              </span>
            </div>
            <h1 className="text-[22px] font-semibold tracking-[-0.03em] text-foreground/95">
              Online → Offline
            </h1>
            <p className="max-w-3xl text-[12.5px] leading-relaxed text-muted-foreground/95">
              Converting digital demand into the dealer network · offers · outbound
              contact · visits · retail deliveries
            </p>
            <p className="max-w-3xl pt-1 text-[12px] leading-relaxed text-foreground/75">
              <span className="text-muted-foreground/90">Bottom line: </span>
              {formatDashboardInt(row.sales)} incremental vehicles closed in 2026
              through the O2O route
              {tabBrand !== "all"
                ? ` · ${BRAND_TAB_LABEL[tabBrand]}`
                : " · platform-wide"}
              .
            </p>
          </div>
          <p className="shrink-0 text-[11px] text-muted-foreground md:pt-8">
            Updated 2 min ago · RU
          </p>
        </div>
      </header>

      <div
        className="flex snap-x snap-mandatory flex-nowrap items-stretch gap-0 overflow-x-auto rounded-lg border border-white/[0.07] bg-white/[0.02]"
        role="tablist"
        aria-label="Brand filter"
      >
        {BRANDS.map((b) => {
          const isActive = tabBrand === b.id;
          return (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setTabBrand(b.id)}
              className={cn(
                "shrink-0 snap-start px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 sm:py-2.5",
                "border-r border-white/[0.06] last:border-r-0",
                isActive
                  ? "bg-white/[0.09] text-foreground shadow-[inset_0_-2px_0_0] shadow-blue-500/75"
                  : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground/90"
              )}
            >
              {BRAND_TAB_LABEL[b.id]}
            </button>
          );
        })}
      </div>

      {/* Hero KPI */}
      <section
        aria-labelledby="o2o-hero-heading"
        className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-5 shadow-[inset_0_1px_0_0] shadow-white/[0.06] sm:p-8"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-blue-500/[0.06] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 size-[360px] rounded-full bg-emerald-500/[0.05] blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p
              id="o2o-hero-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/85"
            >
              Full-year outcome · uplift vs baseline plan
            </p>
            <p className="mt-4 font-data text-[clamp(2.75rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums transition-all duration-500">
              {formatDashboardInt(row.sales)}
            </p>
            <p className="mt-3 max-w-xl text-[15px] font-medium leading-snug tracking-[-0.01em] text-foreground/88">
              incremental vehicles sold in 2026
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-xl">
            <HeroChip
              label="Plan"
              value={`+${row.planDeltaPct}% vs plan`}
              accent="emerald"
            />
            <HeroChip
              label="GMV"
              value={`${row.gmvBillions.toLocaleString("en-US", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })} B ₽`}
              accent="sky"
            />
            <HeroChip
              label="Finance share"
              value={`${row.creditSharePct}%`}
              accent="violet"
            />
            <HeroChip
              label="Avg. cycle"
              value={`${row.avgDaysOfferToDelivery} days · offer → delivery`}
              accent="amber"
            />
          </div>
        </div>
      </section>

      {/* Funnel */}
      <section
        aria-labelledby="o2o-funnel-heading"
        className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-6 lg:p-8"
      >
        <div className="mb-6 border-b border-white/[0.06] pb-4">
          <h2
            id="o2o-funnel-heading"
            className="text-[13px] font-semibold tracking-[-0.01em] text-foreground/95"
          >
            O2O funnel
          </h2>
          <p className="mt-1 text-[11.5px] text-muted-foreground">
            From digital offer to vehicle delivery across the dealer network
          </p>
        </div>

        <div className="space-y-0" key={tabBrand}>
          <FunnelStep
            label="Customers with online offer"
            value={row.offers}
            barWidth={funnelBars.offers}
            isLast={false}
          />
          <FunnelConnector
            label="Offer → outbound contact"
            pct={conversions.offerToCall}
          />
          <FunnelStep
            label="Reached by phone"
            value={row.contacted}
            barWidth={funnelBars.contacted}
            isLast={false}
          />
          <FunnelConnector
            label="Call → showroom visit"
            pct={conversions.callToVisit}
          />
          <FunnelStep
            label="Showroom visits"
            value={row.visits}
            barWidth={funnelBars.visits}
            isLast={false}
          />
          <FunnelConnector
            label="Visit → sale"
            pct={conversions.visitToSale}
          />
          <FunnelStep
            label="Vehicles sold"
            value={row.sales}
            barWidth={funnelBars.sales}
            isLast
          />
        </div>
      </section>

      {/* Incremental impact */}
      <section
        className="grid grid-cols-1 gap-3 md:grid-cols-3"
        aria-label="Incremental impact"
      >
        <ImpactCard
          title="Incremental sales"
          value={`${formatDashboardInt(row.sales)} vehicles`}
          hint="Above baseline without the O2O route"
        />
        <ImpactCard
          title="Visit → sale conversion"
          value={`${conversions.visitToSale}%`}
          hint="Share of showroom visits ending in delivery"
        />
        <ImpactCard
          title="Median offer → delivery"
          value={`${row.avgDaysOfferToDelivery} days`}
          hint="Median on closed deals YTD"
        />
      </section>
    </div>
  );
}

function HeroChip({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: "emerald" | "sky" | "violet" | "amber";
}) {
  const ring =
    accent === "emerald"
      ? "border-emerald-500/25 bg-emerald-500/[0.06]"
      : accent === "sky"
        ? "border-sky-500/25 bg-sky-500/[0.06]"
        : accent === "violet"
          ? "border-violet-500/25 bg-violet-500/[0.06]"
          : "border-amber-500/25 bg-amber-500/[0.06]";
  return (
    <div
      className={cn(
        "rounded-lg border px-3 py-2.5 transition-all duration-500",
        ring
      )}
    >
      <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
        {label}
      </p>
      <p className="mt-1 font-data text-[14px] font-semibold tabular-nums text-foreground/95">
        {value}
      </p>
    </div>
  );
}

function FunnelStep({
  label,
  value,
  barWidth,
  isLast,
}: {
  label: string;
  value: number;
  barWidth: string;
  isLast: boolean;
}) {
  return (
    <div className={cn("py-3", !isLast && "border-b border-white/[0.04]")}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-[12px] font-medium text-muted-foreground/95">
          {label}
        </p>
        <p className="font-data text-[26px] font-semibold leading-none tracking-[-0.03em] text-foreground tabular-nums transition-all duration-700 ease-out">
          {formatDashboardInt(value)}
        </p>
      </div>
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none",
            isLast
              ? "bg-gradient-to-r from-emerald-500/85 to-emerald-400/55"
              : "bg-gradient-to-r from-blue-500/80 to-blue-400/45"
          )}
          style={{ width: barWidth }}
        />
      </div>
    </div>
  );
}

function FunnelConnector({ label, pct }: { label: string; pct: number }) {
  return (
    <div className="flex items-center gap-3 py-1.5 pl-1">
      <span className="text-lg leading-none text-muted-foreground/35">↓</span>
      <span className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-muted-foreground/75">
        {label}
      </span>
      <span className="font-data text-[11px] font-semibold tabular-nums text-blue-300/90 transition-all duration-500">
        {pct}%
      </span>
    </div>
  );
}

function ImpactCard({
  title,
  value,
  hint,
}: {
  title: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition-colors duration-300 hover:border-white/[0.11]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
        {title}
      </p>
      <p className="mt-2 font-data text-[20px] font-semibold tabular-nums tracking-[-0.02em] text-foreground/95 transition-all duration-500">
        {value}
      </p>
      <p className="mt-1.5 text-[10.5px] leading-snug text-muted-foreground/85">
        {hint}
      </p>
    </div>
  );
}
