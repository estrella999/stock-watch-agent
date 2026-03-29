interface TickerChipProps {
  ticker: string;
  onClick: (ticker: string) => void;
}

export default function TickerChip({ ticker, onClick }: TickerChipProps) {
  return (
    <button
      onClick={() => onClick(ticker)}
      className="px-3 py-1.5 rounded-lg text-sm font-medium bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-[var(--color-text)] hover:text-[var(--color-text)] hover:border-[var(--color-primary)]/50 hover:bg-[var(--color-primary)]/10 transition-colors"
    >
      {ticker}
    </button>
  );
}
