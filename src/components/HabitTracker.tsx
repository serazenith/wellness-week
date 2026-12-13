"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  CATEGORIES,
  CATEGORY_IDS,
  EMPTY_WEEK,
  INITIAL_HABITS,
  TIPS,
  getCategory,
  type Category,
  type Habit,
} from "@/data/habits";
import { summarize } from "@/lib/stats";
import AddHabitForm from "./AddHabitForm";
import CategoryFilter, { type FilterValue } from "./CategoryFilter";
import EmptyState from "./EmptyState";
import HabitCard from "./HabitCard";
import StatCard from "./StatCard";
import TipCard from "./TipCard";
import WeekGrid from "./WeekGrid";
import WelcomePanel from "./WelcomePanel";

const STORAGE_KEY = "wellness-week:v1";
const LEAVE_MS = 250;

const cloneDemo = (): Habit[] => INITIAL_HABITS.map((h) => ({ ...h, days: [...h.days] as Habit["days"] }));

function isHabitList(value: unknown): value is Habit[] {
  return (
    Array.isArray(value) &&
    value.every(
      (h) =>
        typeof h?.id === "string" &&
        typeof h?.name === "string" &&
        CATEGORY_IDS.includes(h?.category) &&
        Array.isArray(h?.days) &&
        h.days.length === 7,
    )
  );
}

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  aside?: ReactNode;
}

function SectionHeading({ id, eyebrow, title, text, aside }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-lime">{eyebrow}</p>
        <h2 id={id} tabIndex={-1} className="mt-2 text-3xl font-bold tracking-tight outline-none sm:text-4xl">
          {title}
        </h2>
        <p className="mt-2 max-w-xl text-muted">{text}</p>
      </div>
      {aside}
    </div>
  );
}

