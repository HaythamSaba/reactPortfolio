// Case study content, keyed by slug (the segment after /projects/ in the
// route). Shared by the generic CaseStudy page component so a future case
// study (e.g. Kova Studio) only needs a new entry here, not a new page.
export const caseStudies = {
  habitflow: {
    title: "HabitFlow",
    summary:
      "A gamified habit tracker where every check-in earns XP, builds streaks and unlocks achievements. My first full-stack app, built from scratch.",
    meta: {
      role: "Solo: product, design, frontend, database",
      timeline: "About 40 days",
      stack: [
        "React",
        "TypeScript",
        "Supabase (PostgreSQL)",
        "React Query",
        "Zustand",
        "Zod",
        "Tailwind CSS",
        "Framer Motion",
        "Recharts",
      ],
      links: [
        { label: "Live site", href: "https://habitflow-hs.vercel.app/" },
        { label: "Code", href: "https://github.com/HaythamSaba/habitflow" },
      ],
    },
    screenshots: {
      dashboard: {
        src: "/case-studies/habitflow/dashboard.webp",
        alt: "HabitFlow dashboard showing level progress, today's habits, and quick stats for active habits, best streak and total points",
      },
      achievements: {
        src: "/case-studies/habitflow/achievements.webp",
        alt: "HabitFlow achievements page showing overall progress and the first unlocked achievement, 'First Step'",
      },
      stats: {
        src: "/case-studies/habitflow/stats.webp",
        alt: "HabitFlow analytics page showing active habits, completions, average rate, longest streak and an activity calendar heatmap",
      },
    },
    whyIBuiltIt: [
      "I wanted to build one complete product on my own, from an empty repo to the final details. Not a UI on top of mock data, but a real app with a database, authentication and data that has to stay correct.",
      "My goal was to get good at the parts frontend tutorials skip: fetching and caching data, keeping the UI in sync with the database, and handling real database issues. I also wanted to see how features connect, and how one small change can affect everything around it.",
      "And I wanted to make the product decisions myself: which features exist, how they behave, and why.",
    ],
    coreLoop: {
      intro:
        "Everything in HabitFlow starts with one action: checking in a habit. Each check-in earns XP, and XP adds up to levels. Checking in on consecutive days builds a streak. Achievements unlock on their own for milestones like creating a first habit or checking in every habit before midday.",
      outro:
        "One check-in starts three updates, and the dashboard shows the result of all of them. On the site, this diagram sits next to a screenshot of the achievements screen.",
    },
    keyDecisions: [
      {
        title: "Supabase instead of a custom backend.",
        body: "Supabase gave me PostgreSQL, authentication and an API without building a server from scratch. As a frontend developer, that meant I could spend my time on the product and the data model instead of infrastructure, while still working with a real relational database.",
      },
      {
        title: "Design the data flow around one action.",
        body: "A single check-in changes a lot: the habit's completion, XP, possibly the level, possibly an achievement, the streak and the stats. I treated the check-in as the centre of the app, and made sure values derived from it, like streaks, are calculated in one shared place that every screen reads from, so no screen can show a different number.",
      },
      {
        title: "Server state and UI state kept apart.",
        body: "Everything that lives in the database (habits, completions, categories, achievements, XP) goes through React Query, with over 20 query and mutation hooks. Zustand holds only UI state: the auth session flags, the confetti celebration and the app-wide confirm dialog. No store keeps its own copy of server data, so nothing can drift out of sync with the cache.",
      },
      {
        title: "Achievements that unlock themselves.",
        body: 'There is no "claim" button. Achievement rules (first habit created, all habits checked in before midday, streak milestones) are checked automatically on sign-in, when the number of habits changes, and after every check-in. The check runs against data the server has confirmed, not the optimistic UI, so a check-in the server rejects can never earn a reward. When an achievement unlocks, a toast appears right away.',
      },
    ],
    zodNote:
      "Every form (habits, categories, login and sign-up) validates its input with a Zod schema through react-hook-form, so invalid data is rejected before any request reaches Supabase.",
    pullQuote: "One check-in ripples through the whole app.",
    challenges: [
      {
        title: "Page refreshes returned a 404 on Vercel.",
        paragraphs: [
          "HabitFlow is a single-page app, so routes like the dashboard only exist in the browser. Refreshing or opening a direct link asked Vercel for a file that didn't exist. I fixed it with a rewrite rule in vercel.json that sends every path to index.html and lets the client-side router resolve the route.",
        ],
      },
      {
        title: "Five streak counters that disagreed.",
        paragraphs: [
          "Early on, streaks were calculated separately in five places: the habit card, the habits page stats, the dashboard card, the analytics hook and the activity heatmap. They drifted apart. Checking in twice on the same day could reset the streak on the habits page, the heatmap's streak was almost always stuck at 0, and the dashboard badge read from a query that check-ins never refreshed, so it showed a stale number.",
          "I found it by checking in once and comparing the streak in four different places on screen. They didn't match. I deleted the duplicated logic and moved everything into one streak module that every screen now reads from. It counts days in the user's local time, only counts a day once the daily target is met, and treats today as \"in progress\" instead of broken. 17 Vitest unit tests cover it.",
        ],
      },
    ],
    results: {
      intro:
        "HabitFlow is live and complete: sign-up and login, habit creation, daily check-ins, XP and levels, streaks, auto-unlocking achievements, and a stats view built on a custom hook. It has dark mode across all pages, including authentication, and 17 Vitest unit tests cover the streak logic.",
      lighthouse: [
        { metric: "Performance", score: "95+" },
        { metric: "Accessibility", score: "100" },
        { metric: "Best Practices", score: "100" },
        { metric: "SEO", score: "100" },
      ],
    },
    whatNext: [
      {
        title: "Shareable progress.",
        body: "Let users show what they've achieved outside the app, for example a share card or public profile with their level, streaks and achievements. Social proof keeps people motivated and brings new users in.",
      },
      {
        title: "Usage analytics.",
        body: "Track which habits get abandoned and when, to decide which features to improve first.",
      },
    ],
    footer: {
      live: "https://habitflow-hs.vercel.app/",
      code: "https://github.com/HaythamSaba/habitflow",
    },
    seo: {
      title: "HabitFlow case study | Haytham Saba",
      description:
        "How HabitFlow's check-in, XP, streak and achievement systems fit together, the product decisions behind them, and the results: a gamified habit tracker built solo with React, TypeScript and Supabase.",
    },
  },
};

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null;
}
