interface MetricCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  trend?: "positive" | "negative" | "neutral";
}

export default function MetricCard({
  label,
  value,
  subValue,
  trend,
}: MetricCardProps) {
  const trendColor =
    trend === "positive"
      ? "text-risk-low"
      : trend === "negative"
        ? "text-risk-high"
        : "text-[var(--color-text-muted)]";

  return (
    <div className="flex flex-col gap-1 p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:bg-[var(--color-surface-overlay)] transition-colors duration-200">
      <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider">
        {label}
      </span>
      <span className={`text-xl font-semibold ${trendColor}`}>{value}</span>
      {subValue && (
        <span className="text-xs text-[var(--color-text-muted)]">{subValue}</span>
      )}
    </div>
  );
}
