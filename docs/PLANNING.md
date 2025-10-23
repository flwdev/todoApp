# Planning Log

## Inputs

- Client brief in `description.md` requesting a to-do app deployed to Vercel, heavy emphasis on async communication, rapid shipping, and transparency into AI-assisted workflow.
- Preferred stack: Next.js, React, Express, Tailwind CSS, Supabase. Optional productivity multipliers encouraged.
- Deliverables: live app, prompt history, planning artifact, GitHub repo, optional Loom & extras.

## Objectives

1. Build a modern to-do experience that feels on-brand for an async, operator-centric workflow.
2. Showcase fast iteration with thoughtful UX touches (focus mode, insights, filters).
3. Keep state local-first for the demo while leaving hooks for Supabase or other persistence.
4. Produce documentation that demonstrates systematic reasoning.

## Constraints & Decisions

- Environment is offline, so focus on crafting the codebase; deployment and package installation will happen outside the sandbox.
- Chose **Next.js App Router + Tailwind** to align with the stated stack.
- Client asked for creative interpretation → leaned into “FocusFlow” motif with focus score, timeline, async language.
- Opted for Zustand over Express/Supabase for the core demo to keep velocity high. Documented how to extend.

## Development Plan

1. Scaffold project config (Next, Tailwind, linting, Vitest hooks) and base styling.
2. Model domain – task types, seed data, Zustand store with filters and persistence.
3. Implement UI surface: insights, composer, filters, kanban columns, timeline/focus mode.
4. Produce docs (README, planning log, prompt log placeholder) and summarize next steps.

## Execution Notes

- Store persistence uses `zustand` + `localStorage` with a memory fallback for SSR consistency.
- Focus score is computed from priority + due date + status to drive the “focus mode” UI.
- Sample data lives in `data/sample-tasks.ts` so the demo feels alive immediately.
- All components are client-side; server components kept minimal for clarity.

## Follow-Up Ideas

- Swap local storage for Supabase and add optimistic updates for multi-session usage.
- Layer in authentication (Clerk/Auth.js) and team workspaces so the board scales.
- Integrate Loom + ClickUp style share links directly in the composer for richer context.
- Capture AI prompt history in `docs/PROMPTS.md` as the project evolves.
