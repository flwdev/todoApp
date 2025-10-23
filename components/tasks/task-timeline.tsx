"use client";

import type { Task } from "@/types/task";
import { format } from "date-fns";
import { CalendarRange, Clock } from "lucide-react";
import { clsx } from "clsx";

type TaskTimelineProps = {
  tasks: Task[];
};

export const TaskTimeline = ({ tasks }: TaskTimelineProps) => {
  const upcoming = tasks
    .filter((task) => task.dueDate)
    .sort((a, b) => {
      if (!a.dueDate || !b.dueDate) return 0;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    })
    .slice(0, 6);

  const unscheduled = tasks.filter((task) => !task.dueDate).slice(0, 4);

  if (!upcoming.length && !unscheduled.length) {
    return null;
  }

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <CalendarRange className="size-5 text-brand-light" />
          Timeline view
        </div>
        <p className="text-xs uppercase tracking-[0.4rem] text-slate-500">
          Sequencing clarity
        </p>
      </header>

      {upcoming.length ? (
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {upcoming.map((task) => (
            <div
              key={task.id}
              className={clsx(
                "relative flex flex-col gap-2 rounded-2xl border border-slate-800 px-4 py-4",
                "bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950/80"
              )}
            >
              <span className="text-xs uppercase tracking-widest text-brand-light">
                Due {task.dueDate ? format(new Date(task.dueDate), "MMM d") : "TBD"}
              </span>
              <h3 className="text-sm font-semibold text-white">{task.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-3">
                {task.description || "Captured without extra context yet."}
              </p>
              <footer className="flex items-center justify-between text-xs text-slate-400">
                <span className="uppercase tracking-widest">
                  {task.priority} priority
                </span>
                <span className="uppercase tracking-widest">
                  {task.status.replace("-", " ")}
                </span>
              </footer>
            </div>
          ))}
        </div>
      ) : null}

      {unscheduled.length ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-800 bg-slate-900/60 px-4 py-4">
          <header className="flex items-center gap-2 text-xs uppercase tracking-[0.3rem] text-slate-500">
            <Clock className="size-4 text-slate-400" />
            Unscheduled captures
          </header>
          <div className="mt-3 grid gap-2 md:grid-cols-2">
            {unscheduled.map((task) => (
              <div
                key={task.id}
                className="rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-300"
              >
                <p className="font-semibold text-white">{task.title}</p>
                <p className="mt-1 line-clamp-3 text-slate-400">
                  {task.description || "Add next steps to schedule this soon."}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
};
