"use client";

import { Fragment, ReactNode, useMemo } from "react";
import { selectFilteredTasks, useTaskStore } from "@/lib/task-store";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskComposer } from "@/components/tasks/task-composer";
import { TaskFilters } from "@/components/tasks/task-filters";
import { TaskInsights } from "@/components/tasks/task-insights";
import { TaskTimeline } from "@/components/tasks/task-timeline";
import type { TaskStatus } from "@/types/task";
import { clsx } from "clsx";
import { CheckCircle, LayoutDashboard, PlayCircle } from "lucide-react";

const GROUPS: Array<{
  title: string;
  status: TaskStatus;
  accent: string;
  icon: ReactNode;
  blurb: string;
}> = [
  {
    title: "Backlog",
    status: "backlog",
    accent: "from-slate-900 via-slate-900 to-slate-950",
    icon: <LayoutDashboard className="size-4 text-brand-light" />,
    blurb: "Ideas and captures waiting to be triaged."
  },
  {
    title: "Next Up",
    status: "next",
    accent: "from-blue-900/60 via-slate-900 to-slate-950",
    icon: <PlayCircle className="size-4 text-brand-light" />,
    blurb: "Tasks you committed to knock out soon."
  },
  {
    title: "In Progress",
    status: "in-progress",
    accent: "from-indigo-900/50 via-slate-900 to-slate-950",
    icon: <PlayCircle className="size-4 text-emerald-300" />,
    blurb: "Actively being worked."
  },
  {
    title: "Blocked",
    status: "blocked",
    accent: "from-rose-900/60 via-slate-900 to-slate-950",
    icon: <CheckCircle className="size-4 text-rose-300" />,
    blurb: "Waiting on someone or something else."
  },
  {
    title: "Done",
    status: "done",
    accent: "from-emerald-900/60 via-slate-900 to-slate-950",
    icon: <CheckCircle className="size-4 text-emerald-300" />,
    blurb: "Shipped and archived with receipts."
  }
];

export const TaskDashboard = () => {
  const { tasks, filters, setFilters, archiveCompleted, resetWithSamples } =
    useTaskStore((state) => ({
      tasks: state.tasks,
      filters: state.filters,
      setFilters: state.setFilters,
      archiveCompleted: state.archiveCompleted,
      resetWithSamples: state.resetWithSamples
    }));

  const filteredTasks = useMemo(
    () => tasks.filter(selectFilteredTasks(filters)),
    [tasks, filters]
  );

  const uniqueTags = useMemo(() => {
    const values = new Set<string>();
    tasks.forEach((task) => task.tags.forEach((tag) => values.add(tag)));
    return Array.from(values).sort();
  }, [tasks]);

  const grouped = useMemo(() => {
    return GROUPS.map((group) => ({
      ...group,
      tasks: filteredTasks.filter((task) => task.status === group.status)
    }));
  }, [filteredTasks]);

  const focusTask = useMemo(() => {
    return filteredTasks
      .filter((task) => task.status !== "done")
      .sort((a, b) => b.focusScore - a.focusScore)[0];
  }, [filteredTasks]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-12 sm:px-8">
      <section className="flex flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.5rem] text-brand-light/70">
              FocusFlow
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Ship ready tasks. Iterate faster.
            </h1>
            <p className="mt-1 max-w-xl text-sm text-slate-300">
              A pragmatic to-do workspace with async-first rituals so you can
              capture, prioritize, and close loops without meetings.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => archiveCompleted()}
              className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Archive shipped tasks
            </button>
            <button
              onClick={() => resetWithSamples()}
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-card transition hover:bg-brand-dark"
            >
              Reset demo data
            </button>
          </div>
        </header>
        <TaskInsights tasks={tasks} filteredTasks={filteredTasks} />
        <TaskComposer />
        <TaskFilters
          filters={filters}
          setFilters={setFilters}
          tags={uniqueTags}
        />
        {focusTask ? (
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-brand/10 via-slate-900 to-slate-950/80 p-5 shadow-lg shadow-brand/20 transition hover:border-brand/40">
            <p className="text-xs uppercase tracking-widest text-brand-light">
              Focus mode
            </p>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {focusTask.title}
                </h2>
                {focusTask.description ? (
                  <p className="mt-1 text-sm text-slate-300">
                    {focusTask.description}
                  </p>
                ) : null}
              </div>
              <div className="flex items-center gap-4">
                <span className="rounded-full border border-brand/30 px-3 py-1 text-xs uppercase tracking-wide text-brand-light">
                  Focus score {Math.round(focusTask.focusScore * 100)}%
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {grouped.map((group) => (
          <article
            key={group.status}
            className={clsx(
              "flex min-h-[320px] flex-col gap-3 rounded-3xl border border-slate-800 p-4",
              "bg-gradient-to-br",
              group.accent
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                  <span className="inline-flex size-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900/60">
                    {group.icon}
                  </span>
                  {group.title}
                </h2>
                <p className="mt-1 text-xs text-slate-300">{group.blurb}</p>
              </div>
              <span className="text-sm font-mono text-slate-400">
                {group.tasks.length}·{group.status}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 overflow-hidden">
              {group.tasks.length ? (
                <div className="flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
                  {group.tasks.map((task) => (
                    <Fragment key={task.id}>
                      <TaskCard task={task} />
                    </Fragment>
                  ))}
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/60 bg-slate-900/40 px-4 py-10 text-center text-xs text-slate-400">
                  No tasks yet. Drop one from the composer.
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      <TaskTimeline tasks={filteredTasks} />
    </main>
  );
};
