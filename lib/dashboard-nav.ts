import {
  GitBranch,
  LayoutDashboard,
  Megaphone,
  Package,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type DashboardNavId =
  | "executive"
  | "warehouse"
  | "marketing"
  | "funnel"
  | "ai";

export type NavBadgeVariant = "live" | "wip";

export type DashboardNavItem = {
  id: DashboardNavId;
  label: string;
  icon: LucideIcon;
  badge?: string;
  badgeVariant?: NavBadgeVariant;
};

export const dashboardNav: DashboardNavItem[] = [
  { id: "executive", label: "Executive Overview", icon: LayoutDashboard },
  { id: "warehouse", label: "Dealer Inventory", icon: Package },
  { id: "marketing", label: "Marketing", icon: Megaphone },
  { id: "funnel", label: "Online → Offline", icon: GitBranch },
  {
    id: "ai",
    label: "AI Recommendations",
    icon: Sparkles,
    badge: "In development",
    badgeVariant: "wip",
  },
];
