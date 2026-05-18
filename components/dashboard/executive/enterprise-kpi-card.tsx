"use client";

import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

import { useAnimatedScalar } from "@/hooks/use-animated-scalar";
import type { ExecutiveKpiDatum, KpiMetricId } from "@/lib/kpi-brand-datasets";
import { cn } from "@/lib/utils";

import {
  formatDeltaLine,
  formatPlanValue,
  formatPrimaryValue,
} from "./kpi-formatters";
import { KpiSparkChart } from "./kpi-spark-chart";

const ACCENT: Record<
  KpiMetricId,
  { stroke: string; soft: string; bar: string; lineGlow: string }
> = {
  sales: {
    stroke: "rgb(59, 130, 246)",
    soft: "rgba(59, 130, 246, 0.11)",
    bar: "linear-gradient(90deg, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0.85) 55%, rgb(96, 165, 250) 100%)",
    lineGlow: "rgba(59, 130, 246, 0.45)",
  },
  gmv: {
    stroke: "rgb(139, 92, 246)",
    soft: "rgba(139, 92, 246, 0.12)",
    bar: "linear-gradient(90deg, rgba(139,92,246,0.15) 0%, rgba(139,92,246,0.88) 50%, rgb(167, 139, 250) 100%)",
    lineGlow: "rgba(139, 92, 246, 0.42)",
  },
  credit: {
    stroke: "rgb(52, 211, 153)",
    soft: "rgba(52, 211, 153, 0.1)",
    bar: "linear-gradient(90deg, rgba(52,211,153,0.12) 0%, rgba(34,197,94,0.9) 100%)",
    lineGlow: "rgba(52, 211, 153, 0.4)",
  },
  subsidies: {
    stroke: "rgb(234, 179, 8)",
    soft: "rgba(234, 179, 8, 0.1)",
    bar: "linear-gradient(90deg, rgba(234,179,8,0.12) 0%, rgba(250,204,21,0.88) 100%)",
    lineGlow: "rgba(234, 179, 8, 0.38)",
  },
  partner: {
    stroke: "rgb(249, 115, 22)",
    soft: "rgba(249, 115, 22, 0.1)",
    bar: "linear-gradient(90deg, rgba(249,115,22,0.12) 0%, rgba(251,146,60,0.9) 100%)",
    lineGlow: "rgba(249, 115, 22, 0.4)",
  },
  factoring: {
    stroke: "rgb(6, 182, 212)",
    soft: "rgba(6, 182, 212, 0.1)",
    bar: "linear-gradient(90deg, rgba(6,182,212,0.12) 0%, rgba(34,211,238,0.9) 100%)",
    lineGlow: "rgba(6, 182, 212, 0.4)",
  },
};

function deltaColorClass(d: ExecutiveKpiDatum) {
  if (d.deltaTone === "warning") return "text-amber-300/90";
  if (d.deltaTone === "negative") return "text-rose-400/90";
  if (d.deltaTone === "neutral") return "text-muted-foreground";
  const good = d.invertDeltaSemantics
    ? d.deltaPercent <= 0
    : d.deltaPercent >= 0;
  return good ? "text-emerald-400/90" : "text-rose-400/90";
}

function DeltaGlyph({ d }: { d: ExecutiveKpiDatum }) {
  if (d.deltaTone === "neutral" && Math.abs(d.deltaPercent) < 0.05) {
    return <Minus className="size-3 shrink-0 opacity-70" aria-hidden />;
  }
  if (d.deltaPercent > 0) {
    return <ArrowUpRight className="size-3 shrink-0" aria-hidden />;
  }
  if (d.deltaPercent < 0) {
    return <ArrowDownRight className="size-3 shrink-0" aria-hidden />;
  }
  return <Minus className="size-3 shrink-0 opacity-70" aria-hidden />;
}

export type EnterpriseKpiCardProps = {
  datum: ExecutiveKpiDatum;
  brandKey: string;
};

