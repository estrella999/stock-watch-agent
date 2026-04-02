"use client";

import type { StockQuote, RiskProfile } from "@/types";
import RiskBadge from "@/components/badges/RiskBadge";
import TrendBadge from "@/components/badges/TrendBadge";
import { useLocale } from "@/i18n/context";
import { tSector } from "@/i18n/helpers";
import RiskScoreLabel from "@/components/shared/RiskScoreLabel";
import InfoTooltip from "@/components/shared/InfoTooltip";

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

function GroupHeader({ label, colSpan }: { label: string; colSpan: number }) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className="pt-4 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)]"
      >
        {label}
      </td>
    </tr>
  );
}

function Row({
  label,
  values,
  tooltip,
  isEmpty,
}: {
  label: string;
  values: React.ReactNode[];
  tooltip?: string;
  isEmpty?: boolean;
}) {
  return (
    <tr className="border-b border-[var(--color-border)]">
      <td className="py-2.5 pr-4 text-xs text-[var(--color-text-muted)] w-40">
        <span className="inline-flex items-center gap-1">
          {label}
          {tooltip && <InfoTooltip text={tooltip} />}
        </span>
      </td>
      {isEmpty ? (
        <td className="py-2.5 px-4 text-xs text-[var(--color-text-muted)]/40 italic">—</td>
      ) : (
        values.map((v, i) => (
          <td key={i} className="py-2.5 px-4 text-sm text-[var(--color-text)]">
            {v}
          </td>
        ))
      )}
    </tr>
  );
}

function perfCell(value: number) {
  const color =
    value > 0 ? "text-risk-low" : value < 0 ? "text-risk-high" : "text-[var(--color-text-muted)]";
  return (
    <span className={color}>
      {value > 0 ? "+" : ""}
      {value.toFixed(2)}%
    </span>
  );
}

export default function CompareTable({ stocks, onRemove }: CompareTableProps) {
  const { t } = useLocale();
  const isEmpty = stocks.length === 0;
  const colSpan = isEmpty ? 2 : stocks.length + 1;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--color-border)]">
            <th className="pb-3 pr-4 text-left text-xs text-[var(--color-text-muted)] uppercase w-40">
              {t.comparePage.metric}
            </th>
            {isEmpty ? (
              <th className="pb-3 px-4 text-left text-xs text-[var(--color-text-muted)]/50 font-normal italic">
                {t.comparePage.emptyHint}
              </th>
            ) : (
              stocks.map((s) => (
                <th key={s.quote.ticker} className="pb-3 px-4 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[var(--color-text)]">
                      {s.quote.ticker}
                    </span>
                    <button
                      onClick={() => onRemove(s.quote.ticker)}
                      className="text-xs text-[var(--color-text-muted)]/60 hover:text-risk-high transition-colors ml-2"
                    >
                      &times;
                    </button>
                  </div>
                  <span className="text-xs text-[var(--color-text-muted)] font-normal">
                    {s.quote.company_name}
                  </span>
                </th>
              ))
            )}
          </tr>
        </thead>
        <tbody>
          {/* ── Group: Fundamentals ── */}
          <GroupHeader label={t.comparePage.groupFundamentals} colSpan={colSpan} />
          <Row
            label={t.comparePage.sectorRow}
            tooltip={t.comparePage.tooltipSector}
            values={stocks.map((s) => tSector(t, s.quote.sector))}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.marketCap}
            tooltip={t.comparePage.tooltipMarketCap}
            values={stocks.map((s) => s.quote.market_cap != null ? `$${s.quote.market_cap}B` : "—")}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.peRatio}
            tooltip={t.comparePage.tooltipPeRatio}
            values={stocks.map((s) => s.quote.pe_ratio != null ? s.quote.pe_ratio.toFixed(1) : "—")}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.eps}
            tooltip={t.comparePage.tooltipEps}
            values={stocks.map((s) => s.quote.eps != null ? `$${s.quote.eps.toFixed(2)}` : "—")}
            isEmpty={isEmpty}
          />

          {/* ── Group: Performance ── */}
          <GroupHeader label={t.comparePage.groupPerformance} colSpan={colSpan} />
          <Row
            label={t.comparePage.priceRow}
            tooltip={t.comparePage.tooltipPrice}
            values={stocks.map((s) => `$${s.quote.current_price.toFixed(2)}`)}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.oneMonthReturn}
            tooltip={t.comparePage.tooltipOneMonth}
            values={stocks.map((s) => perfCell(s.quote.perf_1m))}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.oneYearReturn}
            tooltip={t.comparePage.tooltipOneYear}
            values={stocks.map((s) => perfCell(s.quote.perf_1y))}
            isEmpty={isEmpty}
          />

          {/* ── Group: Risk ── */}
          <GroupHeader label={t.comparePage.groupRisk} colSpan={colSpan} />
          <Row
            label={t.comparePage.riskScoreRow}
            tooltip={t.comparePage.tooltipRiskScore}
            values={stocks.map((s) => <RiskScoreLabel score={s.risk.risk_score} showTooltip={false} />)}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.riskLevel}
            tooltip={t.comparePage.tooltipRiskLevel}
            values={stocks.map((s) => <RiskBadge level={s.risk.risk_level} />)}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.riskTrendRow}
            tooltip={t.comparePage.tooltipRiskTrend}
            values={stocks.map((s) => <TrendBadge trend={s.risk.risk_trend_7d} />)}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.volatility1Y}
            tooltip={t.comparePage.tooltipVolatility}
            values={stocks.map((s) => `${(s.risk.volatility_1y * 100).toFixed(0)}%`)}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.maxDrawdown1Y}
            tooltip={t.comparePage.tooltipMaxDrawdown}
            values={stocks.map((s) => (
              <span className="text-risk-high">{s.risk.max_drawdown_1y.toFixed(1)}%</span>
            ))}
            isEmpty={isEmpty}
          />

          {/* ── Group: News ── */}
          <GroupHeader label={t.comparePage.groupNews} colSpan={colSpan} />
          <Row
            label={t.comparePage.highImportanceNews}
            tooltip={t.comparePage.tooltipHighNews}
            values={stocks.map((s) => s.highImportanceNewsCount)}
            isEmpty={isEmpty}
          />
          <Row
            label={t.comparePage.bearishNews}
            tooltip={t.comparePage.tooltipBearishNews}
            values={stocks.map((s) => (
              <span className={s.bearishNewsCount > 2 ? "text-risk-high font-medium" : ""}>
                {s.bearishNewsCount}
              </span>
            ))}
            isEmpty={isEmpty}
          />
        </tbody>
      </table>
    </div>
  );
}

export type { CompareStock };
