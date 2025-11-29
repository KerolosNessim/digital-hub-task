// lib/hooks/useProjects.ts
import { useQuery } from "@tanstack/react-query";
import type {
  ProjectListResponse,
  ProjectStatus,
  UseProjectsParams,
} from "@/types/project";





export function useProjects(
  {
    page,
    pageSize,
    search,
    status,
    sortBy,
    sortDir,
  }: UseProjectsParams,
  options?: { initialData?: ProjectListResponse }
) {
  return useQuery<ProjectListResponse>({
    queryKey: ["projects", page, pageSize, search, status, sortBy, sortDir],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
      });

      if (search) params.set("search", search);
      if (status && status !== "all") params.set("status", status);
      if (sortBy) params.set("sortBy", sortBy);
      if (sortDir) params.set("sortDir", sortDir);

      const res = await fetch(`/api/projects?${params.toString()}`);

      if (!res.ok) {
        throw new Error("Failed to fetch projects");
      }

      return res.json();
    },
    staleTime: 60 * 60 * 1000,
    initialData: options?.initialData,
  });
}
