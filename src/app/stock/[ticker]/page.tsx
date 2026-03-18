import StockDetailClient from "@/components/stock/StockDetailClient";

export function generateStaticParams() {
  return ["AAPL", "NVDA", "TSLA", "MSFT", "META"].map((ticker) => ({
    ticker,
  }));
}

export default function StockDetailPage() {
  return <StockDetailClient />;
}
