import type { LucideIcon } from "lucide-react";

type ProcessStepCardProps = {
  icon: LucideIcon;
  step: number;
  title: string;
  subtitle: string;
  description: string;
};

export default function ProcessStepCard({
  icon: Icon,
  step,
  title,
  subtitle,
  description,
}: ProcessStepCardProps) {
  return (
    <div className="rounded-xl bg-nav p-8 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white">
        <Icon className="h-6 w-6 text-nav" strokeWidth={1.75} />
      </div>
      <h3 className="mt-6 font-display text-2xl font-extrabold text-white">
        {step}. {title}
      </h3>
      <p className="mt-2 font-display text-xs font-bold uppercase tracking-wide text-accent">
        {subtitle}
      </p>
      <p className="mt-4 font-body text-sm leading-relaxed text-text-on-nav">
        {description}
      </p>
    </div>
  );
}
