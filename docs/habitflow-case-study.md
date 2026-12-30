# HabitFlow case study (draft)

Dec 30, 2026 · @Haytham

## How the page is laid out

The case study is its own page (for example `/projects/habitflow`), opened from a “Read case study” button on the HabitFlow card. It reads top to bottom in about 3 minutes, in this order:

1. **Header:** title, one-line summary, a meta row (role, timeline, stack, links) and a large screenshot.
2. **Why I built it:** 2–3 short paragraphs.
3. **The core loop:** how XP, levels, streaks and achievements connect, ideally as a small diagram.
4. **Key decisions:** 3–4 decisions, each as “what I chose” and “why”.
5. **Pull-quote:** one line in Cormorant italic on the cream band style, same as the Interlude.
6. **Challenges and fixes:** 1–2 real problems and how you solved them.
7. **Results:** Lighthouse scores and what shipped.
8. **What I’d do next:** 2–3 bullets.
9. **Footer links:** Live site, Code, back to projects.

Screenshots go between sections: dashboard after the header, achievements next to the core loop, stats next to results.

The text below is the draft for each section. Anything marked **\[Your input\]** needs your answer before it goes live.

## Header

**HabitFlow**

A gamified habit tracker where every check-in earns XP, builds streaks and unlocks achievements. My first full-stack app, built from scratch.

| Role | Timeline | Stack | Links |
| --- | --- | --- | --- |
| Solo: product, design, frontend, database | About 40 days | React, TypeScript, Supabase (PostgreSQL), React Query, Zustand, Zod, Tailwind CSS, Framer Motion, Recharts | [Live site](https://habitflow-hs.vercel.app/) · [Code](https://github.com/HaythamSaba/habitflow) |

## Why I built it

I wanted to build one complete product on my own, from an empty repo to the final details. Not a UI on top of mock data, but a real app with a database, authentication and data that has to stay correct.

My goal was to get good at the parts frontend tutorials skip: fetching and caching data, keeping the UI in sync with the database, and handling real database issues. I also wanted to see how features connect, and how one small change can affect everything around it.

And I wanted to make the product decisions myself: which features exist, how they behave, and why.

## The core loop

Everything in HabitFlow starts with one action: checking in a habit. Each check-in earns XP, and XP adds up to levels. Checking in on consecutive days builds a streak. Achievements unlock on their own for milestones like creating a first habit or checking in every habit before midday.

![Diagram: One check-in updates XP, streaks and achievements at once (HabitFlow core loop · one check-in, three updates)](images/chart-b157e4484a1fc172.png)

+ Check in a habit (highlighted)
+ XP added
+ Streak updated
+ Achievement check
+ Level may rise
+ Unlocks if earned
+ Dashboard and stats refresh
+ Check in a habit → Streak updated
+ Check in a habit → XP added
+ Check in a habit → Achievement check
+ XP added → Level may rise
+ Achievement check → Unlocks if earned
+ Dashboard and stats refresh ← Streak updated, Level may rise, Unlocks if earned

One check-in starts three updates, and the dashboard shows the result of all of them. On the site, this diagram sits next to a screenshot of the achievements screen.

## Key decisions

**1. Supabase instead of a custom backend.** Supabase gave me PostgreSQL, authentication and an API without building a server from scratch. As a frontend developer, that meant I could spend my time on the product and the data model instead of infrastructure, while still working with a real relational database.

**2. Design the data flow around one action.** A single check-in changes a lot: the habit’s completion, XP, possibly the level, possibly an achievement, the streak and the stats. I treated the check-in as the centre of the app, and made sure values derived from it, like streaks, are calculated in one shared place that every screen reads from, so no screen can show a different number.

**3. Server state and UI state kept apart.** Everything that lives in the database (habits, completions, categories, achievements, XP) goes through React Query, with over 20 query and mutation hooks. Zustand holds only UI state: the auth session flags, the confetti celebration and the app-wide confirm dialog. No store keeps its own copy of server data, so nothing can drift out of sync with the cache.

**4. Achievements that unlock themselves.** There is no “claim” button. Achievement rules (first habit created, all habits checked in before midday, streak milestones) are checked automatically on sign-in, when the number of habits changes, and after every check-in. The check runs against data the server has confirmed, not the optimistic UI, so a check-in the server rejects can never earn a reward. When an achievement unlocks, a toast appears right away.

Every form (habits, categories, login and sign-up) validates its input with a Zod schema through react-hook-form, so invalid data is rejected before any request reaches Supabase.

## Challenges and fixes

**Page refreshes returned a 404 on Vercel.** HabitFlow is a single-page app, so routes like the dashboard only exist in the browser. Refreshing or opening a direct link asked Vercel for a file that didn’t exist. I fixed it with a rewrite rule in `vercel.json` that sends every path to `index.html` and lets the client-side router resolve the route.

**Five streak counters that disagreed.** Early on, streaks were calculated separately in five places: the habit card, the habits page stats, the dashboard card, the analytics hook and the activity heatmap. They drifted apart. Checking in twice on the same day could reset the streak on the habits page, the heatmap’s streak was almost always stuck at 0, and the dashboard badge read from a query that check-ins never refreshed, so it showed a stale number.

I found it by checking in once and comparing the streak in four different places on screen. They didn’t match. I deleted the duplicated logic and moved everything into one streak module that every screen now reads from. It counts days in the user’s local time, only counts a day once the daily target is met, and treats today as “in progress” instead of broken. 17 Vitest unit tests cover it.

## Results

HabitFlow is live and complete: sign-up and login, habit creation, daily check-ins, XP and levels, streaks, auto-unlocking achievements, and a stats view built on a custom hook. It has dark mode across all pages, including authentication, and 17 Vitest unit tests cover the streak logic.

| Lighthouse (live site) | Score |
| --- | --- |
| Performance | 95+ |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

**Pull-quote for this page:** *“One check-in ripples through the whole app.”*

## What I’d do next

Two things I’d add next:

- **Shareable progress.** Let users show what they’ve achieved outside the app, for example a share card or public profile with their level, streaks and achievements. Social proof keeps people motivated and brings new users in.
- **Usage analytics.** Track which habits get abandoned and when, to decide which features to improve first.

## Open questions for Haytham

- [ ] Optional: how many XP per check-in and per level, if you want numbers in the core loop section
