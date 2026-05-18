import type { BrandId } from "@/lib/brands";

/** Mock O2O metrics per OEM brand (desktop executive prototype). */
export type O2oOnlineOfflineRow = {
  offers: number;
  contacted: number;
  visits: number;
  sales: number;
  planDeltaPct: number;
  gmvBillions: number;
  creditSharePct: number;
  avgDaysOfferToDelivery: number;
};

export const O2O_ONLINE_OFFLINE_BY_BRAND: Record<BrandId, O2oOnlineOfflineRow> =
  {
    all: {
      offers: 184_200,
      contacted: 112_400,
      visits: 48_700,
      sales: 25_398,
      planDeltaPct: 18,
      gmvBillions: 7.4,
      creditSharePct: 61,
      avgDaysOfferToDelivery: 34,
    },
    omoda: {
      offers: 58_200,
      contacted: 34_900,
      visits: 15_100,
      sales: 8_120,
      planDeltaPct: 19,
      gmvBillions: 2.4,
      creditSharePct: 59,
      avgDaysOfferToDelivery: 32,
    },
    tenet: {
      offers: 47_200,
      contacted: 30_100,
      visits: 13_600,
      sales: 7_420,
      planDeltaPct: 17,
      gmvBillions: 2.2,
      creditSharePct: 58,
      avgDaysOfferToDelivery: 31,
    },
    jaecoo: {
      offers: 32_400,
      contacted: 19_800,
      visits: 8_400,
      sales: 4_320,
      planDeltaPct: 15,
      gmvBillions: 1.3,
      creditSharePct: 62,
      avgDaysOfferToDelivery: 35,
    },
    solaris: {
      offers: 22_400,
      contacted: 13_200,
      visits: 5_400,
      sales: 2_610,
      planDeltaPct: 13,
      gmvBillions: 0.8,
      creditSharePct: 57,
      avgDaysOfferToDelivery: 37,
    },
    jeland: {
      offers: 12_800,
      contacted: 7_100,
      visits: 3_100,
      sales: 1_460,
      planDeltaPct: 12,
      gmvBillions: 0.4,
      creditSharePct: 56,
      avgDaysOfferToDelivery: 39,
    },
    "tenet-plus": {
      offers: 7_600,
      contacted: 5_100,
      visits: 2_200,
      sales: 1_080,
      planDeltaPct: 22,
      gmvBillions: 0.3,
      creditSharePct: 64,
      avgDaysOfferToDelivery: 29,
    },
    esteo: {
      offers: 3_600,
      contacted: 2_200,
      visits: 900,
      sales: 388,
      planDeltaPct: 10,
      gmvBillions: 0.1,
      creditSharePct: 52,
      avgDaysOfferToDelivery: 42,
    },
  };

export function formatDashboardInt(value: number): string {
  return Math.round(value).toLocaleString("en-US");
}

export function stageConversionPct(
  numerator: number,
  denominator: number
): number {
  if (!denominator) return 0;
  return Math.round((100 * numerator) / denominator);
}
