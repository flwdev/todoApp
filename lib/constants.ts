import type { TaskPriority, TaskStatus } from "@/types/task";

export const TASK_STATUSES: Array<{
  label: string;
  value: TaskStatus;
}> = [
  { label: "Backlog", value: "backlog" },
  { label: "Next Up", value: "next" },
  { label: "In Progress", value: "in-progress" },
  { label: "Blocked", value: "blocked" },
  { label: "Done", value: "done" }
];

export const TASK_PRIORITIES: Array<{
  label: string;
  value: TaskPriority;
}> = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
  { label: "Critical", value: "critical" }
];
