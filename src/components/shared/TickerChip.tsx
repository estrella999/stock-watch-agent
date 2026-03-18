interface TickerChipProps {
  ticker: string;
  onClick: (ticker: string) => void;
}

export default function TickerChip({ ticker, onClick }: TickerChipProps) {
  return (
    <button
      onClick={() => onClick(ticker)}
      className="px-3 py-1.5 rounded-lg text-sm font-medium bg-surface-overlay border border-surface-border text-slate-300 hover:text-white hover:border-accent/50 hover:bg-accent/10 transition-colors"
    >
      {ticker}
    </button>
  );
}
