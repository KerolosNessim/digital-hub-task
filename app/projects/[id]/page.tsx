"use client";

import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { useProject } from "@/lib/hooks/useProject";
import type { ProjectStatus } from "@/types/project";
import { useEffect } from "react";
import { useProjectTasks } from "@/lib/hooks/useTaskProject";
import TasksTable from "@/components/layout/tasks-table";
import { getStatusBadgeClasses } from "@/lib/get-status-badge";
import { getProgressPercent } from "@/lib/get-progress";



export default function ProjectDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const { data: project, isLoading, isError, error } = useProject(id);



  return (
    <AppShell>
      <main className=" mx-auto space-y-4">
        <header>
          <h1 className="text-2xl font-semibold">Project Details</h1>
          <p className="text-xs text-gray-500 mt-1">
            Project ID: <span className="font-mono">{id}</span>
          </p>
        </header>

        <section className="bg-white rounded-xl shadow p-6 space-y-6">
          {isLoading ? (
            <div className="space-y-3">
              <div className="h-6 w-40 bg-slate-100 rounded animate-pulse" />
              <div className="h-4 w-64 bg-slate-100 rounded animate-pulse" />
              <div className="h-4 w-32 bg-slate-100 rounded animate-pulse" />
            </div>
          ) : isError ? (
            <p className="text-sm text-red-600">
              {(error as Error).message || "Failed to load project"}
            </p>
          ) : !project ? (
            <p className="text-sm text-gray-500">Project not found.</p>
          ) : (
            <>
              <div className="space-y-2 mb-4">
                <h2 className="text-xl font-semibold">{project.name}</h2>
                <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <span className={getStatusBadgeClasses(project.status)}>
                    {project.status}
                  </span>
                  <span>
                    Start:{" "}
                    <span className="font-medium">{project.startDate}</span>
                  </span>
                  <span>•</span>
                  <span>
                    End: <span className="font-medium">{project.endDate}</span>
                  </span>
                  <span>•</span>
                  <span>
                    Budget:{" "}
                    <span className="font-medium">
                      ${project.budget.toLocaleString()}
                    </span>
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Progress</p>
                <div className="flex items-center justify-between">
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 transition-all"
                      style={{
                        width: `${getProgressPercent(project.progress)}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-700 w-12 text-right">
                    {getProgressPercent(project.progress)}%
                  </span>
                </div>
              </div>
            </>
          )}
        </section>

        <TasksTable id={id} />
      </main>
    </AppShell>
  );
}
