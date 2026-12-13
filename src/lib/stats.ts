import { CATEGORY_IDS, type Category, type Habit } from "@/data/habits";

export const percent = (done: number, total: number) =>
  total === 0 ? 0 : Math.round((done / total) * 100);

export const countDone = (habit: Habit) => habit.days.filter(Boolean).length;

export const habitPercent = (habit: Habit) => percent(countDone(habit), 7);

/** Longest run of consecutive completed days for one habit. */
export function longestStreak(habit: Habit): number {
  let best = 0;
  let run = 0;
  for (const done of habit.days) {
    run = done ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

export interface WeekSummary {
  totalChecks: number;
  possibleChecks: number;
  overall: number;
  perDay: number[]; // % of habits done on each day
  perfectDays: number;
  bestStreak: { days: number; habit: string | null };
  categories: { id: Category; percent: number; count: number }[];
  strongest: { id: Category; percent: number } | null;
  weakest: { id: Category; percent: number } | null;
}

export function summarize(habits: Habit[]): WeekSummary {
  const totalChecks = habits.reduce((sum, h) => sum + countDone(h), 0);
  const possibleChecks = habits.length * 7;

  const perDay = Array.from({ length: 7 }, (_, i) =>
    percent(habits.filter((h) => h.days[i]).length, habits.length),
  );
  const perfectDays = habits.length === 0 ? 0 : perDay.filter((p) => p === 100).length;

  let bestStreak: WeekSummary["bestStreak"] = { days: 0, habit: null };
  for (const h of habits) {
    const s = longestStreak(h);
    if (s > bestStreak.days) bestStreak = { days: s, habit: h.name };
  }

  const categories = CATEGORY_IDS.map((id) => {
    const list = habits.filter((h) => h.category === id);
    const done = list.reduce((sum, h) => sum + countDone(h), 0);
    return { id, count: list.length, percent: percent(done, list.length * 7) };
  });
  const used = categories.filter((c) => c.count > 0);
  const sorted = [...used].sort((a, b) => b.percent - a.percent);

  return {
    totalChecks,
    possibleChecks,
    overall: percent(totalChecks, possibleChecks),
    perDay,
    perfectDays,
    bestStreak,
    categories,
    strongest: sorted[0] ?? null,
    weakest: sorted.length > 1 ? sorted[sorted.length - 1] : null,
  };
}
