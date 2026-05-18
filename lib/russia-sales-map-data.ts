import type { BrandId } from "./brands";
import { getExecutiveBrandSlice } from "./executive-brand-data";

export type ChoroplethMetric =
  | "sales"
  | "credit"
  | "dealers"
  | "subsidies"
  | "o2o";

export const METRIC_LABELS: Record<ChoroplethMetric, string> = {
  sales: "Sales",
  credit: "Finance share",
  dealers: "Dealer coverage",
  subsidies: "Subsidies",
  o2o: "O2O conversion",
};

export type RegionSalesStats = {
  sales: number;
  creditPct: number;
  dealerCov: number;
  subsidiesMln: number;
  o2oConv: number;
  sharePct: number;
  mom: number;
};

export type TopRegionRow = {
  rank: number;
  /** Short label in the ranked list */
  listLabel: string;
  /** Must match `Feature.properties.region` from `/geo/russia-adm1-simplified.json` */
  geoName: string;
};

/** Right panel order + map linkage */
export const TOP_REGION_ROWS: TopRegionRow[] = [
  { rank: 1, listLabel: "Moscow", geoName: "Москва" },
  { rank: 2, listLabel: "Moscow Oblast", geoName: "Московская область" },
  { rank: 3, listLabel: "Saint Petersburg", geoName: "Санкт-Петербург" },
  { rank: 4, listLabel: "Krasnodar Krai", geoName: "Краснодарский край" },
  { rank: 5, listLabel: "Tatarstan", geoName: "Республика Татарстан" },
  { rank: 6, listLabel: "Samara Oblast", geoName: "Самарская область" },
  { rank: 7, listLabel: "Bashkortostan", geoName: "Республика Башкортостан" },
  { rank: 8, listLabel: "Nizhny Novgorod Oblast", geoName: "Нижегородская область" },
  { rank: 9, listLabel: "Sverdlovsk Oblast", geoName: "Свердловская область" },
  { rank: 10, listLabel: "Rostov Oblast", geoName: "Ростовская область" },
];

/** Cities / regions that should read as clearly dominant on the map */
export const MAP_SPOTLIGHT_GEO = new Set<string>([
  "Москва",
  "Санкт-Петербург",
  "Краснодарский край",
]);

const TOP_PRESETS: Record<string, RegionSalesStats> = {
  Москва: {
    sales: 1245,
    creditPct: 64,
    dealerCov: 92,
    subsidiesMln: 186,
    o2oConv: 31.2,
    sharePct: 12.9,
    mom: 8.4,
  },
  "Московская область": {
    sales: 1180,
    creditPct: 61,
    dealerCov: 88,
    subsidiesMln: 162,
    o2oConv: 28.4,
    sharePct: 11.6,
    mom: 5.1,
  },
  "Санкт-Петербург": {
    sales: 1024,
    creditPct: 59,
    dealerCov: 86,
    subsidiesMln: 128,
    o2oConv: 29.1,
    sharePct: 9.8,
    mom: 6.7,
  },
  "Краснодарский край": {
    sales: 876,
    creditPct: 57,
    dealerCov: 81,
    subsidiesMln: 96,
    o2oConv: 24.6,
    sharePct: 7.4,
    mom: 9.2,
  },
  "Республика Татарстан": {
    sales: 742,
    creditPct: 55,
    dealerCov: 78,
    subsidiesMln: 84,
    o2oConv: 22.8,
    sharePct: 6.2,
    mom: 4.3,
  },
  "Самарская область": {
    sales: 628,
    creditPct: 52,
    dealerCov: 74,
    subsidiesMln: 71,
    o2oConv: 21.5,
    sharePct: 5.1,
    mom: 3.8,
  },
  "Республика Башкортостан": {
    sales: 604,
    creditPct: 51,
    dealerCov: 72,
    subsidiesMln: 68,
    o2oConv: 20.9,
    sharePct: 4.9,
    mom: 2.9,
  },
  "Нижегородская область": {
    sales: 556,
    creditPct: 50,
    dealerCov: 70,
    subsidiesMln: 59,
    o2oConv: 20.1,
    sharePct: 4.5,
    mom: 3.1,
  },
  "Свердловская область": {
    sales: 538,
    creditPct: 49,
    dealerCov: 69,
    subsidiesMln: 55,
    o2oConv: 19.6,
    sharePct: 4.2,
    mom: 2.4,
  },
  "Ростовская область": {
    sales: 512,
    creditPct: 48,
    dealerCov: 67,
    subsidiesMln: 52,
    o2oConv: 19.2,
    sharePct: 4.0,
    mom: 4.6,
  },
};

