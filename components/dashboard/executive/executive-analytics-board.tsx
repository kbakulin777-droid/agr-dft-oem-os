"use client";

import { useMemo, useState } from "react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { useAnimatedScalar } from "@/hooks/use-animated-scalar";
import {
  completionPct,
  formatPlanCell,
  getExecutiveAnalyticsBoardData,
  type ExecutiveAnalyticsBoardData,
  type PlanFactKind,
  type PlanFactTableRow,
} from "@/lib/executive-analytics-board-datasets";
import { cn } from "@/lib/utils";

const STRUCTURE_TABS = [
  { id: "customer" as const, label: "By customer type" },
  { id: "model" as const, label: "By model" },
  { id: "region" as const, label: "By region" },
];

type StructureTabId = (typeof STRUCTURE_TABS)[number]["id"];

const boardShell =
  "rounded-[10px] border border-blue-500/[0.12] bg-[radial-gradient(100%_120%_at_50%_0%,rgba(59,130,246,0.07),transparent_52%),linear-gradient(165deg,rgba(255,255,255,0.035)_0%,rgba(9,11,14,0.92)_42%,rgba(6,8,11,0.98)_100%)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.045),0_1px_0_0_rgba(0,0,0,0.35)]";

function AnimatedMetric({
  value,
  revision,
  kind,
}: {
  value: number;
  revision: string;
  kind: PlanFactKind;
}) {
  const v = useAnimatedScalar(value, revision, 620);
  return (
    <span className="font-mono text-[11px] tabular-nums text-zinc-200/95">
      {formatPlanCell(kind, v)}
    </span>
  );
}

function CompletionBar({
  row,
  revision,
}: {
  row: PlanFactTableRow;
  revision: string;
}) {
  const target = completionPct(row);
  const w = useAnimatedScalar(target, revision, 720);
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <div className="relative h-2 min-w-0 flex-1 overflow-hidden rounded-sm bg-black/35 ring-1 ring-inset ring-white/[0.06]">
        <div
          className="h-full rounded-sm bg-gradient-to-r from-blue-700/90 via-blue-500/95 to-sky-400/90 shadow-[0_0_16px_rgba(59,130,246,0.42)]"
          style={{ width: `${Math.min(100, w)}%` }}
        />
      </div>
      <span className="w-9 shrink-0 text-right font-mono text-[10px] tabular-nums text-zinc-300">
        {Math.round(w)}%
      </span>
    </div>
  );
}

function DonutTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name: string; value: number; payload: { fill: string } }[];
}) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className="rounded-md border border-white/[0.1] bg-zinc-950/96 px-2.5 py-1.5 text-[10px] shadow-lg">
      <p className="font-medium text-zinc-400">{p.name}</p>
      <p className="mt-0.5 font-mono text-[11px] text-zinc-100">
        {p.value.toFixed(1)}%
      </p>
    </div>
  );
}

