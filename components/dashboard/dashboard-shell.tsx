import { DashboardCanvas } from "@/components/dashboard/dashboard-canvas";
import { DashboardProvider } from "@/components/dashboard/dashboard-provider";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopNav } from "@/components/dashboard/top-nav";

export function DashboardShell() {
  return (
    <DashboardProvider>
      <div className="flex h-[100dvh] max-h-[100dvh] min-h-0 min-w-[1440px] flex-col overflow-hidden bg-background">
        <div className="flex min-h-0 flex-1">
          <DashboardSidebar />
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <DashboardTopNav />
            <main className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain">
              <DashboardCanvas />
            </main>
          </div>
        </div>
      </div>
    </DashboardProvider>
  );
}
