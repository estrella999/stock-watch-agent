import type { PageState } from "@/types";

interface StateWrapperProps {
  state: PageState;
  errorMessage?: string;
  emptyMessage?: string;
  loadingMessage?: string;
  children: React.ReactNode;
}

export default function StateWrapper({
  state,
  errorMessage = "Something went wrong. Please try again.",
  emptyMessage = "No data available.",
  loadingMessage = "Loading...",
  children,
}: StateWrapperProps) {
  if (state === "loading") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500">{loadingMessage}</p>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-20">
        <div className="w-10 h-10 rounded-full bg-risk-high/15 flex items-center justify-center">
          <span className="text-risk-high text-lg font-bold">!</span>
        </div>
        <p className="text-sm text-slate-400">{errorMessage}</p>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-20">
        <div className="w-10 h-10 rounded-full bg-surface-overlay flex items-center justify-center">
          <span className="text-slate-500 text-lg">&mdash;</span>
        </div>
        <p className="text-sm text-slate-500">{emptyMessage}</p>
      </div>
    );
  }

  return <>{children}</>;
}
