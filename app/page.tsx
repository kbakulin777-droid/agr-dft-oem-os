import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function Home() {
  return (
    <>
      <div className="fixed inset-0 z-50 hidden max-[1439px]:flex max-[1439px]:items-center max-[1439px]:justify-center bg-background p-8 text-center">
        
        <div className="max-w-md space-y-3">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Desktop only
          </p>
          <h1 className="text-xl font-semibold">AGR · DFT — OEM Partner Operating System</h1>
          <p className="text-sm text-muted-foreground">
            This workspace is tuned for viewports from 1440px wide. Widen your browser window.
          </p>
        </div>
      </div>
      <div className="hidden h-[100dvh] min-h-0 min-[1440px]:block">
        <DashboardShell />
      </div>
    </>
  );
}
