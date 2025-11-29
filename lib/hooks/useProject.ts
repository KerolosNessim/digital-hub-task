// lib/hooks/useProject.ts
import { useQuery } from "@tanstack/react-query";
import type { Project } from "@/types/project";

export function useProject(id?: string) {
  return useQuery<Project>({
    queryKey: ["project", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await fetch(`/api/projects/${id}`);

      if (!res.ok) {
        throw new Error("Failed to fetch project");
      }

      return res.json();
    },
  });
}
