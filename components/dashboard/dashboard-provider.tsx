"use client";

/**
 * Global dashboard filters (period, region, active module).
 * Brand selection for the KPI prototype is currently local to `ExecutiveOverview`.
 */
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  type BrandId,
  type DateRangeId,
  type RegionId,
} from "@/lib/brands";
import type { DashboardNavId } from "@/lib/dashboard-nav";

type DashboardFiltersContextValue = {
  brand: BrandId;
  setBrand: (brand: BrandId) => void;
  /** Alias for `brand` — global OEM filter in the UI. */
  selectedBrand: BrandId;
  setSelectedBrand: (brand: BrandId) => void;
  region: RegionId;
  setRegion: (region: RegionId) => void;
  dateRange: DateRangeId;
  setDateRange: (range: DateRangeId) => void;
  activeModule: DashboardNavId;
  setActiveModule: (id: DashboardNavId) => void;
};

const DashboardFiltersContext =
  createContext<DashboardFiltersContextValue | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [brand, setBrand] = useState<BrandId>("all");
  const [region, setRegion] = useState<RegionId>("all");
  const [dateRange, setDateRange] = useState<DateRangeId>("may-2026");
  const [activeModule, setActiveModule] = useState<DashboardNavId>("executive");

  const value = useMemo(
    () => ({
      brand,
      setBrand,
      selectedBrand: brand,
      setSelectedBrand: setBrand,
      region,
      setRegion,
      dateRange,
      setDateRange,
      activeModule,
      setActiveModule,
    }),
    [brand, region, dateRange, activeModule]
  );

  return (
    <DashboardFiltersContext.Provider value={value}>
      {children}
    </DashboardFiltersContext.Provider>
  );
}

export function useDashboardFilters() {
  const ctx = useContext(DashboardFiltersContext);
  if (!ctx) {
    throw new Error("useDashboardFilters must be used within DashboardProvider");
  }
  return ctx;
}
