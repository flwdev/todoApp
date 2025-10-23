import { sampleTasks } from "@/data/sample-tasks";
import type { Task, TaskFilters, TaskPriority, TaskStatus } from "@/types/task";
import { addDays, differenceInCalendarDays, isBefore } from "date-fns";
import { create } from "zustand";
import { createJSONStorage, persist, StateStorage } from "zustand/middleware";

type CreateTaskInput = {
  title: string;
  description?: string;
  priority: TaskPriority;
  status?: TaskStatus;
  dueDate?: string;
  tags?: string[];
};

type UpdateTaskInput = Partial<
  Omit<Task, "id" | "createdAt" | "focusScore">
> & {
  focusScore?: number;
};

interface TaskStore {
  tasks: Task[];
  filters: TaskFilters;
  initialized: boolean;
  addTask: (input: CreateTaskInput) => Task;
  updateTask: (taskId: string, input: UpdateTaskInput) => void;
  deleteTask: (taskId: string) => void;
  moveTask: (taskId: string, status: TaskStatus) => void;
  toggleTaskCompletion: (taskId: string) => void;
  archiveCompleted: () => void;
  resetWithSamples: () => void;
  setFilters: (filters: Partial<TaskFilters>) => void;
  resetFilters: () => void;
}

const defaultFilters: TaskFilters = {
  search: "",
  status: "all",
  priority: "all",
  tag: "all",
  due: "all"
};

const memoryStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {}
};

const randomBetween = (min: number, max: number) =>
  Math.round((Math.random() * (max - min) + min) * 100) / 100;

const priorityWeight: Record<TaskPriority, number> = {
  low: 0.2,
  medium: 0.4,
  high: 0.65,
  critical: 0.85
};

const computeFocusScore = (task: {
  priority: TaskPriority;
  dueDate?: string;
  status: TaskStatus;
}) => {
  let score = 0.3 + priorityWeight[task.priority];

  if (task.dueDate) {
    const due = new Date(task.dueDate);
    const today = new Date();
    const diff = differenceInCalendarDays(due, today);

    if (diff <= 0) {
      score += 0.25;
    } else if (diff <= 2) {
      score += 0.2;
    } else if (diff <= 7) {
      score += 0.1;
    } else {
      score -= 0.05;
    }
  } else {
    score -= 0.05;
  }

  if (task.status === "done") {
    score = Math.max(0.1, score - 0.6);
  }

  return Math.min(1, Math.max(0, Number(score.toFixed(2))));
};

const getStorage = () =>
  createJSONStorage(() =>
    typeof window === "undefined" ? memoryStorage : window.localStorage
  );

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: sampleTasks,
      filters: defaultFilters,
      initialized: false,
      addTask: (input) => {
        const now = new Date();
        const id =
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `task-${Math.random().toString(36).slice(2, 10)}`;

        const status = input.status ?? "next";
        const dueDate =
          input.dueDate ??
          addDays(now, input.priority === "critical" ? 1 : 3)
            .toISOString()
            .slice(0, 10);
        const baseFocus = computeFocusScore({
          priority: input.priority,
          dueDate,
          status
        });
        const task: Task = {
          id,
          title: input.title,
          description: input.description?.trim(),
          status,
          priority: input.priority,
          dueDate,
          tags: input.tags?.length ? input.tags : [],
          createdAt: now.toISOString(),
          focusScore: Math.min(
            1,
            Number((baseFocus + randomBetween(0, 0.05)).toFixed(2))
          )
        };

        set((state) => ({
          tasks: [task, ...state.tasks],
        }));

        return task;
      },
      updateTask: (taskId, input) =>
        set((state) => ({
          tasks: state.tasks.map((task) => {
            if (task.id !== taskId) return task;
            const updated = {
              ...task,
              ...input,
              focusScore:
                input.focusScore ??
                computeFocusScore({
                  priority: input.priority ?? task.priority,
                  dueDate: input.dueDate ?? task.dueDate,
                  status: input.status ?? task.status
                })
            };
            if (updated.status === "done" && !updated.completedAt) {
              updated.completedAt = new Date().toISOString();
            }
            if (updated.status !== "done") {
              updated.completedAt = undefined;
            }
            return updated;
          })
        })),
      deleteTask: (taskId) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId)
        })),
      moveTask: (taskId, status) => {
        const task = get().tasks.find((t) => t.id === taskId);
        if (!task) return;
        get().updateTask(taskId, { status });
      },
      toggleTaskCompletion: (taskId) => {
        const task = get().tasks.find((t) => t.id === taskId);
        if (!task) return;
        const nextStatus = task.status === "done" ? "next" : "done";
        get().updateTask(taskId, {
          status: nextStatus,
          completedAt: nextStatus === "done" ? new Date().toISOString() : undefined
        });
      },
      archiveCompleted: () =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.status !== "done")
        })),
      resetWithSamples: () => {
        set({
          tasks: sampleTasks.map((task) => ({
            ...task,
            focusScore: computeFocusScore(task)
          })),
          filters: defaultFilters,
          initialized: true
        });
      },
      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters }
        })),
      resetFilters: () =>
        set(() => ({
          filters: defaultFilters
        }))
    }),
    {
      name: "focusflow-task-store",
      storage: getStorage(),
      partialize: ({ tasks, filters, initialized }) => ({
        tasks,
        filters,
        initialized
      })
    }
  )
);

export const selectFilteredTasks = (filters: TaskFilters) => {
  const { search, status, priority, tag, due } = filters;
  return (task: Task) => {
    if (
      search &&
      !task.title.toLowerCase().includes(search.toLowerCase()) &&
      !task.description?.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }

    if (status !== "all" && task.status !== status) return false;
    if (priority !== "all" && task.priority !== priority) return false;
    if (tag !== "all" && !task.tags.includes(tag)) return false;

    if (due !== "all") {
      if (!task.dueDate) return false;
      const dueDate = new Date(task.dueDate);
      const today = new Date();
      switch (due) {
        case "today":
          if (dueDate.toDateString() !== today.toDateString()) return false;
          break;
        case "week": {
          const endOfWeek = addDays(today, 7);
          if (dueDate < today || dueDate > endOfWeek) return false;
          break;
        }
        case "overdue":
          if (!isBefore(dueDate, today)) return false;
          break;
      }
    }

    return true;
  };
};
