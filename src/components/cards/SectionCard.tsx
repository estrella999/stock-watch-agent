interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export default function SectionCard({
  title,
  children,
  action,
}: SectionCardProps) {
  return (
    <div className="rounded-xl bg-surface-raised border border-surface-border hover:border-surface-border/80 transition-colors duration-200">
      <div className="flex items-center justify-between px-5 py-3 border-b border-surface-border">
        <h2 className="text-sm font-semibold text-slate-200">{title}</h2>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
