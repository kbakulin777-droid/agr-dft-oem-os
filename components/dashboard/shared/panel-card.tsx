import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PanelCardProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function PanelCard({
  title,
  description,
  action,
  children,
  className,
  contentClassName,
}: PanelCardProps) {
  return (
    <Card
      className={cn(
        "border-border/60 bg-card/80 py-0 ring-0 transition-all duration-200 hover:border-white/12",
        className
      )}
    >
      <CardHeader className="flex-row items-start justify-between space-y-0 border-b border-border/40 pb-3.5 pt-4">
        <div>
          <CardTitle className="text-sm font-semibold">{title}</CardTitle>
          {description ? (
            <CardDescription className="mt-0.5 text-[12px]">
              {description}
            </CardDescription>
          ) : null}
        </div>
        {action}
      </CardHeader>
      <CardContent className={cn("pt-4 pb-4", contentClassName)}>
        {children}
      </CardContent>
    </Card>
  );
}
