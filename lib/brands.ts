export type BrandId =
  | "all"
  | "omoda"
  | "tenet"
  | "jaecoo"
  | "solaris"
  | "jeland"
  | "tenet-plus"
  | "esteo";

export type BrandConfig = {
  id: BrandId;
  label: string;
};

export const BRANDS: BrandConfig[] = [
  { id: "all", label: "ALL" },
  { id: "omoda", label: "OMODA" },
  { id: "tenet", label: "TENET" },
  { id: "jaecoo", label: "JAECOO" },
  { id: "solaris", label: "SOLARIS" },
  { id: "jeland", label: "JELAND" },
  { id: "tenet-plus", label: "TENET PLUS" },
  { id: "esteo", label: "ESTEO" },
];

export const REGIONS = [
  { id: "all", label: "All regions" },
  { id: "msk", label: "Moscow & Moscow Oblast" },
  { id: "spb", label: "St. Petersburg & Northwest" },
  { id: "center", label: "Central" },
  { id: "volga", label: "Volga" },
  { id: "south", label: "South" },
  { id: "ural", label: "Urals" },
  { id: "siberia", label: "Siberia" },
  { id: "fareast", label: "Far East" },
] as const;

export type RegionId = (typeof REGIONS)[number]["id"];

export const DATE_RANGES = [
  { id: "may-2026", label: "May 2026" },
  { id: "q2-2026", label: "Q2 2026" },
  { id: "ytd-2026", label: "YTD 2026" },
] as const;

export type DateRangeId = (typeof DATE_RANGES)[number]["id"];
