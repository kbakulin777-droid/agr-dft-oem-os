"use client";

import { useMemo, useState } from "react";
import { Megaphone, Sparkles } from "lucide-react";

import { MarketingCarSilhouette } from "@/components/dashboard/marketing/marketing-car-silhouette";
import { MarketingRussiaMapPlaceholder } from "@/components/dashboard/marketing/marketing-russia-map-placeholder";
import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { PanelCard } from "@/components/dashboard/shared/panel-card";
import { Badge } from "@/components/ui/badge";
import { BRANDS, type BrandId } from "@/lib/brands";
import {
  AI_MARKETING_INSIGHTS,
  DEALER_MARKETING_ROWS,
  GEO_TOP_REGIONS,
  MARKETING_CAMPAIGNS,
  MARKETING_CREATIVES,
  MARKETING_FUNNEL,
  type CampaignStatus,
  type MarketingCampaign,
} from "@/lib/marketing-module-data";
import { cn } from "@/lib/utils";

type CampaignTab = "all" | "active" | "completed" | "below";

const CAMPAIGN_TABS: { id: CampaignTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Closed" },
  { id: "below", label: "Below plan" },
];

function statusBadge(status: CampaignStatus) {
  const map = {
    outperforming: {
      label: "outperforming",
      className:
        "border-emerald-500/35 bg-emerald-500/[0.08] text-emerald-300/95",
    },
    on_track: {
      label: "on track",
      className: "border-sky-500/35 bg-sky-500/[0.08] text-sky-200/95",
    },
    below_target: {
      label: "below target",
      className: "border-rose-500/35 bg-rose-500/[0.08] text-rose-200/95",
    },
  } as const;
  const s = map[status];
  return (
    <Badge
      variant="outline"
      className={cn("h-5 text-[9px] font-medium uppercase tracking-wide", s.className)}
    >
      {s.label}
    </Badge>
  );
}