function hash32(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick(seed: number, min: number, max: number): number {
  const span = max - min;
  return min + (seed % (span + 1));
}

export function metricValue(stats: RegionSalesStats, metric: ChoroplethMetric): number {
  switch (metric) {
    case "sales":
      return stats.sales;
    case "credit":
      return stats.creditPct;
    case "dealers":
      return stats.dealerCov;
    case "subsidies":
      return stats.subsidiesMln;
    case "o2o":
      return stats.o2oConv;
    default:
      return 0;
  }
}

/** Deterministic mock stats for every federal subject; top markets get fixed anchors. */
export function buildRegionStatsMap(
  regionNames: string[],
  brand: BrandId = "all"
): Map<string, RegionSalesStats> {
  const map = new Map<string, RegionSalesStats>();
  const scale = getExecutiveBrandSlice(brand).choroplethScale;

  for (const name of regionNames) {
    const seed = hash32(name);
    const preset = TOP_PRESETS[name];
    if (preset) {
      map.set(name, scaleRegionStats({ ...preset }, scale));
      continue;
    }

    const sales = pick(seed, 42, 420);
    const creditPct = pick(seed >> 3, 28, 58);
    const dealerCov = pick(seed >> 5, 38, 76);
    const subsidiesMln = pick(seed >> 7, 8, 64);
    const o2oConv = Math.round((12 + (seed % 120) / 10) * 10) / 10;
    const sharePct = Math.round(((sales / 9650) * 100 + Number.EPSILON) * 10) / 10;
    const mom = Math.round((-4 + (seed % 180) / 10) * 10) / 10;

    map.set(
      name,
      scaleRegionStats(
        {
          sales,
          creditPct,
          dealerCov,
          subsidiesMln,
          o2oConv,
          sharePct,
          mom,
        },
        scale
      )
    );
  }

  return map;
}

function scaleRegionStats(
  s: RegionSalesStats,
  scale: number
): RegionSalesStats {
  if (scale === 1) return s;
  return {
    sales: Math.max(8, Math.round(s.sales * scale)),
    creditPct: Math.min(78, Math.max(18, Math.round(s.creditPct * (0.92 + scale * 0.06)))),
    dealerCov: Math.min(94, Math.max(32, Math.round(s.dealerCov * (0.96 + scale * 0.04)))),
    subsidiesMln: Math.max(4, Math.round(s.subsidiesMln * scale)),
    o2oConv: Math.round(Math.min(42, s.o2oConv * (0.9 + scale * 0.08)) * 10) / 10,
    sharePct: Math.round(s.sharePct * scale * 10) / 10,
    mom: Math.round((s.mom + (scale - 1) * 6) * 10) / 10,
  };
}

export function formatLocaleInt(n: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
}

/** @deprecated Use formatLocaleInt */
export const formatRuInt = formatLocaleInt;

export function formatSignedPct(n: number, fraction = 1): string {
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(fraction)}%`;
}

const RGB_LOW: [number, number, number] = [26, 38, 52];
const RGB_MID: [number, number, number] = [42, 92, 108];
const RGB_HIGH: [number, number, number] = [72, 168, 156];
const RGB_TOP: [number, number, number] = [232, 197, 71];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function toRgb(rgb: [number, number, number]): string {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

/** Enterprise-style choropleth fill: t ∈ [0,1]. Spotlight metros pick up warm accent when hot. */
export function fillForIntensity(
  t: number,
  options: { spotlight: boolean; selected: boolean; hovered: boolean }
): string {
  const tt = Math.min(1, Math.max(0, t));
  let rgb: [number, number, number];
  if (tt < 0.45) {
    rgb = lerpRgb(RGB_LOW, RGB_MID, tt / 0.45);
  } else if (tt < 0.82) {
    rgb = lerpRgb(RGB_MID, RGB_HIGH, (tt - 0.45) / 0.37);
  } else {
    rgb = lerpRgb(RGB_HIGH, RGB_TOP, (tt - 0.82) / 0.18);
  }

  if (options.spotlight && tt > 0.52) {
    rgb = lerpRgb(rgb, RGB_TOP, 0.28 + (tt - 0.52) * 0.45);
  }

  if (options.selected) {
    rgb = lerpRgb(rgb, [240, 248, 255], 0.12);
  } else if (options.hovered) {
    rgb = lerpRgb(rgb, [120, 190, 210], 0.18);
  }

  return toRgb(rgb);
}
