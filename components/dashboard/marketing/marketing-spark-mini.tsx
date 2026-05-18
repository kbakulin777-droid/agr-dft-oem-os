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

type Point = { i: number; v: number };

function TooltipBody({
  active,
  payload,
  color,
}: {
  active?: boolean;
  payload?: { payload: Point }[];
  color: string;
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
        {v.toLocaleString("en-US", { maximumFractionDigits: 2 })}
      </p>
    </div>
  );
}

export function MarketingSparkMini({
  data,
  stroke,
  strokeMuted,
  animKey,
}: {
  data: number[];
  stroke: string;
  strokeMuted: string;
  animKey: string;
}) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `mkt-spark-${rawId}`;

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
    <div className="h-[44px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          key={animKey}
          data={chartData}
          margin={{ top: 2, right: 0, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke} stopOpacity={0.38} />
              <stop offset="60%" stopColor={stroke} stopOpacity={0.1} />
              <stop offset="100%" stopColor={strokeMuted} stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="i" hide />
          <YAxis domain={domain} hide />
          <Tooltip
            content={<TooltipBody color={stroke} />}
            cursor={{
              stroke: "oklch(0.55 0.02 250 / 0.35)",
              strokeWidth: 1,
            }}
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="v"
            stroke={stroke}
            strokeWidth={1.5}
            fill={`url(#${gradId})`}
            fillOpacity={1}
            isAnimationActive
            animationDuration={480}
            animationEasing="ease-out"
            dot={false}
            activeDot={{ r: 3, strokeWidth: 0, fill: stroke }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
