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
    <div className="qubit-row group grid grid-cols-1 gap-2 border-t border-surface-line py-8 first:border-t-0 md:grid-cols-[160px_1fr]">
      <div className="flex items-start gap-3 font-mono text-xs uppercase tracking-widest text-text-muted">
        <span className="qubit-dot mt-1.5 shrink-0" aria-hidden="true" />
        <span>{dates}</span>
      </div>
      <div>
        <h3 className="font-display text-xl text-text-primary md:text-2xl">
          {role}
          <span className="text-text-muted"> · {org}</span>
        </h3>
        <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-text-muted md:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
