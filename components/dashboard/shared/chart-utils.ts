export function buildSparklinePath(
  values: number[],
  width: number,
  height: number,
  padding = 2
): string {
  if (values.length === 0) return "";
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = (width - padding * 2) / (values.length - 1);

  return values
    .map((v, i) => {
      const x = padding + i * step;
      const y =
        height - padding - ((v - min) / range) * (height - padding * 2);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function buildAreaPath(
  values: number[],
  width: number,
  height: number,
  padding = 2
): string {
  const line = buildSparklinePath(values, width, height, padding);
  if (!line) return "";
  const lastX = padding + (values.length - 1) * ((width - padding * 2) / (values.length - 1));
  return `${line} L${lastX.toFixed(1)},${height - padding} L${padding},${height - padding} Z`;
}
