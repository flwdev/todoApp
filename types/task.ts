export type TaskPriority = "low" | "medium" | "high" | "critical";

export type TaskStatus = "backlog" | "next" | "in-progress" | "blocked" | "done";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  tags: string[];
  createdAt: string;
  completedAt?: string;
  focusScore: number;
}

export interface TaskFilters {
  search: string;
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  tag: string | "all";
  due: "all" | "today" | "week" | "overdue";
}
