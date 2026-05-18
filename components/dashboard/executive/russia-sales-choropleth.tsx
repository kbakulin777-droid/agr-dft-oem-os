"use client";

import { geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { cn } from "@/lib/utils";
import {
  buildRegionStatsMap,
  fillForIntensity,
  formatLocaleInt,
  formatSignedPct,
  MAP_SPOTLIGHT_GEO,
  METRIC_LABELS,
  metricValue,
  TOP_REGION_ROWS,
  type ChoroplethMetric,
  type RegionSalesStats,
} from "@/lib/russia-sales-map-data";
import { regionDisplayNameEn } from "@/lib/russia-region-display-en";

type RegionFeature = Feature<Geometry, { region: string }>;

const GEO_URL = "/geo/russia-adm1-simplified.json";

export function RussiaSalesChoropleth() {
  const { brand } = useDashboardFilters();
  const wrapRef = useRef<HTMLDivElement>(null);
  const mapAreaRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 640, h: 400 });
  const [fc, setFc] = useState<FeatureCollection | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [metric, setMetric] = useState<ChoroplethMetric>("sales");
  const [hoverRegion, setHoverRegion] = useState<string | null>(null);
  const [listHover, setListHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{
    region: string;
    left: number;
    top: number;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(GEO_URL);
        if (!res.ok) throw new Error(`${res.status}`);
        const data = (await res.json()) as FeatureCollection;
        if (!cancelled) {
          setFc(data);
          setLoadError(null);
        }
      } catch {
        if (!cancelled) {
          setLoadError("Unable to load map geodata.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useLayoutEffect(() => {
    const el = mapAreaRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const narrow = r.width < 640;
      const w = Math.max(narrow ? 240 : 280, Math.floor(r.width));
      const h = Math.max(narrow ? 220 : 300, Math.floor(r.height));
      setSize({ w, h });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fc]);

  const regionNames = useMemo(() => {
    if (!fc) return [];
    return (fc.features as RegionFeature[])
      .map((f) => f.properties?.region)
      .filter((n): n is string => Boolean(n));
  }, [fc]);

  const statsMap = useMemo(
    () =>
      regionNames.length ? buildRegionStatsMap(regionNames, brand) : new Map(),
    [regionNames, brand]
  );

  const metricRange = useMemo(() => {
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;
    for (const s of statsMap.values()) {
      const v = metricValue(s, metric);
      min = Math.min(min, v);
      max = Math.max(max, v);
    }
    if (!Number.isFinite(min) || !Number.isFinite(max) || min === max) {
      return { min: 0, max: 1 };
    }
    return { min, max };
  }, [statsMap, metric]);

  const projection = useMemo(() => {
    if (!fc) return null;
    const pad = 10;
    const p = geoMercator();
    p.fitExtent(
      [
        [pad, pad],
        [size.w - pad, size.h - pad],
      ],
      fc as Parameters<typeof p.fitExtent>[1]
    );
    return p;
  }, [fc, size.w, size.h]);

  const pathGen = useMemo(
    () => (projection ? geoPath(projection) : null),
    [projection]
  );

  const paths = useMemo(() => {
    if (!fc || !pathGen) return [];
    return (fc.features as RegionFeature[]).map((feature) => {
      const region = feature.properties.region;
      const d = pathGen(feature) ?? "";
      return { region, d };
    });
  }, [fc, pathGen]);

  const highlightKey = listHover ?? hoverRegion;

  const moveTooltip = useCallback(
    (e: React.MouseEvent, region: string) => {
      const root = wrapRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const tw = 220;
      const pad = 8;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rootW = rect.width;
      const left = Math.min(
        Math.max(x + 14, pad + tw / 2),
        Math.max(pad + tw / 2, rootW - pad - tw / 2)
      );
      const top = Math.max(y - 10, pad);
      setTooltip({ region, left, top });
    },
    []
  );

  return (
    <div ref={wrapRef} className="relative min-w-0">
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {(Object.keys(METRIC_LABELS) as ChoroplethMetric[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMetric(m)}
            className={cn(
              "min-h-9 rounded-full border px-3 py-2 text-[10px] font-medium tracking-wide transition-colors md:min-h-0 md:px-2.5 md:py-1",
              metric === m
                ? "border-cyan-400/35 bg-cyan-500/10 text-cyan-100"
                : "border-border/50 bg-black/20 text-muted-foreground hover:border-white/15 hover:text-foreground/90"
            )}
          >
            {METRIC_LABELS[m]}
          </button>
        ))}
      </div>

      <div className="grid min-h-0 gap-4 sm:gap-5 lg:grid-cols-[7fr_3fr] lg:gap-6">
        <div
          ref={mapAreaRef}
          className="relative min-h-[240px] overflow-hidden rounded-lg border border-border/35 bg-gradient-to-b from-[#0c1018] via-[#0a0d12] to-[#080b10] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] md:min-h-[360px] lg:min-h-[420px]"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 0%, rgba(120,200,255,0.5), transparent 55%)",
            }}
          />
          {loadError ? (
            <div className="flex h-full min-h-[200px] items-center justify-center px-4 text-center text-[12px] text-muted-foreground md:min-h-[280px]">
              {loadError}
            </div>
          ) : !fc || !pathGen ? (
            <div className="flex h-full min-h-[200px] items-center justify-center text-[11px] text-muted-foreground md:min-h-[280px]">
              Loading map…
            </div>
          ) : (
            <svg
              width="100%"
              height="100%"
              viewBox={`0 0 ${size.w} ${size.h}`}
              className="relative z-[1] block h-[min(38vh,300px)] w-full touch-manipulation sm:h-[min(44vh,380px)] lg:h-[min(52vh,440px)]"
              role="img"
              aria-label="Sales intensity map by Russian region"
              onMouseLeave={() => {
                setHoverRegion(null);
                setTooltip(null);
              }}
            >
              <defs>
                <filter id="region-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="1.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <g>
                {paths.map(({ region, d }) => {
                  const stats = statsMap.get(region);
                  const v = stats ? metricValue(stats, metric) : 0;
                  const t =
                    (v - metricRange.min) / (metricRange.max - metricRange.min || 1);
                  const hovered = highlightKey === region;
                  const isSelected = selected === region;
                  const spotlight = MAP_SPOTLIGHT_GEO.has(region);
                  const fill = stats
                    ? fillForIntensity(t, {
                        spotlight,
                        selected: isSelected,
                        hovered,
                      })
                    : "rgb(30,40,52)";

                  return (
                    <path
                      key={region}
                      d={d}
                      data-region={region}
                      fill={fill}
                      stroke={
                        isSelected
                          ? "rgba(120, 220, 255, 0.55)"
                          : hovered
                            ? "rgba(160, 230, 255, 0.35)"
                            : "rgba(255,255,255,0.07)"
                      }
                      strokeWidth={isSelected ? 1.35 : hovered ? 1 : 0.45}
                      className="cursor-pointer transition-[fill,stroke,stroke-width,filter] duration-300 ease-out"
                      style={{
                        filter:
                          spotlight && t > 0.55 ? "url(#region-glow)" : undefined,
                      }}
                      onMouseEnter={(e) => {
                        setHoverRegion(region);
                        moveTooltip(e, region);
                      }}
                      onMouseMove={(e) => moveTooltip(e, region)}
                      onClick={() =>
                        setSelected((prev) => (prev === region ? null : region))
                      }
                    />
                  );
                })}
              </g>
            </svg>
          )}

          {tooltip && statsMap.get(tooltip.region) ? (
            <div
              className="pointer-events-none absolute z-20 w-[220px] rounded-md border border-border/50 bg-[#0b1018]/95 px-3 py-2.5 text-[11px] shadow-xl backdrop-blur-sm"
              style={{
                left: tooltip.left,
                top: tooltip.top,
                transform: "translate(-50%, -100%)",
              }}
            >
              <MapTooltipContent
                region={tooltip.region}
                stats={statsMap.get(tooltip.region)!}
              />
            </div>
          ) : null}
        </div>

        <div className="flex min-h-0 flex-col border-t border-border/25 pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
          <p className="mb-2 text-[11px] font-semibold tracking-wide text-muted-foreground">
            Top regions
          </p>
          <ul className="min-h-0 flex-1 space-y-1 overflow-auto pr-0.5">
            {TOP_REGION_ROWS.map((row) => {
              const stats = statsMap.get(row.geoName);
              const active = highlightKey === row.geoName || selected === row.geoName;
              return (
                <li key={row.geoName}>
                  <button
                    type="button"
                    className={cn(
                      "flex w-full min-h-11 items-center gap-2 rounded-md border px-2 py-2.5 text-left transition-colors md:min-h-0 md:py-1.5",
                      active
                        ? "border-cyan-400/30 bg-cyan-500/5"
                        : "border-transparent hover:border-border/40 hover:bg-white/[0.03]"
                    )}
                    onMouseEnter={() => setListHover(row.geoName)}
                    onMouseLeave={() => setListHover(null)}
                    onFocus={() => setListHover(row.geoName)}
                    onBlur={() => setListHover(null)}
                    onClick={() =>
                      setSelected((prev) =>
                        prev === row.geoName ? null : row.geoName
                      )
                    }
                  >
                    <span className="w-4 shrink-0 text-[10px] font-mono text-muted-foreground">
                      {row.rank}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-foreground/95">
                      {row.listLabel}
                    </span>
                    {stats ? (
                      <span className="shrink-0 text-right">
                        <span className="block font-mono text-[11px] text-foreground/95">
                          {formatLocaleInt(stats.sales)}
                        </span>
                        <span className="block text-[10px] text-muted-foreground">
                          {stats.sharePct.toFixed(1)}% ·{" "}
                          <span
                            className={
                              stats.mom >= 0 ? "text-emerald-400/90" : "text-rose-400/90"
                            }
                          >
                            {formatSignedPct(stats.mom)}
                          </span>
                        </span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-muted-foreground">—</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-4 space-y-2 border-t border-border/25 pt-3">
        <div className="flex items-center justify-between gap-3 text-[10px] text-muted-foreground">
          <span>Low · {METRIC_LABELS[metric]}</span>
          <span>High</span>
        </div>
        <div
          className="h-2 w-full rounded-full border border-border/30"
          style={{
            background:
              "linear-gradient(90deg, rgb(26,38,52) 0%, rgb(42,92,108) 32%, rgb(72,168,156) 72%, rgb(232,197,71) 100%)",
          }}
        />
        <p className="text-[10px] leading-snug text-muted-foreground/90">
          Source: public market intelligence + platform analytics
        </p>
      </div>
    </div>
  );
}

function MapTooltipContent({
  region,
  stats,
}: {
  region: string;
  stats: RegionSalesStats;
}) {
  return (
    <>
      <p className="mb-1.5 border-b border-border/30 pb-1 text-[12px] font-semibold text-foreground">
        {regionDisplayNameEn(region)}
      </p>
      <dl className="space-y-1 text-[10px]">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Sales</dt>
          <dd className="font-mono text-foreground/95">
            {formatLocaleInt(stats.sales)} vehicles
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Finance share</dt>
          <dd className="font-mono text-foreground/95">{stats.creditPct}%</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Dealer coverage</dt>
          <dd className="font-mono text-foreground/95">{stats.dealerCov}%</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Sales mix</dt>
          <dd className="font-mono text-foreground/95">
            {stats.sharePct.toFixed(1)}%
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">MoM</dt>
          <dd
            className={cn(
              "font-mono",
              stats.mom >= 0 ? "text-emerald-300" : "text-rose-300"
            )}
          >
            {formatSignedPct(stats.mom)}
          </dd>
        </div>
      </dl>
    </>
  );
}
