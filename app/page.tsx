import { Suspense } from "react";
import { TaskDashboard } from "@/components/task-dashboard";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-400">Loading board...</div>}>
      <TaskDashboard />
    </Suspense>
  );
}
