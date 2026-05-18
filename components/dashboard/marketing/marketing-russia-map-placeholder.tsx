"use client";

/**
 * Stylized Russia map preview without loading GeoJSON —
 * for the Demand geography module beside regional KPIs.
 */
export function MarketingRussiaMapPlaceholder() {
  return (
    <div className="relative flex min-h-[280px] flex-col overflow-hidden rounded-lg border border-border/40 bg-gradient-to-br from-[#0a0d14] via-[#080b10] to-[#06080c]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 45% 55%, rgba(34,211,238,0.12), transparent 60%), radial-gradient(ellipse 40% 35% at 72% 42%, rgba(59,130,246,0.1), transparent 55%)",
        }}
      />
      <svg
        viewBox="0 0 360 200"
        className="relative z-[1] mx-auto mt-6 w-[min(100%,340px)] text-white/[0.08]"
        aria-hidden
      >
        <path
          fill="currentColor"
          stroke="rgba(148,163,184,0.25)"
          strokeWidth="0.5"
          d="M52 118 L68 96 L92 82 L118 74 L148 68 L178 64 L210 62 L242 66 L268 76 L292 92 L308 112 L312 132 L298 148 L272 158 L238 162 L198 164 L158 162 L118 156 L84 144 L58 130 Z M118 88 L132 78 L152 74 L168 80 L162 96 L142 100 L124 96 Z M218 78 L238 74 L252 82 L246 98 L228 102 L212 96 Z"
        />
      </svg>
      <div className="relative z-[1] mt-auto border-t border-white/[0.06] px-4 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          Demand heatmap
        </p>
        <p className="mt-1 text-[11px] leading-snug text-muted-foreground/90">
          Campaign aggregate · O2O · interest index by federal subject (preview)
        </p>
      </div>
    </div>
  );
}