function PlanFactCard({
  data,
  revision,
}: {
  data: ExecutiveAnalyticsBoardData;
  revision: string;
}) {
  const gridTemplate =
    "grid-cols-[minmax(6.5rem,1.2fr)_minmax(4rem,0.78fr)_minmax(4rem,0.78fr)_minmax(4rem,0.78fr)_minmax(7rem,1fr)]";

  return (
    <div
      className={cn(
        "flex min-h-[300px] flex-col p-3 sm:p-4 lg:min-h-[432px]",
        boardShell
      )}
    >
      <div className="border-b border-white/[0.06] pb-3">
        <h2 className="text-[13px] font-semibold tracking-tight text-zinc-100">
          Plan vs actual vs forecast
        </h2>
        <p className="mt-0.5 text-[10.5px] leading-snug text-zinc-500">
          Plan trajectory: forecast and actuals across core OEM workstreams
        </p>
      </div>

      <div className="mt-3 min-h-0 flex-1 overflow-x-auto overflow-y-auto">
        <div className="min-w-[520px]">
          <div
            className={cn(
              "grid items-center gap-x-2 gap-y-0 border-b border-white/[0.05] pb-2 text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-500",
              gridTemplate
            )}
          >
          <span className="pl-0.5">Metric</span>
          <span className="text-right">Plan</span>
          <span className="text-right">Actual</span>
          <span className="text-right">Forecast</span>
          <span className="pl-1">Attainment</span>
        </div>

        <div className="divide-y divide-white/[0.05]">
          {data.planRows.map((row) => (
            <div
              key={row.id}
              className={cn(
                "grid items-center gap-x-2 gap-y-2 py-2.5 text-[11px] transition-colors hover:bg-white/[0.02]",
                gridTemplate
              )}
            >
              <span className="pl-0.5 text-[11px] font-medium leading-tight text-zinc-200/95">
                {row.label}
              </span>
              <div className="text-right">
                <AnimatedMetric value={row.plan} revision={revision} kind={row.kind} />
              </div>
              <div className="text-right">
                <AnimatedMetric value={row.fact} revision={revision} kind={row.kind} />
              </div>
              <div className="text-right">
                <AnimatedMetric
                  value={row.forecast}
                  revision={revision}
                  kind={row.kind}
                />
              </div>
              <div className="pl-1 pr-0.5">
                <CompletionBar row={row} revision={revision} />
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}

function SalesStructureCard({
  data,
  revision,
}: {
  data: ExecutiveAnalyticsBoardData;
  revision: string;
}) {
  const [tab, setTab] = useState<StructureTabId>("customer");
  const center = useAnimatedScalar(data.donutCenterTotal, revision, 640);

  const pieData = useMemo(
    () => data.donutSlices.map((d) => ({ ...d })),
    [data.donutSlices]
  );

  return (
    <div
      className={cn(
        "flex min-h-[320px] flex-col p-3 sm:p-4 lg:min-h-[432px]",
        boardShell
      )}
    >
      <div className="flex flex-col gap-3 border-b border-white/[0.06] pb-3 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
        <div className="min-w-0">
          <h2 className="text-[13px] font-semibold tracking-tight text-zinc-100">
            Sales mix
          </h2>
          <p className="mt-0.5 text-[10.5px] text-zinc-500">Segments and geography</p>
        </div>
        <div className="flex min-w-0 flex-1 flex-wrap gap-1 rounded-md border border-white/[0.08] bg-black/25 p-0.5 sm:flex-initial sm:justify-end">
          {STRUCTURE_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "min-h-9 flex-1 rounded-[6px] px-2 py-2 text-[10px] font-medium transition-colors sm:min-h-0 sm:flex-none sm:px-2 sm:py-1",
                tab === t.id
                  ? "bg-blue-500/[0.14] text-zinc-100 shadow-[inset_0_-1px_0_0_rgba(59,130,246,0.55)]"
                  : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 min-h-0 flex-1">
        {tab === "customer" && (
          <div className="flex flex-col gap-4 md:h-[240px] md:min-h-[220px] md:flex-row md:gap-3">
            <div className="relative mx-auto h-[200px] w-full max-w-[280px] min-w-0 md:mx-0 md:h-full md:max-w-none md:flex-[1.05]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
                  <Pie
                    dataKey="value"
                    data={pieData}
                    innerRadius="58%"
                    outerRadius="82%"
                    paddingAngle={1.4}
                    stroke="rgba(10,12,16,0.95)"
                    strokeWidth={2}
                    animationDuration={650}
                    animationEasing="ease-out"
                    isAnimationActive
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} className="outline-none" />
                    ))}
                  </Pie>
                  <Tooltip content={<DonutTooltip />} cursor={false} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                    Deals
                  </p>
                  <p className="font-mono text-[19px] font-semibold leading-none tracking-tight text-zinc-100">
                    {Math.round(center).toLocaleString("en-US")}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col justify-center gap-3 border-t border-white/[0.06] pt-3 md:w-[44%] md:border-l md:border-t-0 md:pl-3 md:pt-0">
              <div>
                <p className="text-[9px] font-medium uppercase tracking-wide text-zinc-500">
                  Corp. / retail
                </p>
                <ul className="mt-1.5 space-y-1.5">
                  <li className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="flex min-w-0 items-center gap-1.5 text-zinc-400">
                      <span
                        className="size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: data.donutSlices[0]?.fill }}
                      />
                      <span className="truncate">Corporate</span>
                    </span>
                    <span className="font-mono text-zinc-200">{data.legalPct}%</span>
                  </li>
                  <li className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="flex min-w-0 items-center gap-1.5 text-zinc-400">
                      <span className="size-2 shrink-0 rounded-full bg-zinc-600" />
                      <span className="truncate">Retail</span>
                    </span>
                    <span className="font-mono text-zinc-200">{100 - data.legalPct}%</span>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[9px] font-medium uppercase tracking-wide text-zinc-500">
                  Retail: payment mix
                </p>
                <ul className="mt-1.5 space-y-1.5">
                  {data.physLegend.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-2 text-[11px] transition-colors hover:text-zinc-100"
                    >
                      <span className="flex min-w-0 items-center gap-1.5 text-zinc-400">
                        <span
                          className="size-2 shrink-0 rounded-full"
                          style={{ backgroundColor: item.fill }}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="font-mono text-zinc-200">{item.pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === "model" && (
          <div className="space-y-2 pr-0.5">
            <p className="text-[10px] text-zinc-500">Top models · share of sample</p>
            <div className="space-y-1">
              {data.modelTabRows.map((row) => (
                <div
                  key={row.model}
                  className="flex items-center justify-between gap-2 rounded-md border border-transparent px-2 py-1.5 text-[11px] transition-colors hover:border-white/[0.06] hover:bg-white/[0.03]"
                >
                  <span className="min-w-0 truncate font-medium text-zinc-200">
                    {row.model}
                  </span>
                  <span className="shrink-0 font-mono text-zinc-300">
                    {row.sales.toLocaleString("en-US")}{" "}
                    <span className="text-zinc-500">· {row.share}%</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "region" && (
          <div className="space-y-2.5 pr-0.5 pt-1">
            {data.regionTabRows.map((r) => (
              <div key={r.region} className="group space-y-1">
                <div className="flex justify-between gap-2 text-[11px]">
                  <span className="truncate text-zinc-400 transition-colors group-hover:text-zinc-200">
                    {r.region}
                  </span>
                  <span className="shrink-0 font-mono text-zinc-200">
                    {r.sales.toLocaleString("en-US")}{" "}
                    <span className="text-zinc-500">{r.share.toFixed(1)}%</span>
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-sm bg-black/35 ring-1 ring-inset ring-white/[0.05]">
                  <div
                    className="h-full rounded-sm bg-gradient-to-r from-cyan-700/80 to-sky-500/85 transition-all group-hover:from-cyan-600 group-hover:to-sky-400"
                    style={{ width: `${Math.min(100, r.share * 3)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TopModelRow({
  row,
  revision,
}: {
  row: { rank: number; name: string; sales: number };
  revision: string;
}) {
  const sales = useAnimatedScalar(row.sales, revision, 600);
  return (
    <li className="flex items-center gap-3 rounded-md border border-transparent px-2 py-2 text-[11px] transition-colors hover:border-white/[0.06] hover:bg-white/[0.03]">
      <span className="w-4 shrink-0 text-right font-mono text-[10px] text-zinc-500">
        {row.rank}
      </span>
      <span className="min-w-0 flex-1 truncate font-medium text-zinc-200/95">
        {row.name}
      </span>
      <span className="shrink-0 font-mono tabular-nums text-zinc-200">
        {Math.round(sales).toLocaleString("en-US")}
      </span>
    </li>
  );
}

function TopModelsCard({
  data,
  revision,
}: {
  data: ExecutiveAnalyticsBoardData;
  revision: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[300px] flex-col p-3 sm:p-4 lg:min-h-[432px]",
        boardShell
      )}
    >
      <div className="border-b border-white/[0.06] pb-3">
        <h2 className="text-[13px] font-semibold tracking-tight text-zinc-100">
          Top 5 models by retail sales
        </h2>
        <p className="mt-0.5 text-[10.5px] text-zinc-500">May 2026 · units</p>
      </div>

      <ul className="mt-3 flex-1 space-y-0.5">
        {data.topModels.map((row) => (
          <TopModelRow key={row.name} row={row} revision={revision} />
        ))}
      </ul>

      <button
        type="button"
        className="mt-4 w-full rounded-md border border-white/[0.1] bg-black/30 py-2.5 text-[11px] font-medium text-zinc-300 transition-colors hover:border-blue-500/35 hover:bg-blue-500/[0.07] hover:text-zinc-100"
      >
        View all models
      </button>
    </div>
  );
}

export function ExecutiveAnalyticsBoard() {
  const { brand } = useDashboardFilters();
  const revision = brand;
  const data = useMemo(() => getExecutiveAnalyticsBoardData(brand), [brand]);

  return (
    <section
      aria-label="Analytics row: plan, sales mix, top models"
      className="rounded-[12px] border border-white/[0.07] bg-gradient-to-b from-[#12141a] via-[#0f1116] to-[#0c0e12] p-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:p-3"
    >
      <div
        key={revision}
        className="grid min-h-0 grid-cols-1 items-stretch gap-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300 lg:grid-cols-[2.2fr_1fr_1fr] lg:gap-4"
      >
        <PlanFactCard data={data} revision={revision} />
        <SalesStructureCard key={revision} data={data} revision={revision} />
        <TopModelsCard data={data} revision={revision} />
      </div>
    </section>
  );
}
