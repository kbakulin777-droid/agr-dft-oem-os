import type { BrandId } from "@/lib/brands";

export type CampaignStatus = "outperforming" | "on_track" | "below_target";
export type CampaignPhase = "active" | "completed";

export type MarketingCampaign = {
  id: string;
  brandId: BrandId;
  brandLabel: string;
  name: string;
  start: string;
  channel: string;
  reachM: number;
  leads: number;
  sales: number;
  romiPct: number;
  status: CampaignStatus;
  phase: CampaignPhase;
};

export const MARKETING_CAMPAIGNS: MarketingCampaign[] = [
  {
    id: "tenet-t7",
    brandId: "tenet",
    brandLabel: "TENET",
    name: "TENET T7 Launch",
    start: "01.05.2026",
    channel: "Digital + marketplace",
    reachM: 12.4,
    leads: 8420,
    sales: 1120,
    romiPct: 163,
    status: "outperforming",
    phase: "active",
  },
  {
    id: "omoda-summer",
    brandId: "omoda",
    brandLabel: "OMODA",
    name: "OMODA Summer Drive",
    start: "14.05.2026",
    channel: "Social + marketplace",
    reachM: 9.8,
    leads: 6900,
    sales: 840,
    romiPct: 141,
    status: "on_track",
    phase: "active",
  },
  {
    id: "jaecoo-urban",
    brandId: "jaecoo",
    brandLabel: "JAECOO",
    name: "JAECOO Urban Weekend",
    start: "20.05.2026",
    channel: "Video + retargeting",
    reachM: 5.7,
    leads: 3120,
    sales: 420,
    romiPct: 118,
    status: "below_target",
    phase: "active",
  },
  {
    id: "solaris-fleet",
    brandId: "solaris",
    brandLabel: "SOLARIS",
    name: "SOLARIS Fleet Program",
    start: "03.05.2026",
    channel: "B2B + dealer CRM",
    reachM: 2.1,
    leads: 1840,
    sales: 310,
    romiPct: 132,
    status: "on_track",
    phase: "completed",
  },
];

export type MarketingCreative = {
  id: string;
  brandId: BrandId;
  model: string;
  campaign: string;
  channel: string;
  ctr: string;
  cpl: string;
  leads: number;
  sales: number;
  romiPct: number;
  /** CSS gradient + silhouette tint */
  gradient: string;
  silhouette: string;
};

export const MARKETING_CREATIVES: MarketingCreative[] = [
  {
    id: "c-tenet-t7",
    brandId: "tenet",
    model: "TENET T7",
    campaign: "TENET T7 Launch",
    channel: "Digital + marketplace",
    ctr: "1.42%",
    cpl: "4,820 ₽",
    leads: 8420,
    sales: 1120,
    romiPct: 163,
    gradient:
      "linear-gradient(135deg, oklch(0.22 0.04 250) 0%, oklch(0.12 0.02 260) 45%, oklch(0.08 0.02 250) 100%)",
    silhouette: "oklch(0.35 0.08 250 / 0.35)",
  },
  {
    id: "c-omoda-c5",
    brandId: "omoda",
    model: "OMODA C5",
    campaign: "OMODA Summer Drive",
    channel: "Social + marketplace",
    ctr: "1.18%",
    cpl: "5,640 ₽",
    leads: 6900,
    sales: 840,
    romiPct: 141,
    gradient:
      "linear-gradient(135deg, oklch(0.24 0.06 30) 0%, oklch(0.14 0.03 260) 50%, oklch(0.09 0.02 250) 100%)",
    silhouette: "oklch(0.42 0.12 35 / 0.32)",
  },
  {
    id: "c-jaecoo-j7",
    brandId: "jaecoo",
    model: "JAECOO J7",
    campaign: "JAECOO Urban Weekend",
    channel: "Video + retargeting",
    ctr: "0.96%",
    cpl: "6,980 ₽",
    leads: 3120,
    sales: 420,
    romiPct: 118,
    gradient:
      "linear-gradient(135deg, oklch(0.2 0.03 200) 0%, oklch(0.12 0.02 250) 55%, oklch(0.07 0.01 250) 100%)",
    silhouette: "oklch(0.38 0.05 200 / 0.35)",
  },
  {
    id: "c-solaris-hs",
    brandId: "solaris",
    model: "SOLARIS HS",
    campaign: "SOLARIS Fleet Program",
    channel: "B2B + dealer CRM",
    ctr: "0.88%",
    cpl: "7,120 ₽",
    leads: 1840,
    sales: 310,
    romiPct: 132,
    gradient:
      "linear-gradient(135deg, oklch(0.22 0.02 145) 0%, oklch(0.13 0.02 250) 50%, oklch(0.08 0.01 250) 100%)",
    silhouette: "oklch(0.4 0.04 145 / 0.3)",
  },
  {
    id: "c-jeland-jl7",
    brandId: "jeland",
    model: "JELAND JL7",
    campaign: "JL7 Digital Sprint",
    channel: "Programmatic + marketplace",
    ctr: "1.05%",
    cpl: "5,290 ₽",
    leads: 2640,
    sales: 380,
    romiPct: 128,
    gradient:
      "linear-gradient(135deg, oklch(0.23 0.05 280) 0%, oklch(0.12 0.03 260) 48%, oklch(0.07 0.02 250) 100%)",
    silhouette: "oklch(0.36 0.1 280 / 0.33)",
  },
];