export default function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>(cloneDemo);
  const [filter, setFilter] = useState<FilterValue>("All");
  const [todayIndex, setTodayIndex] = useState<number | null>(null);
  const [leavingIds, setLeavingIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // Client-only work after the first render: read saved data and today's weekday.
  // Doing it here (not during render) keeps server and client HTML identical → no hydration warnings.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage once on mount
        if (isHabitList(parsed)) setHabits(parsed);
      }
    } catch {
      // storage unavailable or corrupted: keep demo data
    }
    setTodayIndex((new Date().getDay() + 6) % 7); // JS Sunday=0 → Monday=0
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } catch {
      // ignore quota / private mode errors
    }
  }, [habits, hydrated]);

  const visibleHabits = useMemo(
    () => (filter === "All" ? habits : habits.filter((h) => h.category === filter)),
    [habits, filter],
  );
  const summary = useMemo(() => summarize(habits), [habits]);
  const visibleSummary = useMemo(() => summarize(visibleHabits), [visibleHabits]);

  const counts = useMemo(() => {
    const result = { All: habits.length } as Record<FilterValue, number>;
    for (const id of CATEGORY_IDS) result[id] = habits.filter((h) => h.category === id).length;
    return result;
  }, [habits]);

  // ---------- event handlers ----------
  function toggleDay(habitId: string, dayIndex: number) {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const days = [...h.days] as Habit["days"];
        days[dayIndex] = !days[dayIndex];
        return { ...h, days };
      }),
    );
  }

  function addHabit(name: string, category: Category) {
    const habit: Habit = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      category,
      days: [...EMPTY_WEEK] as Habit["days"],
    };
    setHabits((prev) => [...prev, habit]);
    if (filter !== "All" && filter !== category) setFilter("All"); // make sure the new card is visible
    setAnnouncement(`Added habit ${name}.`);
  }

  function removeHabit(habitId: string) {
    const habit = habits.find((h) => h.id === habitId);
    setLeavingIds((ids) => [...ids, habitId]);
    window.setTimeout(() => {
      setHabits((prev) => prev.filter((h) => h.id !== habitId));
      setLeavingIds((ids) => ids.filter((id) => id !== habitId));
      document.getElementById("habits-title")?.focus(); // keep keyboard focus in a sensible place
    }, LEAVE_MS);
    if (habit) setAnnouncement(`Removed habit ${habit.name}.`);
  }

  function resetDemo() {
    setHabits(cloneDemo());
    setFilter("All");
    setLeavingIds([]);
    setAnnouncement("Demo data restored.");
  }

  const todayDone =
    todayIndex === null ? null : `${habits.filter((h) => h.days[todayIndex]).length}/${habits.length}`;

  const focusArea = summary.weakest ?? summary.strongest;
  const focusMeta = focusArea ? getCategory(focusArea.id) : null;

  return (
    <>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <WelcomePanel
        overall={hydrated ? summary.overall : 0}
        totalChecks={summary.totalChecks}
        possibleChecks={summary.possibleChecks}
        habitCount={habits.length}
        perfectDays={summary.perfectDays}
        todayDone={todayDone}
        onReset={resetDemo}
      />

      {/* ---------------- Habits ---------------- */}
      <section id="habits" aria-labelledby="habits-title" className="mt-20 sm:mt-28">
        <SectionHeading
          id="habits-title"
          eyebrow="01 / Habits"
          title="Your habits"
          text="Tap a day to mark it done. Each card shows how much of the week you have covered."
        />

        <section id="filters" aria-labelledby="filters-title" className="mt-8">
          <h3 id="filters-title" className="mb-3 font-mono text-xs uppercase tracking-widest text-subtle">
            Filter by category
          </h3>
          <CategoryFilter active={filter} counts={counts} onChange={setFilter} />
        </section>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {habits.length === 0 ? (
            <div className="sm:col-span-2">
              <EmptyState
                title="Your week is a blank page"
                message="All habits were removed. Add a new one, or bring back the demo week."
                actionLabel="Reset demo data"
                onAction={resetDemo}
              />
            </div>
          ) : visibleHabits.length === 0 ? (
            <div className="sm:col-span-2">
              <EmptyState
                title={`No ${filter} habits yet`}
                message="Try another category, or add one with the form."
                actionLabel="Show all habits"
                onAction={() => setFilter("All")}
              />
            </div>
          ) : (
            visibleHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                todayIndex={todayIndex}
                leaving={leavingIds.includes(habit.id)}
                onToggleDay={toggleDay}
                onRemove={removeHabit}
              />
            ))
          )}
          <AddHabitForm onAdd={addHabit} />
        </div>
      </section>

      {/* ---------------- Weekly progress ---------------- */}
      <section id="week" aria-labelledby="week-title" className="mt-20 sm:mt-28">
        <SectionHeading
          id="week-title"
          eyebrow="02 / Weekly progress"
          title="The week, cell by cell"
          text="Every row is a habit, every column a day. Fill the grid — the bars underneath show how complete each day is."
          aside={
            <p className="flex items-center gap-4 font-mono text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-3 rounded bg-lime" /> done
              </span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-3 rounded border border-line-strong bg-surface-2" /> not yet
              </span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-3 rounded border border-coral/60 bg-surface-2" /> today
              </span>
            </p>
          }
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          <div className="rounded-card border border-line bg-surface p-4 sm:p-6 lg:col-span-8">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="font-semibold">Habit heatmap</h3>
              <span className="rounded-full bg-lime-soft px-2.5 py-1 font-mono text-xs text-lime">
                {filter === "All" ? "All categories" : filter} · {visibleSummary.overall}%
              </span>
            </div>
            {visibleHabits.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted">Nothing to show for this filter yet.</p>
            ) : (
              <WeekGrid
                habits={visibleHabits}
                todayIndex={todayIndex}
                perDay={visibleSummary.perDay}
                onToggleDay={toggleDay}
              />
            )}
          </div>

          <div className="flex flex-col rounded-card border border-line bg-surface p-4 sm:p-6 lg:col-span-4">
            <h3 className="font-semibold">By category</h3>
            <p className="mt-1 text-sm text-muted">Completion across all habits in each area.</p>
            <ul className="mt-6 flex flex-1 flex-col justify-between gap-5">
              {CATEGORIES.map((cat) => {
                const stat = summary.categories.find((c) => c.id === cat.id)!;
                return (
                  <li key={cat.id}>
                    <div className="mb-2 flex items-baseline justify-between gap-2 text-sm">
                      <span className="flex items-center gap-2 font-medium">
                        <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: cat.color }} />
                        {cat.id}
                        <span className="text-xs text-subtle">{cat.blurb}</span>
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {stat.count === 0 ? "—" : `${stat.percent}%`}
                      </span>
                    </div>
                    <div
                      className="h-2 overflow-hidden rounded-full bg-white/[0.06]"
                      role="progressbar"
                      aria-label={`${cat.id} completion`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={stat.percent}
                    >
                      <div
                        className="h-full rounded-full transition-[width] duration-700 ease-out"
                        style={{ width: `${hydrated ? stat.percent : 0}%`, backgroundColor: cat.color }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------- Tips ---------------- */}
      <section id="tips" aria-labelledby="tips-title" className="mt-20 sm:mt-28">
        <SectionHeading
          id="tips-title"
          eyebrow="03 / Advice"
          title="Tips that actually stick"
          text="Tiny, science-backed nudges for building habits that survive a busy week."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-card border border-lime/30 bg-gradient-to-br from-lime/20 via-surface to-surface p-6 sm:col-span-2 lg:col-span-1 lg:row-span-2 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full bg-lime/20 blur-3xl"
            />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-widest text-lime">Your focus this week</p>
              <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                {focusMeta ? (
                  <>
                    Give <span className="font-serif font-normal italic" style={{ color: focusMeta.color }}>{focusMeta.id}</span>{" "}
                    a little more love.
                  </>
                ) : (
                  "Add a habit to get a personal tip."
                )}
              </h3>
            </div>
            <div className="relative">
              {focusMeta && focusArea && (
                <>
                  <p className="font-mono text-sm text-muted">
                    {focusArea.percent}% complete — your {summary.weakest ? "lowest" : "only"} area right now.
                  </p>
                  <p className="mt-3 leading-relaxed">{focusMeta.focusTip}</p>
                </>
              )}
            </div>
          </article>
          {TIPS.map((tip, i) => (
            <TipCard key={tip.id} index={i + 1} title={tip.title} body={tip.body} />
          ))}
        </div>
      </section>

      {/* ---------------- Statistics ---------------- */}
      <section id="stats" aria-labelledby="stats-title" className="mt-20 sm:mt-28">
        <SectionHeading
          id="stats-title"
          eyebrow="04 / Statistics"
          title="The numbers"
          text="A quick read on how this week is going overall."
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard
            label="Check-ins"
            value={`${summary.totalChecks}`}
            detail={`of ${summary.possibleChecks} possible this week`}
            progress={summary.overall}
            icon={<IconCheck />}
          />
          <StatCard
            label="Best streak"
            value={`${summary.bestStreak.days} ${summary.bestStreak.days === 1 ? "day" : "days"}`}
            detail={summary.bestStreak.habit ?? "Start a streak today"}
            accent="#FF8A65"
            icon={<IconFlame />}
          />
          <StatCard
            label="Perfect days"
            value={`${summary.perfectDays}/7`}
            detail="Days with every habit done"
            progress={Math.round((summary.perfectDays / 7) * 100)}
            accent="#C4B5FD"
            icon={<IconStar />}
          />
          <StatCard
            label="Strongest area"
            value={summary.strongest?.id ?? "—"}
            detail={summary.strongest ? `${summary.strongest.percent}% complete` : "No habits yet"}
            accent={summary.strongest ? getCategory(summary.strongest.id).color : undefined}
            icon={<IconTrophy />}
          />
        </div>
      </section>
    </>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  className: "size-4",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const IconCheck = () => (
  <svg {...iconProps}>
    <path d="M5 12.5l4.2 4.2L19 7" />
  </svg>
);
const IconFlame = () => (
  <svg {...iconProps}>
    <path d="M12 21c-3.9 0-7-2.7-7-6.5 0-4 4-6 4.5-10.5C13 6 14 9 14 11c1-.5 2-2 2-3.5 2 2 3 4.2 3 6.8 0 3.8-3.1 6.7-7 6.7Z" />
  </svg>
);
const IconStar = () => (
  <svg {...iconProps}>
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
  </svg>
);
const IconTrophy = () => (
  <svg {...iconProps}>
    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" />
  </svg>
);
