import Image from "next/image";
import ProgressRing from "./ProgressRing";

export interface WelcomePanelProps {
  overall: number;
  totalChecks: number;
  possibleChecks: number;
  habitCount: number;
  perfectDays: number;
  /** "3/7" for today, or null before the client knows the date. */
  todayDone: string | null;
  onReset: () => void;
}

export default function WelcomePanel({
  overall,
  totalChecks,
  possibleChecks,
  habitCount,
  perfectDays,
  todayDone,
  onReset,
}: WelcomePanelProps) {
  const remaining = Math.max(0, possibleChecks - totalChecks);

  return (
    <section id="welcome" aria-labelledby="welcome-title" className="grid gap-4 lg:grid-cols-12">
      {/* intro card */}
      <div className="dot-grid relative flex flex-col overflow-hidden rounded-card border border-line bg-surface lg:col-span-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-lime/20 blur-3xl"
        />
        <div className="relative z-10 flex flex-col gap-6 p-6 sm:p-10">
          <p className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-bg/60 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted">
            <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-lime" />
            Your week at a glance
          </p>
          <h1
            id="welcome-title"
            className="text-[2.75rem] leading-[0.95] font-bold tracking-[-0.03em] sm:text-6xl lg:text-7xl"
          >
            Seven days.
            <br />
            Small rituals.
            <br />
            <span className="font-serif font-normal italic tracking-normal text-lime">Big shift.</span>
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Pick a handful of healthy habits, tap a day when you show up, and watch your week fill with colour.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#add-habit"
              className="btn inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 font-semibold text-bg transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_var(--lime)]"
            >
              Add a habit
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg/40 px-5 py-3 font-semibold transition-colors hover:border-ink"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Reset demo data
            </button>
          </div>
        </div>
        <div className="relative mt-auto flex justify-end">
          <Image
            src="/illustration-week.svg"
            alt="Illustration of a young sprout growing from seven colourful sunrise arcs, one arc for each day of the week"
            width={480}
            height={360}
            priority
            className="-mt-6 h-auto w-[85%] max-w-[26rem] sm:-mt-16 sm:w-[60%] lg:-mt-24 lg:w-[58%]"
          />
        </div>
      </div>

      {/* progress card — the hero metric */}
      <div className="relative flex flex-col overflow-hidden rounded-card border border-line bg-surface p-6 sm:p-8 lg:col-span-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/15 blur-3xl"
        />
        <div className="relative flex items-center justify-between">
          <h2 className="text-sm font-semibold">Week progress</h2>
          <span className="font-mono text-xs text-subtle">all habits</span>
        </div>

        <ProgressRing
          value={overall}
          label="Overall weekly progress"
          size={240}
          stroke={18}
          className="relative mx-auto my-6 w-56 drop-shadow-[0_0_24px_rgb(200_241_53/0.25)] sm:w-64 lg:w-72"
        >
          <span className="text-6xl font-bold tracking-tighter sm:text-7xl">
            {overall}
            <span className="text-3xl text-muted">%</span>
          </span>
          <span className="mt-1 font-mono text-xs text-muted">
            {totalChecks} / {possibleChecks} check-ins
          </span>
        </ProgressRing>

        <dl className="relative mt-auto grid grid-cols-3 gap-2 rounded-2xl border border-line bg-bg/50 p-3 text-center">
          <div>
            <dt className="font-mono text-[0.6rem] uppercase tracking-widest text-subtle">Habits</dt>
            <dd className="mt-1 text-xl font-bold">{habitCount}</dd>
          </div>
          <div className="border-x border-line">
            <dt className="font-mono text-[0.6rem] uppercase tracking-widest text-coral">Today</dt>
            <dd className="mt-1 text-xl font-bold">{todayDone ?? "–"}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.6rem] uppercase tracking-widest text-subtle">To go</dt>
            <dd className="mt-1 text-xl font-bold">{remaining}</dd>
          </div>
        </dl>
        <p className="relative mt-3 text-center text-xs text-subtle">
          {perfectDays > 0
            ? `${perfectDays} perfect ${perfectDays === 1 ? "day" : "days"} so far — keep the chain going.`
            : "No perfect day yet — one full column makes the first."}
        </p>
      </div>
    </section>
  );
}