export type FunnelStage = {
  label: string;
  value: string;
  raw: number;
};

export const MARKETING_FUNNEL: FunnelStage[] = [
  { label: "Impression", value: "42.8M", raw: 42_800_000 },
  { label: "Click", value: "1.9M", raw: 1_900_000 },
  { label: "Lead", value: "38,420", raw: 38_420 },
  { label: "Outbound reach", value: "28,940", raw: 28_940 },
  { label: "Offer", value: "16,200", raw: 16_200 },
  { label: "Showroom visit", value: "8,740", raw: 8_740 },
  { label: "Test drive", value: "5,920", raw: 5_920 },
  { label: "Finance", value: "3,780", raw: 3_780 },
  { label: "Delivery", value: "4,480", raw: 4_480 },
];

export type DealerMarketingRow = {
  holding: string;
  leads: number;
  contacted: number;
  visits: number;
  deliveries: number;
  o2oPct: number;
  cacRub: number;
  nps: number;
  weakLeadToVisit: boolean;
};

export const DEALER_MARKETING_ROWS: DealerMarketingRow[] = [
  {
    holding: "AutoGrand",
    leads: 8420,
    contacted: 7980,
    visits: 2140,
    deliveries: 920,
    o2oPct: 25.4,
    cacRub: 31200,
    nps: 48,
    weakLeadToVisit: false,
  },
  {
    holding: "Premier Auto",
    leads: 6240,
    contacted: 5820,
    visits: 1680,
    deliveries: 710,
    o2oPct: 26.9,
    cacRub: 32800,
    nps: 52,
    weakLeadToVisit: false,
  },
  {
    holding: "Maximum",
    leads: 5180,
    contacted: 4420,
    visits: 680,
    deliveries: 420,
    o2oPct: 13.1,
    cacRub: 38400,
    nps: 31,
    weakLeadToVisit: true,
  },
  {
    holding: "Alliance Motors",
    leads: 4920,
    contacted: 4680,
    visits: 1520,
    deliveries: 580,
    o2oPct: 30.9,
    cacRub: 30100,
    nps: 55,
    weakLeadToVisit: false,
  },
  {
    holding: "Region Auto",
    leads: 3660,
    contacted: 2980,
    visits: 720,
    deliveries: 380,
    o2oPct: 19.7,
    cacRub: 36200,
    nps: 36,
    weakLeadToVisit: true,
  },
];

export type GeoRegionRow = {
  name: string;
  demandIndex: number;
  campaignSales: number;
  o2oPct: number;
};

export const GEO_TOP_REGIONS: GeoRegionRow[] = [
  { name: "Moscow", demandIndex: 112, campaignSales: 1280, o2oPct: 11.2 },
  { name: "Saint Petersburg", demandIndex: 98, campaignSales: 640, o2oPct: 9.4 },
  { name: "Krasnodar Krai", demandIndex: 91, campaignSales: 420, o2oPct: 8.9 },
  { name: "Tatarstan", demandIndex: 86, campaignSales: 310, o2oPct: 8.2 },
  { name: "Samara Oblast", demandIndex: 79, campaignSales: 260, o2oPct: 7.6 },
];

export const AI_MARKETING_INSIGHTS: string[] = [
  "TENET T7 posts a strong CTR, yet Saint Petersburg dealers shed 21% of leads after first contact vs network average.",
  "OMODA C5 converts best among buyers aged 30–39 in Moscow and Krasnodar.",
  "JAECOO Urban Weekend needs budget reallocation from upper-funnel video into retargeting.",
  "SOLARIS Fleet Program draws strong fleet interest but two dealers lag on delivery velocity.",
];
