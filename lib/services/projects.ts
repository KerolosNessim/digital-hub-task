import { projects } from "@/lib/mock-projects";
import type { ProjectListResponse, ProjectStatus, SortBy } from "@/types/project";

export interface GetProjectsParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: ProjectStatus | "all" | null;
  sortBy?: SortBy | null;
  sortDir?: "asc" | "desc" | null;
}

export async function getProjects({
  page = 1,
  pageSize = 5,
  search = "",
  status = "all",
  sortBy = "name",
  sortDir = "asc",
}: GetProjectsParams): Promise<ProjectListResponse> {
  // Simulate network delay (1 second)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  let filtered = [...projects];

  if (search) {
    const lowerSearch = search.toLowerCase();
    filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(lowerSearch)
    );
  }

  if (status && status !== "all") {
    filtered = filtered.filter((p) => p.status === status);
  }

  filtered.sort((a, b) => {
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

  const total = filtered.length;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginated = filtered.slice(startIndex, endIndex);

  return {
    data: paginated,
    total,
  };
}
