import type { SectorAggregation } from "@/types";
import RiskBadge from "@/components/badges/RiskBadge";

interface SectorAggregationTableProps {
  sectors: SectorAggregation[];
}

export default function SectorAggregationTable({
  sectors,
}: SectorAggregationTableProps) {
  if (sectors.length === 0) {
    return <p className="text-sm text-slate-500">No sector data.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-500 uppercase border-b border-surface-border">
            <th className="pb-2 pr-4">Sector</th>
            <th className="pb-2 pr-4 text-right">Holdings</th>
            <th className="pb-2 pr-4 text-right">Avg Score</th>
            <th className="pb-2 pr-4">Avg Risk</th>
            <th className="pb-2 pr-4 text-right">Bearish Density</th>
            <th className="pb-2">Watch</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {sectors.map((s) => (
            <tr key={s.sector} className="hover:bg-surface-overlay/50 transition-colors">
              <td className="py-2.5 pr-4 text-slate-300 font-medium">
                {s.sector}
              </td>
              <td className="py-2.5 pr-4 text-right text-slate-400">
                {s.stock_count}
              </td>
              <td className="py-2.5 pr-4 text-right text-slate-300">
                {s.avg_risk_score}
              </td>
              <td className="py-2.5 pr-4">
                <RiskBadge level={s.avg_risk_level} compact />
              </td>
              <td className="py-2.5 pr-4 text-right text-slate-400">
                {s.bearish_news_density.toFixed(1)}
              </td>
              <td className="py-2.5">
                {s.watch_flag && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-risk-high/10 text-risk-high border border-risk-high/20">
                    WATCH
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
