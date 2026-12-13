# Wellness Week — Healthy Habit Tracker

A one-week habit tracker: choose a handful of healthy habits, tap the days you show up, and watch the week fill with colour.

**Live demo:** https://your-project.vercel.app _(replace with your Vercel link)_

## Purpose

Final project for the Web Design course. The goal is a polished, responsive, accessible front-end application built with modern tools — no backend, no database, no login. All data lives in a typed TypeScript array and in React state.

## Features

- **Welcome panel** with a large animated ring showing overall weekly progress
- **Habit cards** — per-habit progress ring, streak counter and Mon–Sun day toggles
- **Add / remove habits** with a small validated form (name + category)
- **Category filter** — Health, Mind, Fitness, Nutrition, Sleep
- **Weekly heatmap** (habits × days) with animated cells, a "today" marker and daily completion bars
- **Category breakdown** with progress bars
- **Personalised focus tip** for your weakest area, plus general habit advice
- **Statistics cards** — check-ins, best streak, perfect days, strongest area
- **Empty states** for an empty filter or when every habit is removed
- **Reset demo data** button
- Progress is saved in `localStorage` (safe fallback if storage is unavailable)
- Mobile-first layout (360 px → desktop), keyboard accessible, respects `prefers-reduced-motion`

## Technologies

- [Next.js](https://nextjs.org/) (App Router) + React
- TypeScript
- Tailwind CSS v4 + a small hand-written `globals.css` (custom properties, selectors, pseudo-classes)
- `next/font` (Bricolage Grotesque, Instrument Serif, JetBrains Mono) and `next/image`

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/serazenith/wellness-week.git
cd wellness-week
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/          layout.tsx, page.tsx, globals.css
  components/   Header, WelcomePanel, HabitTracker, HabitCard, CategoryFilter,
                AddHabitForm, WeekGrid, ProgressRing, TipCard, StatCard, EmptyState, Footer
  data/         habits.ts — types and demo data
  lib/          stats.ts — progress and streak calculations
public/         illustration-week.svg
```

## Author

Serzhan Amanbay — Web Design course, 2026
