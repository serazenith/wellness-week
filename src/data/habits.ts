// Typed demo data for Wellness Week.
// Everything here is static: the app copies it into React state on load.

export type Category = "Health" | "Mind" | "Fitness" | "Nutrition" | "Sleep";

/** Seven booleans, Monday (index 0) to Sunday (index 6). */
export type WeekDays = [boolean, boolean, boolean, boolean, boolean, boolean, boolean];

export interface Habit {
  id: string;
  name: string;
  category: Category;
  days: WeekDays;
}

export interface CategoryMeta {
  id: Category;
  /** Accent colour used for dots, chips and bars. */
  color: string;
  blurb: string;
  /** Suggestion shown in the "focus" tip when this area is weakest. */
  focusTip: string;
}

export interface Tip {
  id: string;
  title: string;
  body: string;
}

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const DAY_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "Health",
    color: "#5EEAD4",
    blurb: "Everyday basics",
    focusTip: "Put your walking shoes by the door tonight so the first steps tomorrow cost nothing.",
  },
  {
    id: "Mind",
    color: "#C4B5FD",
    blurb: "Calm & focus",
    focusTip: "Try a 3-minute breathing break right after lunch: inhale 4, hold 4, exhale 6.",
  },
  {
    id: "Fitness",
    color: "#FF8A65",
    blurb: "Move your body",
    focusTip: "Shrink the workout: 10 squats and a 5-minute stretch still count as showing up.",
  },
  {
    id: "Nutrition",
    color: "#FCD34D",
    blurb: "Fuel well",
    focusTip: "Fill a 2-litre bottle in the morning and keep it in sight on your desk.",
  },
  {
    id: "Sleep",
    color: "#93A8FF",
    blurb: "Rest & recover",
    focusTip: "Set a 22:30 alarm called “screens off” — the bedtime habit starts an hour earlier.",
  },
];

export const CATEGORY_IDS: Category[] = CATEGORIES.map((c) => c.id);

export function getCategory(id: Category): CategoryMeta {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

const d = (...bits: (0 | 1)[]): WeekDays => bits.map(Boolean) as WeekDays;

export const INITIAL_HABITS: Habit[] = [
  { id: "water", name: "Drink 2 litres of water", category: "Nutrition", days: d(1, 1, 1, 0, 1, 0, 0) },
  { id: "stretch", name: "Morning stretch, 10 min", category: "Fitness", days: d(1, 0, 1, 1, 0, 0, 0) },
  { id: "meditate", name: "Meditate for 10 minutes", category: "Mind", days: d(1, 1, 0, 1, 1, 0, 0) },
  { id: "sleep", name: "Lights out before 23:00", category: "Sleep", days: d(0, 1, 1, 0, 1, 0, 0) },
  { id: "steps", name: "Walk 8,000 steps", category: "Health", days: d(1, 1, 1, 1, 0, 0, 0) },
  { id: "veggies", name: "Five portions of veggies", category: "Nutrition", days: d(0, 1, 0, 1, 1, 0, 0) },
  { id: "read", name: "Read 20 pages, no screens", category: "Mind", days: d(1, 0, 0, 1, 0, 0, 0) },
];

export const TIPS: Tip[] = [
  {
    id: "stack",
    title: "Stack it",
    body: "Attach a new habit to one you already do: “after I pour my coffee, I stretch for two minutes.”",
  },
  {
    id: "two-minutes",
    title: "Start with two minutes",
    body: "Make the first version so small it feels silly. Consistency first, intensity later.",
  },
  {
    id: "never-twice",
    title: "Never miss twice",
    body: "One empty cell is an accident. Two in a row is a new pattern — protect tomorrow.",
  },
  {
    id: "environment",
    title: "Design your space",
    body: "Make good habits obvious and bad ones invisible: water on the desk, phone in another room.",
  },
];

export const EMPTY_WEEK: WeekDays = [false, false, false, false, false, false, false];
