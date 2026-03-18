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
        : "text-slate-400";

  return (
    <div className="flex flex-col gap-1 p-4 rounded-xl bg-surface-raised border border-surface-border hover:bg-surface-overlay/50 transition-colors duration-200">
      <span className="text-xs text-slate-500 uppercase tracking-wider">
        {label}
      </span>
      <span className={`text-xl font-semibold ${trendColor}`}>{value}</span>
      {subValue && (
        <span className="text-xs text-slate-500">{subValue}</span>
      )}
    </div>
  );
}
