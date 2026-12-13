import { DAYS, DAY_NAMES, getCategory, type Habit } from "@/data/habits";
import { habitPercent } from "@/lib/stats";

export interface WeekGridProps {
  habits: Habit[];
  todayIndex: number | null;
  /** % of visible habits completed on each day (Mon–Sun). */
  perDay: number[];
  onToggleDay: (habitId: string, dayIndex: number) => void;
}

// name column + 7 day columns + % column; cells grow with the breakpoint
const COLS =
  "grid grid-cols-[minmax(0,1fr)_repeat(7,1.75rem)] gap-1 sm:grid-cols-[minmax(0,1fr)_repeat(7,2.5rem)_2.75rem] sm:gap-2 lg:grid-cols-[minmax(0,1fr)_repeat(7,2.75rem)_3rem]";

export default function WeekGrid({ habits, todayIndex, perDay, onToggleDay }: WeekGridProps) {
  return (
    <div role="table" aria-label="Habits by day of the week" className="flex flex-col gap-1 sm:gap-2">
      {/* header row */}
      <div role="row" className={`${COLS} items-end pb-1`}>
        <span role="columnheader" className="font-mono text-[0.65rem] uppercase tracking-widest text-subtle">
          Habit
        </span>
        {DAYS.map((day, i) => (
          <span
            key={day}
            role="columnheader"
            aria-label={DAY_NAMES[i]}
            className={`flex flex-col items-center font-mono text-[0.65rem] font-semibold uppercase sm:text-xs ${
              i === todayIndex ? "text-coral" : "text-muted"
            }`}
          >
            {i === todayIndex && (
              <span aria-hidden="true" className="mb-1 hidden rounded-full bg-coral/15 px-1.5 text-[0.55rem] tracking-wide sm:block">
                today
              </span>
            )}
            <span aria-hidden="true" className="sm:hidden">{day[0]}</span>
            <span aria-hidden="true" className="hidden sm:inline">{day}</span>
          </span>
        ))}
        <span role="columnheader" className="hidden text-right font-mono text-[0.65rem] uppercase tracking-widest text-subtle sm:block">
          %
        </span>
      </div>

      {habits.map((habit) => {
        const color = getCategory(habit.category).color;
        return (
          <div role="row" key={habit.id} className={`${COLS} items-center motion-safe:animate-enter`}>
            <span role="rowheader" className="flex min-w-0 items-center gap-2 pr-1">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
              <span className="line-clamp-2 text-xs leading-tight font-medium sm:truncate sm:text-sm">{habit.name}</span>
            </span>
            {DAYS.map((day, i) => (
              <span role="cell" key={day} className="flex">
                <button
                  type="button"
                  aria-pressed={habit.days[i]}
                  aria-label={`${habit.name}, ${DAY_NAMES[i]}`}
                  onClick={() => onToggleDay(habit.id, i)}
                  className={`day-cell grid aspect-square w-full place-items-center rounded-md border border-line bg-surface-2 sm:rounded-lg ${
                    i === todayIndex ? "is-today" : ""
                  }`}
                >
                  {habit.days[i] && (
                    <svg viewBox="0 0 24 24" className="size-3.5 sm:size-4" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                      <path d="M5 12.5l4.2 4.2L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </span>
            ))}
            <span role="cell" className="hidden text-right font-mono text-xs text-muted sm:block">
              {habitPercent(habit)}%
            </span>
          </div>
        );
      })}

      {/* daily totals: a tiny bar chart under each column */}
      <div role="row" className={`${COLS} mt-2 items-end border-t border-line pt-3`}>
        <span role="rowheader" className="font-mono text-[0.65rem] uppercase tracking-widest text-subtle">
          Daily
        </span>
        {perDay.map((p, i) => (
          <span role="cell" key={DAYS[i]} className="flex flex-col items-center gap-1" aria-label={`${DAY_NAMES[i]}: ${p}% done`}>
            <span aria-hidden="true" className="relative flex h-12 w-2 items-end overflow-hidden rounded-full bg-white/[0.06] sm:w-2.5">
              <span
                className="w-full rounded-full bg-lime transition-[height] duration-700 ease-out"
                style={{ height: `${p}%`, opacity: 0.35 + (p / 100) * 0.65 }}
              />
            </span>
            <span aria-hidden="true" className="font-mono text-[0.55rem] text-muted sm:text-[0.65rem]">
              {p}
            </span>
          </span>
        ))}
        <span aria-hidden="true" className="hidden sm:block" />
      </div>
    </div>
  );
}
