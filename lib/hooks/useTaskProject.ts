import { useQuery } from "@tanstack/react-query";
import type { Task } from "@/types/task";

export function useProjectTasks(projectId?: string) {
  return useQuery<Task[]>({
    queryKey: ["project-tasks", projectId],
    enabled: !!projectId,
    queryFn: async () => {
      const res = await fetch(`/api/projects/${projectId}/tasks`);
      if (!res.ok) {
        throw new Error("Failed to fetch tasks");
      }
      return res.json();
    },
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
  });
}
