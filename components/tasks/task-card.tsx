"use client";

import type { Task } from "@/types/task";
import { useTaskStore } from "@/lib/task-store";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/constants";
import { clsx } from "clsx";
import {
  AlarmClock,
  CalendarClock,
  Check,
  Flame,
  MoreVertical,
  Pause,
  XCircle
} from "lucide-react";
import { format, formatDistanceToNow, isPast } from "date-fns";
import { useMemo, useState } from "react";

const priorityBadgeStyles: Record<Task["priority"], string> = {
  low: "text-emerald-200 border-emerald-400/50 bg-emerald-400/10",
  medium: "text-amber-200 border-amber-400/50 bg-amber-400/10",
  high: "text-orange-200 border-orange-400/50 bg-orange-400/10",
  critical: "text-rose-200 border-rose-400/60 bg-rose-500/15"
};

type TaskCardProps = {
  task: Task;
};

export const TaskCard = ({ task }: TaskCardProps) => {
  const { updateTask, deleteTask, moveTask, toggleTaskCompletion } =
    useTaskStore((state) => ({
      updateTask: state.updateTask,
      deleteTask: state.deleteTask,
      moveTask: state.moveTask,
      toggleTaskCompletion: state.toggleTaskCompletion
    }));

  const [showActions, setShowActions] = useState(false);

  const dueDateLabel = useMemo(() => {
    if (!task.dueDate) return "No due date";
    const due = new Date(task.dueDate);
    const formatted = format(due, "MMM d");
    if (isPast(due) && task.status !== "done") {
      return `${formatted} • overdue`;
    }
    return `${formatted} • ${formatDistanceToNow(due, { addSuffix: true })}`;
  }, [task.dueDate, task.status]);

  const handleStatusChange = (nextStatus: Task["status"]) => {
    moveTask(task.id, nextStatus);
  };

  const handlePriorityCycle = () => {
    const currentIdx = TASK_PRIORITIES.findIndex(
      (option) => option.value === task.priority
    );
    const next =
      TASK_PRIORITIES[(currentIdx + 1) % TASK_PRIORITIES.length].value;
    updateTask(task.id, { priority: next });
  };

  return (
    <div className="group relative flex flex-col gap-3 rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 transition hover:border-brand-light/60 hover:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <button
            onClick={() => toggleTaskCompletion(task.id)}
            className={clsx(
              "inline-flex items-center gap-2 text-left",
              "rounded-full px-3 py-1 text-sm font-medium",
              task.status === "done"
                ? "bg-emerald-500/15 text-emerald-200 border border-emerald-400/50"
                : "bg-slate-800 text-slate-200 border border-slate-700"
            )}
          >
            {task.status === "done" ? (
              <>
                <Check className="size-4" />
                Marked shipped
              </>
            ) : (
              <>
                <Flame className="size-4 text-brand-light" />
                Tap to mark shipped
              </>
            )}
          </button>
          <h3 className="mt-3 text-lg font-semibold text-white">{task.title}</h3>
          {task.description ? (
            <p className="mt-1 text-sm text-slate-300">{task.description}</p>
          ) : null}
        </div>
        <div className="relative">
          <button
            onClick={() => setShowActions((prev) => !prev)}
            className="rounded-full border border-transparent p-2 text-slate-400 transition hover:border-slate-600 hover:text-white"
          >
            <MoreVertical className="size-4" />
          </button>
          {showActions ? (
            <div className="absolute right-0 top-9 z-20 w-40 rounded-xl border border-slate-700 bg-slate-900/95 p-2 text-sm text-slate-200 shadow-lg backdrop-blur">
              <button
                onClick={() => {
                  setShowActions(false);
                  handlePriorityCycle();
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-slate-800/80"
              >
                <Flame className="size-4 text-amber-300" />
                Cycle priority
              </button>
              <button
                onClick={() => {
                  setShowActions(false);
                  updateTask(task.id, { status: "blocked" });
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-slate-800/80"
              >
                <Pause className="size-4 text-rose-300" />
                Flag as blocked
              </button>
              <button
                onClick={() => {
                  setShowActions(false);
                  deleteTask(task.id);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-rose-200 hover:bg-rose-500/20 hover:text-rose-100"
              >
                <XCircle className="size-4" />
                Delete task
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
        <span
          className={clsx(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-semibold uppercase tracking-wider",
            priorityBadgeStyles[task.priority]
          )}
        >
          <Flame className="size-3" />
          {task.priority}
        </span>
        {task.dueDate ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 uppercase tracking-wider text-slate-300">
            <CalendarClock className="size-3 text-brand-light" />
            {dueDateLabel}
          </span>
        ) : null}
        <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 uppercase tracking-wider text-slate-300">
          <AlarmClock className="size-3 text-brand-light" />
          Focus {Math.round(task.focusScore * 100)}%
        </span>
      </div>

      {task.tags.length ? (
        <div className="flex flex-wrap gap-2">
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs uppercase tracking-widest text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}

      <label className="flex items-center gap-2 rounded-2xl border border-slate-700/60 bg-slate-900/80 px-3 py-2 text-xs uppercase tracking-widest text-slate-400 transition hover:border-brand/50 hover:text-brand-light">
        Status
        <select
          value={task.status}
          onChange={(event) =>
            handleStatusChange(event.target.value as Task["status"])
          }
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-2 py-1 text-sm capitalize text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand"
        >
          {TASK_STATUSES.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
};
