"use client";

import { DashboardCanvas } from "@/components/dashboard/dashboard-canvas";
import {
  DashboardProvider,
  useDashboardFilters,
} from "@/components/dashboard/dashboard-provider";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopNav } from "@/components/dashboard/top-nav";
import { cn } from "@/lib/utils";

function DashboardChrome() {
  const { mobileSidebarOpen, setMobileSidebarOpen } = useDashboardFilters();

  return (
    <div className="flex h-[100dvh] max-h-[100dvh] min-h-0 w-full min-w-0 flex-col overflow-hidden bg-background">
      <div className="flex min-h-0 min-w-0 flex-1">
        {mobileSidebarOpen ? (
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px] transition-opacity lg:hidden"
            aria-label="Close navigation"
            onClick={() => setMobileSidebarOpen(false)}
          />
        ) : null}

        <div
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex w-[min(280px,86vw)] shrink-0 shadow-[16px_0_40px_rgba(0,0,0,0.55)] transition-transform duration-200 ease-out lg:static lg:z-auto lg:w-[248px] lg:shadow-none",
            mobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          )}
        >
          <DashboardSidebar />
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col lg:min-w-0">
          <DashboardTopNav />
          <main className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain">
            <DashboardCanvas />
          </main>
        </div>
      </div>
    </div>
  );
}

export function DashboardShell() {
  return (
    <DashboardProvider>
      <DashboardChrome />
    </DashboardProvider>
  );
}
