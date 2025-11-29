"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { ProjectCharts } from "@/components/layout/project-charts";
import ProjectsTable from "@/components/layout/projects-table";
import { useProjects } from "@/lib/hooks/useProjects";
import type {
  ProjectListResponse,
  ProjectStatus,
  SortBy,
} from "@/types/project";

import { useUpdateProject } from "@/lib/hooks/useUpdateProject";

interface DashboardClientProps {
  initialData?: ProjectListResponse;
}

export default function DashboardClient({ initialData }: DashboardClientProps) {
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ProjectStatus>(
    "all"
  );
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  // Mutation hook
  const { mutate: updateProject } = useUpdateProject();

  // Fetch ALL projects once (using the initialData from server)
  const {
    data: allProjectsData,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useProjects(
    {
      page: 1,
      pageSize: 1000,
      search: "",
      status: "all",
      sortBy: "name",
      sortDir: "asc",
    },
    { initialData }
  );

  const allProjects = allProjectsData?.data ?? [];

  // 1. Data for Charts (use all projects)
  const chartsProjects = allProjects;

  // 2. Data for Table (client-side filter/sort/paginate)
  const filteredProjects = allProjects.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    let valA: string | number;
    let valB: string | number;

    switch (sortBy) {
      case "status":
        valA = a.status;
        valB = b.status;
        break;
      case "startDate":
        valA = a.startDate;
        valB = b.startDate;
        break;
      case "endDate":
        valA = a.endDate;
        valB = b.endDate;
        break;
      case "progress":
        valA = a.progress;
        valB = b.progress;
        break;
      case "budget":
        valA = a.budget;
        valB = b.budget;
        break;
      case "name":
      default:
        valA = a.name;
        valB = b.name;
        break;
    }

    if (valA < valB) return sortDir === "asc" ? -1 : 1;
    if (valA > valB) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  const total = sortedProjects.length;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const tableRows = sortedProjects.slice(startIndex, endIndex);

  return (
    <AppShell>
      <div className="mx-auto space-y-6">
        {/* Header */}
        <header>
          <h1 className="text-2xl font-semibold">Project Dashboard</h1>
        </header>

        <ProjectCharts projects={chartsProjects} isLoading={isLoading} />

        <ProjectsTable
          rows={tableRows}
          total={total}
          page={page}
          pageSize={pageSize}
          isLoading={isLoading}
          isError={!!isError}
          error={error}
          isFetching={isFetching}
          search={search}
          statusFilter={statusFilter}
          sortBy={sortBy}
          sortDir={sortDir}
          onPageChange={setPage}
          onSearchChange={(value: string) => {
            setPage(1);
            setSearch(value);
          }}
          onStatusFilterChange={(value: string) => {
            setPage(1);
            setStatusFilter(value as "all" | ProjectStatus);
          }}
          onSortChange={(column: SortBy) => {
            setPage(1);
            setSortDir((prev) =>
              sortBy === column && prev === "asc" ? "desc" : "asc"
            );
            setSortBy(column);
          }}
          onRefetch={refetch}
          onUpdateProject={(id, data) => updateProject({ id, data })}
        />
      </div>
    </AppShell>
  );
}
