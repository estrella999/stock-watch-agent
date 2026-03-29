import { Suspense } from "react";
import StockDetailClient from "@/components/stock/StockDetailClient";

export function generateStaticParams() {
  return ["AAPL", "NVDA", "TSLA", "MSFT", "META", "GOOG", "AMD", "SMCI", "VOO", "QQQ", "COST", "KO", "SOXL", "ARM", "AMZN"].map((ticker) => ({
    ticker,
  }));
}

export default function StockDetailPage() {
  return (
    <Suspense>
      <StockDetailClient />
    </Suspense>
  );
}
