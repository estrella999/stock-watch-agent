import type { StockQuote, RiskProfile } from "@/types";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";

interface CompareStock {
  quote: StockQuote;
  risk: RiskProfile;
  highImportanceNewsCount: number;
  bearishNewsCount: number;
}

interface CompareTableProps {
  stocks: CompareStock[];
  onRemove: (ticker: string) => void;
}

function Row({
  label,
  values,
  format,
}: {
  label: string;
  values: React.ReactNode[];
  format?: "default";
}) {
  return (
    <tr className="border-b border-surface-border">
      <td className="py-2.5 pr-4 text-xs text-slate-500 uppercase tracking-wider w-48">
        {label}
      </td>
      {values.map((v, i) => (
        <td key={i} className="py-2.5 px-4 text-sm text-slate-300">
          {v}
        </td>
      ))}
    </tr>
  );
}

function perfCell(value: number) {
  const color =
    value > 0 ? "text-risk-low" : value < 0 ? "text-risk-high" : "text-slate-400";
  return (
    <span className={color}>
      {value > 0 ? "+" : ""}
      {value.toFixed(2)}%
    </span>
  );
}

export default function CompareTable({ stocks, onRemove }: CompareTableProps) {
  if (stocks.length === 0) {
    return (
      <p className="text-sm text-slate-500 text-center py-8">
        Add 2-5 stocks to compare.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-surface-border">
            <th className="pb-3 pr-4 text-left text-xs text-slate-500 uppercase w-48">
              Metric
            </th>
            {stocks.map((s) => (
              <th key={s.quote.ticker} className="pb-3 px-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    {s.quote.ticker}
                  </span>
                  <button
                    onClick={() => onRemove(s.quote.ticker)}
                    className="text-xs text-slate-600 hover:text-risk-high transition-colors ml-2"
                  >
                    &times;
                  </button>
                </div>
                <span className="text-xs text-slate-500 font-normal">
                  {s.quote.company_name}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <Row
            label="Sector"
            values={stocks.map((s) => s.quote.sector)}
          />
          <Row
            label="Price"
            values={stocks.map((s) => `$${s.quote.current_price.toFixed(2)}`)}
          />
          <Row
            label="1 Month Return"
            values={stocks.map((s) => perfCell(s.quote.perf_1m))}
          />
          <Row
            label="1 Year Return"
            values={stocks.map((s) => perfCell(s.quote.perf_1y))}
          />
          <Row
            label="Volatility (1Y)"
            values={stocks.map((s) =>
              `${(s.risk.volatility_1y * 100).toFixed(0)}%`
            )}
          />
          <Row
            label="Max Drawdown (1Y)"
            values={stocks.map((s) => (
              <span className="text-risk-high">
                {s.risk.max_drawdown_1y.toFixed(1)}%
              </span>
            ))}
          />
          <Row
            label="Risk Level"
            values={stocks.map((s) => (
              <RiskBadge level={s.risk.risk_level} />
            ))}
          />
          <Row
            label="Risk Trend"
            values={stocks.map((s) => (
              <TrendBadge trend={s.risk.risk_trend_7d} />
            ))}
          />
          <Row
            label="Risk Score"
            values={stocks.map((s) => (
              <span className="font-semibold">{s.risk.risk_score}</span>
            ))}
          />
          <Row
            label="High-Importance News"
            values={stocks.map((s) => s.highImportanceNewsCount)}
          />
          <Row
            label="Bearish News"
            values={stocks.map((s) => (
              <span className={s.bearishNewsCount > 2 ? "text-risk-high font-medium" : ""}>
                {s.bearishNewsCount}
              </span>
            ))}
          />
        </tbody>
      </table>
    </div>
  );
}

export type { CompareStock };
