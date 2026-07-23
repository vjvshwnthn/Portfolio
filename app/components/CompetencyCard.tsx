import type { LucideIcon } from "lucide-react";

type CompetencyCardProps = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  detail: string;
};

export default function CompetencyCard({
  icon: Icon,
  eyebrow,
  title,
  detail,
}: CompetencyCardProps) {
  return (
    <div className="rounded-xl border border-surface-line bg-surface p-6">
      <Icon className="h-9 w-9 text-text-muted" strokeWidth={1.5} />
      <p className="mt-5 font-display text-xs font-bold uppercase tracking-wide text-accent">
        {eyebrow}
      </p>
      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-text-primary">
        {title}
      </h3>
      <p className="mt-3 font-body text-sm leading-relaxed text-text-muted">
        {detail}
      </p>
    </div>
  );
}
