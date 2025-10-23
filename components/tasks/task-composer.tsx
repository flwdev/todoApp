"use client";

import { FormEvent, useMemo, useState } from "react";
import { useTaskStore } from "@/lib/task-store";
import { TASK_PRIORITIES } from "@/lib/constants";
import type { TaskPriority } from "@/types/task";
import { clsx } from "clsx";
import { CalendarPlus, PlusCircle } from "lucide-react";

const SUGGESTED_TAGS = [
  "growth",
  "product",
  "ops",
  "analytics",
  "craft",
  "handoff"
];

export const TaskComposer = () => {
  const addTask = useTaskStore((state) => state.addTask);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("high");
  const [dueDate, setDueDate] = useState<string>("");
  const [tags, setTags] = useState<string[]>(["growth"]);
  const [draftTag, setDraftTag] = useState("");

  const tagString = useMemo(() => tags.join(", "), [tags]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("high");
    setDueDate("");
    setTags(["growth"]);
    setDraftTag("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) {
      return;
    }

    addTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || undefined,
      tags
    });

    resetForm();
  };

  const handleAddTag = () => {
    const value = draftTag.trim().toLowerCase();
    if (!value) return;
    if (tags.includes(value)) {
      setDraftTag("");
      return;
    }
    setTags((current) => [...current, value]);
    setDraftTag("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 shadow-[0_50px_100px_-60px_rgba(37,99,235,0.7)]"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.4rem] text-brand-light/80">
            Compose
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold text-white">
            Drop the next thing you&apos;ll ship
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Title, quick context, lean priority. The composer auto-calculates a
            focus score so you always know what to tackle first.
          </p>
        </div>
        <button
          type="submit"
          className={clsx(
            "inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-sm font-semibold transition",
            title.trim()
              ? "bg-brand text-white shadow-card hover:bg-brand-dark"
              : "cursor-not-allowed bg-slate-800 text-slate-400"
          )}
          disabled={!title.trim()}
        >
          <PlusCircle className="size-4" />
          Add to queue
        </button>
      </header>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-xs uppercase tracking-widest text-slate-400">
            Task Title
          </span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ship the async status update flow"
            className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-xs uppercase tracking-widest text-slate-400">
            Priority
          </span>
          <select
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as TaskPriority)
            }
            className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40"
          >
            {TASK_PRIORITIES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="md:col-span-2 flex flex-col gap-2 text-sm">
          <span className="text-xs uppercase tracking-widest text-slate-400">
            Description
          </span>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Give async context. Link to notion doc, dataset, or the Loom the team should watch."
            rows={3}
            className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-xs uppercase tracking-widest text-slate-400">
            Due Date
          </span>
          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
        </label>
        <div className="flex flex-col gap-2 text-sm">
          <span className="text-xs uppercase tracking-widest text-slate-400">
            Tags
          </span>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  setTags((current) => current.filter((value) => value !== tag))
                }
                className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs uppercase tracking-widest text-slate-300 transition hover:border-brand-light hover:text-brand-light"
              >
                #{tag}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              value={draftTag}
              onChange={(event) => setDraftTag(event.target.value)}
              placeholder="Add tag"
              className="flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40"
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="rounded-xl border border-brand/30 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-brand-light transition hover:bg-brand/10"
            >
              Add
            </button>
          </div>
          <p className="text-xs text-slate-400">
            Suggested:{" "}
            {SUGGESTED_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  setTags((current) =>
                    current.includes(tag) ? current : [...current, tag]
                  )
                }
                className="mr-2 underline hover:text-brand-light"
              >
                #{tag}
              </button>
            ))}
          </p>
        </div>
      </div>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <CalendarPlus className="size-4 text-brand-light" />
          <span>{tagString || "tagless"}</span>
        </div>
        <p>
          This composer infers urgency, so no need to overthink. You can always
          edit later.
        </p>
      </footer>
    </form>
  );
};
