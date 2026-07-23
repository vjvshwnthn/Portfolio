type TimelineItemProps = {
  role: string;
  org: string;
  dates: string;
  description: string;
};

export default function TimelineItem({
  role,
  org,
  dates,
  description,
}: TimelineItemProps) {
  return (
    <div className="grid grid-cols-1 gap-2 border-t border-surface-line py-8 first:border-t-0 md:grid-cols-[160px_1fr]">
      <div className="font-display text-xs font-bold uppercase tracking-wide text-text-muted">
        {dates}
      </div>
      <div>
        <h3 className="font-display text-xl font-bold text-text-primary md:text-2xl">
          {role}
          <span className="font-medium text-text-muted"> · {org}</span>
        </h3>
        <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-text-muted md:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
