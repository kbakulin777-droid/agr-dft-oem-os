"use client";

import { useCallback, useRef, type KeyboardEvent } from "react";

import { useDashboardFilters } from "@/components/dashboard/dashboard-provider";
import { BRANDS, type BrandId } from "@/lib/brands";
import { cn } from "@/lib/utils";

export function BrandSelector() {
  const { selectedBrand, setSelectedBrand } = useDashboardFilters();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const focusIndex = useCallback(
    (i: number) => {
      const el = tabsRef.current[i];
      el?.focus();
    },
    []
  );

  const onTabListKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      const ids = BRANDS.map((b) => b.id);
      const idx = ids.indexOf(selectedBrand);
      if (idx < 0) return;

      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = (idx + dir + ids.length) % ids.length;
        setSelectedBrand(ids[next] as BrandId);
        focusIndex(next);
      } else if (e.key === "Home") {
        e.preventDefault();
        setSelectedBrand(ids[0] as BrandId);
        focusIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        const last = ids.length - 1;
        setSelectedBrand(ids[last] as BrandId);
        focusIndex(last);
      }
    },
    [focusIndex, selectedBrand, setSelectedBrand]
  );

  return (
    <div
      className="relative z-20 flex items-stretch overflow-x-auto border-b border-border/40 bg-gradient-to-b from-black/[0.12] to-transparent"
      role="tablist"
      aria-label="Select brand"
      onKeyDown={onTabListKeyDown}
    >
      {BRANDS.map((b, i) => {
        const isActive = selectedBrand === b.id;
        return (
          <button
            key={b.id}
            ref={(el) => {
              tabsRef.current[i] = el;
            }}
            type="button"
            role="tab"
            tabIndex={isActive ? 0 : -1}
            aria-selected={isActive}
            onClick={() => {
              setSelectedBrand(b.id as BrandId);
            }}
            className={cn(
              "group relative flex h-10 shrink-0 cursor-pointer items-center justify-center px-5 outline-none",
              "border-r border-border/25 last:border-r-0",
              "transition-[background,box-shadow,color,transform] duration-300 ease-out",
              "hover:bg-white/[0.04] hover:shadow-[inset_0_-1px_0_0_rgba(34,211,238,0.08)]",
              "focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-cyan-400/35 focus-visible:ring-offset-0",
              isActive &&
                "bg-gradient-to-b from-white/[0.06] via-cyan-500/[0.04] to-black/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
            )}
          >
            <span
              className={cn(
                "whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em]",
                "transition-colors duration-300 ease-out",
                isActive
                  ? "text-foreground/95"
                  : "text-muted-foreground/55 group-hover:text-muted-foreground/85"
              )}
            >
              {b.label}
            </span>
            {isActive ? (
              <span
                className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent"
                aria-hidden
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
