interface WhyNowExplainerProps {
  text: string;
  label?: string;
}

export default function WhyNowExplainer({
  text,
  label = "Why this surfaced",
}: WhyNowExplainerProps) {
  return (
    <div className="flex gap-2 mt-2">
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 rounded px-1.5 py-0.5 leading-tight self-start mt-px">
        {label}
      </span>
      <p className="text-xs text-slate-400 leading-relaxed">{text}</p>
    </div>
  );
}
