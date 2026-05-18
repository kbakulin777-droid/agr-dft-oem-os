import { cn } from "@/lib/utils";

import { buildSparklinePath } from "./chart-utils";

type SparklineProps = {
  data: number[];
  className?: string;
  color?: string;
  width?: number;
  height?: number;
};

export function Sparkline({
  data,
  className,
  color = "rgb(96, 165, 250)",
  width = 72,
  height = 28,
}: SparklineProps) {
  const path = buildSparklinePath(data, width, height);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("overflow-visible", className)}
      aria-hidden
    >
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
