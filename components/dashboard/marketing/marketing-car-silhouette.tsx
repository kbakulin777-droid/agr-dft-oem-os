/** Abstract crossover silhouette — decorative layer under OEM creative. */
export function MarketingCarSilhouette({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 320 120"
      className="absolute bottom-0 left-1/2 w-[min(92%,320px)] -translate-x-1/2 opacity-90"
      aria-hidden
    >
      <defs>
        <linearGradient id="sil-shine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="45%" stopColor="white" stopOpacity="0.12" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        fill={fill}
        d="M8 78 L22 68 L48 62 L78 58 L118 52 L165 50 L210 52 L248 58 L278 64 L298 72 L308 78 L312 86 L310 94 L300 100 L280 104 L240 106 L200 108 L160 108 L120 108 L80 106 L42 102 L18 96 L10 88 Z"
      />
      <path
        fill="url(#sil-shine)"
        d="M8 78 L22 68 L48 62 L78 58 L118 52 L165 50 L210 52 L248 58 L278 64 L298 72 L308 78 L312 86 L310 94 L300 100 L280 104 L240 106 L200 108 L160 108 L120 108 L80 106 L42 102 L18 96 L10 88 Z"
        opacity={0.6}
      />
      <ellipse cx="72" cy="98" rx="22" ry="10" fill="rgba(0,0,0,0.45)" />
      <ellipse cx="248" cy="98" rx="22" ry="10" fill="rgba(0,0,0,0.45)" />
    </svg>
  );
}
