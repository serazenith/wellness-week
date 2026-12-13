import { DAYS, DAY_NAMES, getCategory, type Habit } from "@/data/habits";
import { countDone, habitPercent, longestStreak } from "@/lib/stats";
import ProgressRing from "./ProgressRing";

export interface HabitCardProps {
  habit: Habit;
  todayIndex: number | null;
  leaving?: boolean;
  onToggleDay: (habitId: string, dayIndex: number) => void;
  onRemove: (habitId: string) => void;
}

export default function HabitCard({ habit, todayIndex, leaving = false, onToggleDay, onRemove }: HabitCardProps) {
  const category = getCategory(habit.category);
  const done = countDone(habit);
  const pct = habitPercent(habit);
  const streak = longestStreak(habit);

  return (
    <article
      className={`group relative flex flex-col gap-5 overflow-hidden rounded-card border border-line bg-surface p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_20px_40px_-24px_rgb(0_0_0/0.8)] motion-safe:animate-enter ${
        leaving ? "is-leaving" : ""
      }`}
    >
      {/* soft category glow in the corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full opacity-[0.12] blur-2xl transition-opacity duration-300 group-hover:opacity-25"
        style={{ backgroundColor: category.color }}
      />

      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full" style={{ backgroundColor: category.color }} />
          {habit.category}
        </span>
        <button
          type="button"
          onClick={() => onRemove(habit.id)}
          aria-label={`Remove habit: ${habit.name}`}
          className="grid size-8 place-items-center rounded-full text-subtle transition-colors hover:bg-coral/15 hover:text-coral"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-4">
        <ProgressRing
          value={pct}
          label={`${habit.name} progress`}
          size={56}
          stroke={6}
          color={category.color}
          className="w-14 shrink-0"
        >
          <span className="font-mono text-[0.7rem] font-semibold">{pct}%</span>
        </ProgressRing>
        <div className="min-w-0">
          <h3 className="text-lg leading-snug font-semibold tracking-tight text-balance">{habit.name}</h3>
          <p className="mt-0.5 font-mono text-xs text-muted">
            {done}/7 days
            {streak > 1 && <span className="text-lime"> · {streak}-day streak</span>}
          </p>
        </div>
      </div>

      <div className="mt-auto grid grid-cols-7 gap-1.5">
        {DAYS.map((day, i) => {
          const isDone = habit.days[i];
          const isToday = i === todayIndex;
          return (
            <button
              key={day}
              type="button"
              aria-pressed={isDone}
              aria-label={`${habit.name}, ${DAY_NAMES[i]}${isToday ? " (today)" : ""}`}
              onClick={() => onToggleDay(habit.id, i)}
              className={`day-cell flex h-11 flex-col items-center justify-center rounded-[0.6rem] border border-line bg-surface-2 font-mono text-[0.65rem] font-semibold text-muted ${
                isToday ? "is-today" : ""
              }`}
            >
              <span aria-hidden="true">{day.slice(0, 2)}</span>
              {isToday && (
                <span aria-hidden="true" className="mt-0.5 size-1 rounded-full bg-coral" />
              )}
            </button>
          );
        })}
      </div>
    </article>
  );
}
