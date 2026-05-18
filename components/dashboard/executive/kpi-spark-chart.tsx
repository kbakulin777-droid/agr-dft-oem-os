"use client";

import { useId, useMemo } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ExecutiveKpiDatum, KpiMetricId } from "@/lib/kpi-brand-datasets";

import { formatSparkTick } from "./kpi-formatters";

type Point = { i: number; v: number };

type KpiSparkChartProps = {
  data: number[];
  color: string;
  colorMuted: string;
  metricId: KpiMetricId;
  animationKey: string;
  valueKind?: ExecutiveKpiDatum["valueKind"];
};

function CustomTooltip({
  active,
  payload,
  metricId,
  color,
  valueKind,
}: {
  active?: boolean;
  payload?: { payload: Point }[];
  metricId: KpiMetricId;
  color: string;
  valueKind?: ExecutiveKpiDatum["valueKind"];
}) {
  if (!active || !payload?.length) return null;
  const v = payload[0].payload.v;
  const week = payload[0].payload.i + 1;
  return (
    <div
      className="rounded-md border border-white/10 px-2 py-1.5 text-[10px] shadow-xl backdrop-blur-md"
      style={{
        background: "oklch(0.14 0.015 250 / 0.92)",
        color: "oklch(0.92 0.01 250)",
      }}
    >
      <p className="font-medium text-muted-foreground">Week {week}</p>
      <p className="font-data mt-0.5 tabular-nums" style={{ color }}>
        {formatSparkTick(metricId, v, valueKind)}
      </p>
    </div>
  );
}

export function KpiSparkChart({
  data,
  color,
  colorMuted,
  metricId,
  animationKey,
  valueKind,
}: KpiSparkChartProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `kpi-spark-fill-${rawId}`;
  const glowId = `kpi-spark-glow-${rawId}`;

  const chartData = useMemo<Point[]>(
    () => data.map((v, i) => ({ i, v })),
    [data]
  );

  const domain = useMemo(() => {
    const values = chartData.map((d) => d.v);
    const lo = Math.min(...values);
    const hi = Math.max(...values);
    const span = hi - lo || Math.abs(hi) * 0.06 || 0.4;
    const pad = span * 0.14;
    return [lo - pad, hi + pad] as [number, number];
  }, [chartData]);

  return (
    <div className="h-[52px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          key={animationKey}
          data={chartData}
          margin={{ top: 4, right: 2, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.42} />
              <stop offset="55%" stopColor={color} stopOpacity={0.12} />
              <stop offset="100%" stopColor={colorMuted} stopOpacity={0} />
            </linearGradient>
            <filter
              id={glowId}
              x="-20%"
              y="-40%"
              width="140%"
              height="180%"
              filterUnits="objectBoundingBox"
            >
              <feGaussianBlur stdDeviation="1.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <XAxis dataKey="i" hide />
          <YAxis domain={domain} hide />
          <Tooltip
            content={
              <CustomTooltip
                metricId={metricId}
                color={color}
                valueKind={valueKind}
              />
            }
            cursor={{
              stroke: "oklch(0.55 0.02 250 / 0.35)",
              strokeWidth: 1,
            }}
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.75}
            fill={`url(#${gradId})`}
            fillOpacity={1}
            isAnimationActive
            animationDuration={520}
            animationEasing="ease-out"
            dot={false}
            activeDot={{
              r: 3.5,
              strokeWidth: 0,
              fill: color,
              filter: `url(#${glowId})`,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
