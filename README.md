# FocusFlow Todos

A pragmatic to-do workspace that leans into async updates, rapid iteration, and transparent workflows. This project is the demo implementation for the influencer ops test project brief.

## Features

- **Task composer** with priority, due date, and tagging that automatically estimates a focus score.
- **Columnar board** for backlog, next up, in-progress, blocked, and shipped tasks.
- **Persistent state** with local-first storage powered by Zustand + localStorage.
- **Insight widgets** that surface focus index, overdue work, and shipped velocity.
- **Timeline view** for upcoming deliverables and unscheduled captures.
- **Creative touches** such as focus mode, async-friendly copy, and quick reset to seeded demo data.

## Tech Stack

- [Next.js 14](https://nextjs.org/) with the App Router
- [React 18](https://react.dev/) and Suspense
- [Tailwind CSS](https://tailwindcss.com/) for design system primitives
- [Zustand](https://github.com/pmndrs/zustand) for client state management
- [date-fns](https://date-fns.org/) for scheduling helpers
- [Lucide](https://lucide.dev/) for iconography

## Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` to explore the workspace. Use the composer at the top to add tasks, tweak filters to slice the board, and tap the focus mode strip to lock in the next ship.

### Available Scripts

- `npm run dev` – Start the Next dev server.
- `npm run build` – Create the production build.
- `npm start` – Serve the production build.
- `npm run lint` – Lint with ESLint.
- `npm run typecheck` – Type-check with `tsc`.
- `npm test` – Run Vitest (no tests yet; scaffolded for extension).
- `npm run format` – Format with Prettier.

## Deployment

1. Push the repository to GitHub.
2. Connect the repo to Vercel.
3. Set the build command to `npm run build` and the output directory to `.next`.

State is stored client-side (localStorage) so no environment variables are required. Swap in Supabase or another backend by replacing the `useTaskStore` implementation.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout + global styles
│   └── page.tsx         # Entry point rendering the dashboard
├── components/
│   ├── task-dashboard.tsx
│   └── tasks/           # Composer, filters, insights, timeline, cards
├── data/
│   └── sample-tasks.ts  # Demo tasks to showcase the UX
├── lib/
│   ├── constants.ts     # Shared status/priority constants
│   └── task-store.ts    # Zustand store + selectors
└── types/
    └── task.ts          # Type definitions shared across the app
```

## Notes & Next Steps

- Swap local storage for Supabase or another backend to make tasks shareable.
- Add authentication and multi-user workspaces to reflect production requirements.
- Replace the static seeded tasks with a Supabase edge function for cross-environment demos.
