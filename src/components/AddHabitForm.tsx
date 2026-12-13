"use client";

import { useState, type FormEvent } from "react";
import { CATEGORY_IDS, type Category } from "@/data/habits";

export interface AddHabitFormProps {
  onAdd: (name: string, category: Category) => void;
}

const MAX_LENGTH = 40;

export default function AddHabitForm({ onAdd }: AddHabitFormProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>("Health");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please give your habit a name.");
      return;
    }
    onAdd(trimmed, category);
    setName("");
    setError(null);
  }

  return (
    <form
      id="add-habit"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="add-habit-title"
      className="flex flex-col gap-4 rounded-card border border-dashed border-line-strong bg-surface/40 p-5 lg:col-span-2"
    >
      <div>
        <h3 id="add-habit-title" className="text-lg font-semibold tracking-tight">
          New habit
        </h3>
        <p className="text-sm text-muted">Small and specific works best.</p>
      </div>

      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:items-start">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="habit-name" className="text-sm font-medium">
          Habit name
        </label>
        <input
          id="habit-name"
          name="habit-name"
          type="text"
          value={name}
          maxLength={MAX_LENGTH}
          placeholder="e.g. Ten minutes of sunlight"
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "habit-name-error" : undefined}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          className={`w-full rounded-xl border bg-surface-2 px-3.5 py-2.5 text-ink placeholder:text-subtle transition-colors focus:border-lime ${
            error ? "border-coral" : "border-line hover:border-line-strong"
          }`}
        />
        {error && (
          <p id="habit-name-error" role="alert" className="flex items-center gap-1.5 text-sm text-coral">
            <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7.5v5M12 16h.01" strokeLinecap="round" />
            </svg>
            {error}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="habit-category" className="text-sm font-medium">
          Category
        </label>
        <div className="relative">
          <select
            id="habit-category"
            name="habit-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="w-full appearance-none rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 pr-10 text-ink transition-colors hover:border-line-strong focus:border-lime"
          >
            {CATEGORY_IDS.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      </div>

      <button
        type="submit"
        className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 lg:self-start lg:px-8 font-semibold text-bg transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_var(--lime)] active:translate-y-0"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
        Add habit
      </button>
    </form>
  );
}
