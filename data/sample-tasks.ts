import type { Task } from "@/types/task";
import { addDays, formatISO, subDays } from "date-fns";

const now = new Date();

export const sampleTasks: Task[] = [
  {
    id: "task-obsidian-inbox",
    title: "Audit influencer waitlist survey data",
    description:
      "Pull the latest Typeform responses, tag top creators, and flag any high-signal answers for follow-up.",
    status: "in-progress",
    priority: "critical",
    dueDate: formatISO(addDays(now, 1), { representation: "date" }),
    tags: ["research", "growth"],
    createdAt: formatISO(subDays(now, 2)),
    focusScore: 0.86
  },
  {
    id: "task-airtable-sync",
    title: "Ship Airtable sync MVP",
    description:
      "Wire up Supabase edge function that mirrors Airtable base > Supabase > Next cache invalidation loop.",
    status: "next",
    priority: "high",
    dueDate: formatISO(addDays(now, 3), { representation: "date" }),
    tags: ["backend", "sync"],
    createdAt: formatISO(subDays(now, 1)),
    focusScore: 0.74
  },
  {
    id: "task-ux-flow",
    title: "Refine creator CRM flow",
    description:
      "Prototype filter chips and saved views, run by CX, and prep Loom for tomorrow's async standup replacement.",
    status: "backlog",
    priority: "medium",
    dueDate: formatISO(addDays(now, 5), { representation: "date" }),
    tags: ["ux", "product"],
    createdAt: formatISO(subDays(now, 3)),
    focusScore: 0.63
  },
  {
    id: "task-analytics-dash",
    title: "Instrument cohort analytics",
    description:
      "Add event hooks for referral attribution, pipe into Supabase analytics, and precompute weekly deltas.",
    status: "blocked",
    priority: "high",
    dueDate: formatISO(addDays(now, 2), { representation: "date" }),
    tags: ["analytics", "data"],
    createdAt: formatISO(subDays(now, 4)),
    focusScore: 0.51
  },
  {
    id: "task-ops-playbook",
    title: "Document ops playbook for new creators",
    description:
      "Outline async onboarding touchpoints and embed latest Loom links before Friday's drop.",
    status: "done",
    priority: "medium",
    dueDate: formatISO(subDays(now, 1), { representation: "date" }),
    tags: ["ops", "docs"],
    createdAt: formatISO(subDays(now, 5)),
    completedAt: formatISO(subDays(now, 1)),
    focusScore: 0.42
  }
];
