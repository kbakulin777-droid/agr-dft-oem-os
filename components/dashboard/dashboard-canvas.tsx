"use client";

import { AiRecommendationsPlaceholder } from "@/components/dashboard/ai-recommendations-placeholder";
import { DealerWarehouseModule } from "@/components/dashboard/dealer-warehouse-module";
import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { ExecutiveOverview } from "@/components/dashboard/executive-overview";
import { MarketingModule } from "@/components/dashboard/marketing-module";
import { O2oOnlineOfflineModule } from "@/components/dashboard/o2o-online-offline-module";

export function DashboardCanvas() {
  const { activeModule } = useDashboardFilters();

  if (activeModule === "ai") {
    return <AiRecommendationsPlaceholder />;
  }

  if (activeModule === "warehouse") {
    return <DealerWarehouseModule />;
  }

  if (activeModule === "marketing") {
    return <MarketingModule />;
  }

  if (activeModule === "funnel") {
    return <O2oOnlineOfflineModule />;
  }

  return <ExecutiveOverview />;
}
