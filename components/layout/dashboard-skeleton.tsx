import { AppShell } from "@/components/layout/app-shell";
import ProjectsTableSkeleton from "./projects-table-skeleton";

export function DashboardSkeleton() {
  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Header */}
        <header>
          <div className="h-8 w-48 bg-slate-200 rounded animate-pulse" />
        </header>

        {/* Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow p-6 flex flex-col gap-4"
            >
              <div className="h-4 w-40 bg-slate-100 rounded animate-pulse" />
              <div className="h-[260px] bg-slate-100 rounded-lg animate-pulse" />
            </div>
          ))}
        </div>

        <ProjectsTableSkeleton />
      </div>
    </AppShell>
  );
}