export function MarketingModule() {
  const { brand, setBrand } = useDashboardFilters();
  const [campaignTab, setCampaignTab] = useState<CampaignTab>("all");

  const brandLabel = BRANDS.find((b) => b.id === brand)?.label ?? "All brands";

  const filteredCampaigns = useMemo(() => {
    let list: MarketingCampaign[] =
      brand === "all"
        ? MARKETING_CAMPAIGNS
        : MARKETING_CAMPAIGNS.filter((c) => c.brandId === brand);

    if (campaignTab === "active") {
      list = list.filter((c) => c.phase === "active");
    } else if (campaignTab === "completed") {
      list = list.filter((c) => c.phase === "completed");
    } else if (campaignTab === "below") {
      list = list.filter((c) => c.status === "below_target");
    }

    if (brand === "tenet") {
      list = [...list].sort((a, b) => {
        if (a.brandId === "tenet" && b.brandId !== "tenet") return -1;
        if (b.brandId === "tenet" && a.brandId !== "tenet") return 1;
        return 0;
      });
    }
    return list;
  }, [brand, campaignTab]);

  const creatives = useMemo(() => {
    const list = [...MARKETING_CREATIVES];
    if (brand !== "all") {
      list.sort((a, b) => {
        const ap = a.brandId === brand ? 0 : 1;
        const bp = b.brandId === brand ? 0 : 1;
        return ap - bp;
      });
    }
    return list;
  }, [brand]);

  const funnelConversions = useMemo(() => {
    const stages = MARKETING_FUNNEL;
    const out: (string | null)[] = [];
    for (let i = 0; i < stages.length - 1; i++) {
      const a = stages[i].raw;
      const b = stages[i + 1].raw;
      if (a <= 0) out.push(null);
      else out.push(`${((b / a) * 100).toFixed(1)}%`);
    }
    return out;
  }, []);

  const maxFunnel = MARKETING_FUNNEL[0]?.raw ?? 1;

  return (
    <div className="mx-auto min-w-0 max-w-[1920px] space-y-4 px-4 py-5 pb-12 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300 md:px-6 md:py-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
        <div className="min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground/80">
            <Megaphone className="size-3.5 text-blue-400/85" strokeWidth={1.75} />
            Campaigns · creatives · demand
          </div>
          <h1 className="text-[22px] font-semibold tracking-tight text-foreground">
            Marketing
          </h1>
          <p className="max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
            Operating loop: campaigns, creatives, demand generation, and dealer
            marketing efficiency
          </p>
          <p className="text-[11px] text-muted-foreground/85">
            Updated 2 min ago · RU
            {brand !== "all" ? ` · ${brandLabel}` : ""}
          </p>
        </div>
        <div className="shrink-0 rounded-lg border border-border/50 bg-gradient-to-br from-white/[0.04] to-transparent px-4 py-3 text-right shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            OEM Demand Intelligence
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-foreground">
            MKT / v1.0
          </p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">152-FZ · campaigns · O2O</p>
        </div>
      </div>

      <div
        className="flex snap-x snap-mandatory flex-nowrap items-stretch gap-0 overflow-x-auto rounded-lg border border-white/[0.07] bg-white/[0.02]"
        role="tablist"
        aria-label="Brand filter (marketing)"
      >
        {BRANDS.map((b) => {
          const isActive = brand === b.id;
          return (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setBrand(b.id as BrandId)}
              className={cn(
                "shrink-0 snap-start px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors sm:py-2.5",
                "border-r border-white/[0.06] last:border-r-0",
                isActive
                  ? "bg-white/[0.08] text-foreground"
                  : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground/90"
              )}
            >
              {b.label === "ALL" ? "All brands" : b.label}
            </button>
          );
        })}
      </div>

      <PanelCard
        title="Campaigns"
        description="Timeline and performance of flagship OEM campaigns across reach, leads, and deliveries"
        className="border-border/50 bg-gradient-to-br from-card/90 via-card/82 to-[#0a0c10]/95"
        action={
          <div className="flex flex-wrap gap-1">
            {CAMPAIGN_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCampaignTab(t.id)}
                className={cn(
                  "rounded-md border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide transition-colors",
                  campaignTab === t.id
                    ? "border-blue-500/40 bg-blue-500/15 text-blue-100"
                    : "border-border/50 bg-white/[0.02] text-muted-foreground hover:border-white/12 hover:text-foreground"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        }
        contentClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse text-[12px]">
            <thead>
              <tr className="border-b border-border/50 bg-white/[0.02] text-left text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                <th className="whitespace-nowrap px-4 py-3">Campaign</th>
                <th className="px-3 py-3">Brand</th>
                <th className="px-3 py-3">Start</th>
                <th className="min-w-[180px] px-3 py-3">Channel</th>
                <th className="px-3 py-3 text-right">Reach</th>
                <th className="px-3 py-3 text-right">Leads</th>
                <th className="px-3 py-3 text-right">Sales</th>
                <th className="px-3 py-3 text-right">ROMI</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredCampaigns.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-10 text-center text-[13px] text-muted-foreground"
                  >
                    No campaigns match the selected filters. Adjust brand or tab.
                  </td>
                </tr>
              ) : (
                filteredCampaigns.map((c) => (
                  <tr
                    key={c.id}
                    className={cn(
                      "cursor-pointer border-b border-border/30 transition-colors",
                      "hover:bg-white/[0.04]",
                      c.brandId === "tenet" && brand === "tenet" && "bg-blue-500/[0.04]"
                    )}
                  >
                    <td className="px-4 py-3 font-medium text-foreground/95">{c.name}</td>
                    <td className="px-3 py-3 text-muted-foreground">{c.brandLabel}</td>
                    <td className="px-3 py-3 font-data tabular-nums text-muted-foreground">
                      {c.start}
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">{c.channel}</td>
                    <td className="px-3 py-3 text-right font-data tabular-nums">
                      {c.reachM.toLocaleString("en-US", { maximumFractionDigits: 1 })}M
                    </td>
                    <td className="px-3 py-3 text-right font-data tabular-nums">
                      {c.leads.toLocaleString("en-US")}
                    </td>
                    <td className="px-3 py-3 text-right font-data tabular-nums">
                      {c.sales.toLocaleString("en-US")}
                    </td>
                    <td className="px-3 py-3 text-right font-data tabular-nums text-emerald-300/90">
                      {c.romiPct}%
                    </td>
                    <td className="px-4 py-3">{statusBadge(c.status)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </PanelCard>

      <section className="space-y-3">
        <div className="border-b border-white/[0.07] pb-3">
          <h2 className="text-[13px] font-semibold tracking-[-0.01em] text-foreground/95">
            Creatives & nameplates
          </h2>
          <p className="mt-1 text-[11px] text-muted-foreground">
            CTR · CPL · leads · deliveries · ROMI by creative
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {creatives.map((cr) => {
            const emphasize = brand === "tenet" && cr.brandId === "tenet";
            return (
              <article
                key={cr.id}
                className={cn(
                  "group relative flex min-h-[200px] flex-col overflow-hidden rounded-xl border transition-all duration-300 md:h-[248px]",
                  "border-white/[0.08] bg-[#0b0d12]",
                  "hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_20px_48px_-24px_rgba(0,0,0,0.9)]",
                  emphasize &&
                    "ring-2 ring-blue-500/45 shadow-[0_0_0_1px_rgba(59,130,246,0.2),0_18px_40px_-20px_rgba(59,130,246,0.25)]"
                )}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: cr.gradient }}
                  aria-hidden
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15" />
                <MarketingCarSilhouette fill={cr.silhouette} />
                <div className="relative z-[1] mt-auto space-y-2 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                    {cr.channel}
                  </p>
                  <p className="text-[15px] font-semibold tracking-tight text-white">
                    {cr.model}
                  </p>
                  <p className="text-[11px] text-white/70">{cr.campaign}</p>
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1 border-t border-white/10 pt-2 font-data text-[10px] tabular-nums text-white/85">
                    <span className="text-white/45">CTR</span>
                    <span className="text-right">{cr.ctr}</span>
                    <span className="text-white/45">CPL</span>
                    <span className="text-right">{cr.cpl}</span>
                    <span className="text-white/45">Leads</span>
                    <span className="text-right">{cr.leads.toLocaleString("en-US")}</span>
                    <span className="text-white/45">Deliveries</span>
                    <span className="text-right">{cr.sales.toLocaleString("en-US")}</span>
                    <span className="text-white/45">ROMI</span>
                    <span className="text-right text-emerald-300/95">{cr.romiPct}%</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <PanelCard
        title="Marketing → retail funnel"
        description="End-to-end control from impression through delivery and funding"
        className="border-border/50 bg-card/80"
        contentClassName="pt-5 pb-5"
      >
        <div className="space-y-3">
          {MARKETING_FUNNEL.map((stage, i) => (
            <div key={stage.label}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[11px] font-semibold text-foreground/90">
                  {stage.label}
                </span>
                <span className="shrink-0 font-data text-[12px] font-semibold tabular-nums text-foreground/95">
                  {stage.value}
                </span>
              </div>
              <div className="mt-1.5 h-[5px] overflow-hidden rounded-full bg-white/[0.06] ring-1 ring-white/[0.04]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500/35 via-cyan-400/45 to-emerald-400/35"
                  style={{
                    width: `${Math.min(100, (stage.raw / maxFunnel) * 100)}%`,
                    boxShadow: "0 0 10px rgba(34,211,238,0.25)",
                  }}
                />
              </div>
              {i < MARKETING_FUNNEL.length - 1 ? (
                <p className="mt-1 font-data text-[10px] tabular-nums text-cyan-300/85">
                  Conversion to {MARKETING_FUNNEL[i + 1].label}: {funnelConversions[i]}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </PanelCard>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PanelCard
          title="Dealer performance on marketing traffic"
          description="Campaign leads · outbound contact · visits · deliveries · O2O · CAC · NPS"
          className="border-border/50 bg-card/80"
          contentClassName="p-0"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-[12px]">
              <thead>
                <tr className="border-b border-border/50 bg-white/[0.02] text-left text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3">Dealer holding</th>
                  <th className="px-2 py-3 text-right">Leads</th>
                  <th className="px-2 py-3 text-right">Contacted</th>
                  <th className="px-2 py-3 text-right">Visits</th>
                  <th className="px-2 py-3 text-right">Deliveries</th>
                  <th className="px-2 py-3 text-right">O2O</th>
                  <th className="px-2 py-3 text-right">CAC</th>
                  <th className="px-4 py-3 text-right">NPS</th>
                </tr>
              </thead>
              <tbody>
                {DEALER_MARKETING_ROWS.map((d) => (
                  <tr
                    key={d.holding}
                    className={cn(
                      "border-b border-border/30 transition-colors hover:bg-white/[0.03]",
                      d.weakLeadToVisit && "bg-rose-500/[0.04]"
                    )}
                  >
                    <td className="px-4 py-3">
                      <span className="font-medium text-foreground/95">{d.holding}</span>
                      {d.weakLeadToVisit ? (
                        <span className="ml-2 text-[9px] font-medium uppercase tracking-wide text-rose-300/90">
                          weak L→V
                        </span>
                      ) : null}
                    </td>
                    <td className="px-2 py-3 text-right font-data tabular-nums">
                      {d.leads.toLocaleString("en-US")}
                    </td>
                    <td className="px-2 py-3 text-right font-data tabular-nums">
                      {d.contacted.toLocaleString("en-US")}
                    </td>
                    <td className="px-2 py-3 text-right font-data tabular-nums">
                      {d.visits.toLocaleString("en-US")}
                    </td>
                    <td className="px-2 py-3 text-right font-data tabular-nums">
                      {d.deliveries.toLocaleString("en-US")}
                    </td>
                    <td className="px-2 py-3 text-right font-data tabular-nums text-cyan-300/90">
                      {d.o2oPct.toFixed(1)}%
                    </td>
                    <td className="px-2 py-3 text-right font-data tabular-nums text-muted-foreground">
                      {d.cacRub.toLocaleString("en-US")} ₽
                    </td>
                    <td className="px-4 py-3 text-right font-data tabular-nums">
                      {d.nps}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PanelCard>

        <PanelCard
          title="AI insights"
          description="Compressed signals across campaigns, geo, and dealer funnel"
          className="border-border/50 bg-gradient-to-br from-amber-500/[0.04] via-card/80 to-card/80"
          action={
            <div className="flex items-center gap-1 rounded-md border border-amber-500/20 bg-amber-500/[0.06] px-2 py-1 text-[10px] text-amber-200/90">
              <Sparkles className="size-3" />
              Live
            </div>
          }
          contentClassName="space-y-3 pt-4 pb-4"
        >
          {AI_MARKETING_INSIGHTS.map((line, i) => (
            <div
              key={i}
              className="rounded-lg border border-border/40 bg-white/[0.02] px-3 py-2.5 text-[12px] leading-relaxed text-muted-foreground transition-colors hover:border-white/12 hover:bg-white/[0.035]"
            >
              <span className="mr-2 inline-flex size-5 items-center justify-center rounded border border-amber-500/25 bg-amber-500/10 text-[10px] font-semibold text-amber-200/90">
                {i + 1}
              </span>
              {line}
            </div>
          ))}
        </PanelCard>
      </div>

      <PanelCard
        title="Demand geography"
        description="Demand index · campaign-attributed sales · O2O across priority regions (map + ranking)"
        className="border-border/50 bg-gradient-to-br from-card/90 via-card/80 to-[#0a0c10]/95"
        contentClassName="pt-4 pb-5"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_minmax(260px,320px)]">
          <MarketingRussiaMapPlaceholder />
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Top regions
            </p>
            <ul className="space-y-2">
              {GEO_TOP_REGIONS.map((r) => (
                <li
                  key={r.name}
                  className="rounded-lg border border-border/45 bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-white/12 hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-foreground/95">{r.name}</span>
                    <span className="font-data text-[11px] tabular-nums text-cyan-300/90">
                      idx {r.demandIndex}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-data text-[10px] tabular-nums text-muted-foreground">
                    <span>Campaign sales: {r.campaignSales}</span>
                    <span>O2O {r.o2oPct.toFixed(1)}%</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PanelCard>
    </div>
  );
}
