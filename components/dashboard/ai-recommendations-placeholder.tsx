"use client";

import { BrainCircuit } from "lucide-react";

/**
 * Placeholder for the AI recommendations module (sidebar: AI recommendations).
 */
export function AiRecommendationsPlaceholder() {
  return (
    <div className="flex min-h-[min(560px,calc(100dvh-8rem))] w-full flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 sm:py-16">
      <div className="relative flex max-w-md flex-col items-center text-center">
        <div
          className="pointer-events-none absolute -inset-24 rounded-full bg-amber-950/[0.35] blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          aria-hidden
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(148 163 184) 1px, transparent 0)`,
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative flex size-20 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] shadow-[inset_0_1px_0_0] shadow-white/[0.04]">
          <BrainCircuit
            className="size-10 text-amber-700/55"
            strokeWidth={1.25}
            aria-hidden
          />
        </div>
        <h1 className="relative mt-10 text-[1.375rem] font-semibold tracking-tight text-foreground/95">
          AI recommendations
        </h1>
        <p className="relative mt-2 text-[13px] leading-relaxed text-muted-foreground/85">
          Module in development
        </p>
      </div>
    </div>
  );
}