export function EnterpriseKpiCard({
  datum,
  brandKey,
}: EnterpriseKpiCardProps) {
  const accent = ACCENT[datum.id];
  const animatedValue = useAnimatedScalar(datum.value, brandKey);
  const animatedCompletion = useAnimatedScalar(datum.completionPct, brandKey);

  const valueStr = formatPrimaryValue(datum, animatedValue);
  const planStr = formatPlanValue(datum);
  const completionDisplay = animatedCompletion.toLocaleString("en-US", {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  });
  const barWidth = Math.min(100, Math.max(0, animatedCompletion));

  return (
    <article
      className={cn(
        "group relative flex min-h-[196px] flex-col overflow-hidden rounded-xl border px-3.5 pb-3 pt-3.5 transition-all duration-300 ease-out",
        "border-white/[0.07] bg-gradient-to-br from-[oklch(0.15_0.012_250)] via-[oklch(0.125_0.014_255)] to-[oklch(0.11_0.01_250)]",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.045),inset_0_-32px_48px_-40px_rgba(0,0,0,0.55),0_1px_0_0_rgba(255,255,255,0.04)_inset,0_18px_42px_-28px_rgba(0,0,0,0.85)]",
        "hover:-translate-y-0.5 hover:border-white/[0.11]",
        "hover:shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_22px_48px_-22px_rgba(0,0,0,0.92),0_0_0_1px_rgba(255,255,255,0.03)]"
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-100 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
        style={{
          background: `radial-gradient(120% 80% at 10% -20%, ${accent.soft}, transparent 55%), radial-gradient(90% 60% at 100% 100%, rgba(255,255,255,0.02), transparent 45%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-60"
        aria-hidden
      />

      <div className="relative z-[1] flex items-start justify-between gap-2">
        <h3 className="min-w-0 flex-1 text-[10px] font-semibold uppercase leading-snug tracking-[0.12em] text-muted-foreground/85">
          {datum.title}
        </h3>
      </div>

      <p className="relative z-[1] mt-2 font-data text-[1.35rem] font-semibold leading-none tracking-[-0.02em] text-foreground/95 tabular-nums">
        <span
          key={brandKey}
          className="inline-block motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300"
        >
          {valueStr}
        </span>
      </p>

      <p
        className={cn(
          "relative z-[1] mt-1.5 flex items-center gap-1 font-data text-[11px] font-medium tabular-nums",
          deltaColorClass(datum)
        )}
      >
        <DeltaGlyph d={datum} />
        <span>{formatDeltaLine(datum)}</span>
      </p>

      <div className="relative z-[1] mt-2.5 min-h-0 flex-1">
        <KpiSparkChart
          data={datum.spark}
          color={accent.stroke}
          colorMuted={accent.lineGlow}
          metricId={datum.id}
          animationKey={`${brandKey}-${datum.id}-main`}
          valueKind={datum.valueKind}
        />
      </div>

      <div className="relative z-[1] mt-2 space-y-1.5">
        <div className="flex items-baseline justify-between gap-2 text-[10px] text-muted-foreground/90">
          <span>
            Plan:{" "}
            <span className="font-data text-foreground/88">{planStr}</span>
          </span>
          <span className="shrink-0 font-data tabular-nums text-foreground/80">
            {completionDisplay}% of plan
          </span>
        </div>
        <div className="h-[3px] overflow-hidden rounded-full bg-white/[0.06] ring-1 ring-white/[0.04]">
          <div
            className="h-full rounded-full transition-[width] duration-700 ease-out"
            style={{
              width: `${barWidth}%`,
              background: accent.bar,
              boxShadow: `0 0 12px ${accent.lineGlow}`,
            }}
          />
        </div>
        <p className="line-clamp-2 text-[9.5px] leading-relaxed text-muted-foreground/70">
          {datum.footer}
        </p>
      </div>
    </article>
  );
}
