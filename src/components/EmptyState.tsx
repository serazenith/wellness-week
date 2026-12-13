export interface EmptyStateProps {
  title: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
}

export default function EmptyState({ title, message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-card border border-dashed border-line-strong bg-surface/40 px-6 py-12 text-center motion-safe:animate-enter">
      <div aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-lime-soft">
        <svg viewBox="0 0 24 24" className="size-7 text-lime" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 20v-7m0 0c0-3.5-2.5-6-6.5-6 0 3.6 2.6 6 6.5 6Zm0 0c0-4 2.6-7 7-7 0 4-2.8 7-7 7Z" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <p className="text-xl font-semibold tracking-tight">{title}</p>
        <p className="mt-1 max-w-sm text-sm text-muted">{message}</p>
      </div>
      <button
        type="button"
        onClick={onAction}
        className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold transition-colors hover:border-lime hover:text-lime"
      >
        {actionLabel}
      </button>
    </div>
  );
}
