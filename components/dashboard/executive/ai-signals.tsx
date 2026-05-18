"use client";

import { ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type AiSignalSeverity = "high" | "medium" | "low";

export type AiOperationalSignal = {
  id: string;
  severity: AiSignalSeverity;
  tag: string;
  text: string;
};

export const OPERATIONAL_AI_SIGNALS: AiOperationalSignal[] = [
  {
    id: "1",
    severity: "high",
    tag: "Dealers",
    text: "Dealer AutoGrand sheds 34% more online leads after first contact than the network average.",
  },
  {
    id: "2",
    severity: "medium",
    tag: "Subsidies",
    text: "TENET T7 subsidy efficiency is down 18%; review rate and eligibility terms.",
  },
  {
    id: "3",
    severity: "medium",
    tag: "Inventory",
    text: "OMODA C5 stock aging reached 72 days across four regions.",
  },
  {
    id: "4",
    severity: "low",
    tag: "Customers",
    text: "Buyers aged 30–35 reach upgrade readiness ~7 months faster than the portfolio median.",
  },
  {
    id: "5",
    severity: "high",
    tag: "Market",
    text: "Competitor network finance penetration rose 5 pp month over month.",
  },
];

const severityStyles: Record<AiSignalSeverity, string> = {
  high: "border-rose-500/30 bg-rose-500/5 hover:border-rose-500/40",
  medium: "border-amber-500/30 bg-amber-500/5 hover:border-amber-500/40",
  low: "border-blue-500/30 bg-blue-500/5 hover:border-blue-500/40",
};

type AiOperationalSignalCardProps = {
  signal: AiOperationalSignal;
  active: boolean;
  onToggle: () => void;
};

export function AiOperationalSignalCard({
  signal,
  active,
  onToggle,
}: AiOperationalSignalCardProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "flex min-h-[120px] w-full flex-col rounded-xl border p-4 text-left transition-all duration-200",
        severityStyles[signal.severity],
        active && "ring-1 ring-blue-500/45"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <Badge
          variant="outline"
          className="h-5 shrink-0 border-white/10 text-[9px]"
        >
          {signal.tag}
        </Badge>
        <ChevronRight
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform",
            active && "translate-x-0.5 text-foreground"
          )}
        />
      </div>
      <p className="mt-3 flex-1 text-[12px] leading-relaxed text-muted-foreground">
        {signal.text}
      </p>
    </button>
  );
}
