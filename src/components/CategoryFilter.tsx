import { CATEGORIES, type Category } from "@/data/habits";

export type FilterValue = Category | "All";

export interface CategoryFilterProps {
  active: FilterValue;
  counts: Record<FilterValue, number>;
  onChange: (value: FilterValue) => void;
}

export default function CategoryFilter({ active, counts, onChange }: CategoryFilterProps) {
  const options: { id: FilterValue; color: string }[] = [
    { id: "All", color: "#F2F5EA" },
    ...CATEGORIES.map((c) => ({ id: c.id, color: c.color })),
  ];

  return (
    <div role="group" aria-label="Filter habits by category" className="flex flex-wrap gap-1.5 sm:gap-2">
      {options.map(({ id, color }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.8rem] font-medium sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm transition-all duration-200 ${
              isActive
                ? "border-ink bg-ink text-bg"
                : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink"
            }`}
          >
            <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: color }} />
            {id}
            <span
              className={`font-mono text-xs ${isActive ? "text-bg/60" : "text-subtle"}`}
              aria-label={`${counts[id]} habits`}
            >
              {counts[id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
