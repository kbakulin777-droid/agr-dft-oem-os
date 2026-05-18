"use client";

import { ChevronRight, Search, Shield, X } from "lucide-react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { SidebarBranding } from "@/components/dashboard/sidebar-branding";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  dashboardNav,
  type NavBadgeVariant,
} from "@/lib/dashboard-nav";

function badgeClassForVariant(variant: NavBadgeVariant | undefined) {
  if (variant === "live") {
    return "border-emerald-500/35 bg-emerald-950/25 text-emerald-400/90";
  }
  if (variant === "wip") {
    return "border-amber-900/40 bg-amber-950/50 text-amber-600/85";
  }
  return "border-border/55 text-muted-foreground";
}

export function DashboardSidebar() {
  const { activeModule, setActiveModule, setMobileSidebarOpen } =
    useDashboardFilters();

  return (
    <aside className="relative flex h-full min-h-0 w-full flex-col border-r border-border/60 bg-sidebar lg:w-[248px] lg:min-w-[248px]">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute right-2 top-4 z-10 h-10 w-10 text-muted-foreground hover:bg-white/[0.06] hover:text-foreground lg:hidden"
        aria-label="Close menu"
        onClick={() => setMobileSidebarOpen(false)}
      >
        <X className="size-5" strokeWidth={1.75} />
      </Button>

      <div className="border-b border-border/60">
        <SidebarBranding />
      </div>

      <div className="px-4 py-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/70" />
          <input
            type="search"
            placeholder="Search dealers, VIN…"
            className="h-10 w-full rounded-md border border-border/60 bg-white/[0.03] pl-8 text-[13px] outline-none transition-colors focus:border-blue-500/40 focus:ring-1 focus:ring-blue-500/20 md:h-8 md:text-[12px]"
          />
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1 px-3">
        <nav className="space-y-1 pb-3 pt-1">
          {dashboardNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveModule(item.id)}
                className={cn(
                  "group flex w-full min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-[13px] font-medium transition-all md:min-h-0 md:py-2",
                  isActive
                    ? "bg-white/[0.06] text-foreground shadow-[inset_2px_0_0_0] shadow-blue-500/70"
                    : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                )}
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-md border transition-colors",
                    isActive
                      ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                      : "border-border/50 bg-white/[0.02]"
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.badge ? (
                  <Badge
                    variant="outline"
                    className={cn(
                      "h-[18px] shrink-0 border px-1.5 py-0 font-medium leading-none tracking-wide",
                      item.badgeVariant === "live" && "text-[8px] uppercase",
                      item.badgeVariant === "wip" && "text-[8px] normal-case leading-tight",
                      badgeClassForVariant(item.badgeVariant)
                    )}
                  >
                    {item.badge}
                  </Badge>
                ) : (
                  <ChevronRight className="size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-40" />
                )}
              </button>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="border-t border-border/60 p-3">
        <div className="rounded-lg border border-border/50 bg-white/[0.02] p-2.5 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-2 text-foreground">
            <Shield className="size-3.5 text-blue-400/80" />
            <span className="font-medium">152-FZ · audit</span>
          </div>
          <p className="mt-1">Synced 2 min ago · 8 federal districts</p>
        </div>
      </div>
    </aside>
  );
}
