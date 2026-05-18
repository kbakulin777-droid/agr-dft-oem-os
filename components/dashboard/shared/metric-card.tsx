"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { Sparkline } from "./sparkline";

type MetricCardProps = {
  label: string;
  value: string;
  delta: string;
  deltaPositive?: boolean;
  planLabel: string;
  planValue: string;
  sparkData: number[];
  sparkColor?: string;
  className?: string;
};

export function MetricCard({
  label,
  value,
  delta,
  deltaPositive = true,
  planLabel,
  planValue,
  sparkData,
  sparkColor = "rgb(96, 165, 250)",
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border/60 bg-card/90 p-4 transition-all duration-200 hover:-translate-y-px hover:border-white/12 hover:bg-card hover:shadow-[0_8px_32px_-12px_rgba(0,0,0,0.65)]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <Sparkline data={sparkData} color={sparkColor} className="h-7 w-[72px] opacity-80" />
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <span
          className={cn(
            "inline-flex items-center gap-0.5 font-mono text-[11px]",
            deltaPositive ? "text-emerald-400" : "text-rose-400"
          )}
        >
          {deltaPositive ? (
            <ArrowUpRight className="size-3" />
          ) : (
            <ArrowDownRight className="size-3" />
          )}
          {delta}
        </span>
        <span className="text-border">·</span>
        <span>
          {planLabel}: <span className="font-mono text-foreground/90">{planValue}</span>
        </span>
      </div>
    </div>
  );
}

