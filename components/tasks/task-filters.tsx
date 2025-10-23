"use client";

import type { TaskFilters as TaskFiltersState } from "@/types/task";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/constants";
import { clsx } from "clsx";
import { Filter, Search } from "lucide-react";

type TaskFiltersProps = {
  filters: TaskFiltersState;
  setFilters: (filters: Partial<TaskFiltersState>) => void;
  tags: string[];
};

const DUE_OPTIONS: Array<{ label: string; value: TaskFiltersState["due"] }> = [
  { label: "All", value: "all" },
  { label: "Due today", value: "today" },
  { label: "This week", value: "week" },
  { label: "Overdue", value: "overdue" }
];

export const TaskFilters = ({ filters, setFilters, tags }: TaskFiltersProps) => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/80 px-6 py-5">
      <header className="flex items-center gap-3 text-sm text-slate-300">
        <Filter className="size-4 text-brand-light" />
        Slice the work the way you need it. Your filters persist locally.
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-5">
        <label className="md:col-span-2 flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/40">
          <Search className="size-4 text-slate-400" />
          <input
            value={filters.search}
            onChange={(event) =>
              setFilters({ search: event.target.value.slice(0, 80) })
            }
            placeholder="Find tasks, tags, quick notes"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
        </label>
        <CustomSelect
          label="Status"
          value={filters.status}
          onChange={(value) =>
            setFilters({ status: value as TaskFiltersState["status"] })
          }
          options={[{ label: "All", value: "all" }, ...TASK_STATUSES]}
        />
        <CustomSelect
          label="Priority"
          value={filters.priority}
          onChange={(value) =>
            setFilters({ priority: value as TaskFiltersState["priority"] })
          }
          options={[{ label: "All", value: "all" }, ...TASK_PRIORITIES]}
        />
        <CustomSelect
          label="Tag"
          value={filters.tag}
          onChange={(value) =>
            setFilters({ tag: value as TaskFiltersState["tag"] })
          }
          options={[
            { label: "All", value: "all" },
            ...tags.map((tag) => ({ label: `#${tag}`, value: tag }))
          ]}
        />
        <CustomSelect
          label="Due"
          value={filters.due}
          onChange={(value) => setFilters({ due: value as TaskFiltersState["due"] })}
          options={DUE_OPTIONS}
        />
      </div>
    </div>
  );
};

type CustomSelectProps = {
  label: string;
  value: string;
  options: Array<{ label: string; value: string }>;
  onChange: (value: string) => void;
};

const CustomSelect = ({ label, value, options, onChange }: CustomSelectProps) => (
  <label className="flex flex-col gap-2 text-xs uppercase tracking-widest text-slate-500">
    {label}
    <div
      className={clsx(
        "rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm text-slate-200",
        "focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/40"
      )}
    >
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full bg-transparent text-sm text-white focus:outline-none"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  </label>
);
