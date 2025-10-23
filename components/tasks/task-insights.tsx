"use client";

import type { Task } from "@/types/task";
import { formatDistanceToNow, isBefore } from "date-fns";
import { Activity, BarChart3, Target } from "lucide-react";

type TaskInsightsProps = {
  tasks: Task[];
  filteredTasks: Task[];
};

export const TaskInsights = ({ tasks, filteredTasks }: TaskInsightsProps) => {
  const shipped = tasks.filter((task) => task.status === "done");
  const overdue = tasks.filter(
    (task) =>
      task.dueDate &&
      task.status !== "done" &&
      isBefore(new Date(task.dueDate), new Date())
  );

  const focusAvg =
    filteredTasks.reduce((value, task) => value + task.focusScore, 0) /
    (filteredTasks.length || 1);

  const fastestShip = shipped
    .map((task) => {
      if (!task.completedAt) return null;
      return {
        id: task.id,
        title: task.title,
        velocity: formatDistanceToNow(new Date(task.completedAt), {
          addSuffix: true
        })
      };
    })
    .filter(Boolean)
    .slice(0, 1)[0];

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <InsightCard
        title="In your universe"
        value={`${tasks.length} tasks`}
        icon={<BarChart3 className="size-5 text-brand-light" />}
        meta={`${filteredTasks.length} match current filters`}
      />
      <InsightCard
        title="Focus index"
        value={`${Math.round(focusAvg * 100)}%`}
        icon={<Target className="size-5 text-emerald-300" />}
        meta="Weighted by due date and priority"
      />
      <InsightCard
        title="Shipped async"
        value={`${shipped.length} done`}
        icon={<Activity className="size-5 text-emerald-400" />}
        meta={
          fastestShip
            ? `Latest ship: ${fastestShip.title} (${fastestShip.velocity})`
            : "Ship something to start the streak"
        }
      />
      <InsightCard
        title="Blockers watched"
        value={`${overdue.length} overdue`}
        icon={<Activity className="size-5 text-rose-300" />}
        meta={
          overdue.length
            ? "Overdue tasks float to the top of focus mode"
            : "Nothing is overdue — keep the streak"
        }
      />
    </section>
  );
};

type InsightCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  meta: string;
};

const InsightCard = ({ title, value, icon, meta }: InsightCardProps) => (
  <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow shadow-brand/10">
    <p className="text-xs uppercase tracking-[0.45rem] text-slate-500">
      {title}
    </p>
    <div className="mt-3 flex items-center gap-3">
      <div className="inline-flex size-10 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80">
        {icon}
      </div>
      <p className="text-2xl font-semibold text-white">{value}</p>
    </div>
    <p className="mt-2 text-xs text-slate-400">{meta}</p>
  </article>
);
