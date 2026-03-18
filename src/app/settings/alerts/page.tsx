"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

export default function AlertsRedirect() {
  return (
    <Suspense fallback={null}>
      <AlertsRedirectInner />
    </Suspense>
  );
}

function AlertsRedirectInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const ticker = searchParams.get("ticker") ?? "";

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("tab", "alerts");
    if (ticker) params.set("ticker", ticker);
    router.replace(`/settings?${params.toString()}`);
  }, [router, ticker]);

  return null;
}
