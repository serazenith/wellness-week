import type { ReactNode } from "react";

export interface StatCardProps {
  label: string;
  value: string;
  detail?: string;
  /** Optional 0–100 bar shown under the value. */
  progress?: number;
  accent?: string;
  icon?: ReactNode;
}

export default function StatCard({ label, value, detail, progress, accent = "var(--lime)", icon }: StatCardProps) {
  return (
    <article className="group flex flex-col gap-3 rounded-card border border-line bg-surface p-4 transition-colors duration-300 hover:border-line-strong sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-mono text-[0.65rem] uppercase tracking-widest text-muted sm:text-xs">{label}</h3>
        {icon && (
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-12"
            style={{ color: accent, backgroundColor: `color-mix(in srgb, ${accent} 14%, transparent)` }}
          >
            {icon}
          </span>
        )}
      </div>
      <p className="text-3xl font-bold tracking-tight sm:text-4xl">{value}</p>
      {progress !== undefined && (
        <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full transition-[width] duration-700 ease-out"
            style={{ width: `${progress}%`, backgroundColor: accent }}
          />
        </div>
      )}
      {detail && <p className="text-sm leading-snug text-muted">{detail}</p>}
    </article>
  );
}
