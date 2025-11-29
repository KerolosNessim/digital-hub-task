import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Project, ProjectListResponse } from "@/types/project";

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Project>;
    }) => {
      const res = await fetch(`/api/projects/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to update project");
      }

      return res.json();
    },
    onMutate: async ({ id, data }) => {
      // Cancel any outgoing refetches (so they don't overwrite our optimistic update)
      await queryClient.cancelQueries({ queryKey: ["projects"] });

      // Snapshot the previous value
      const previousProjects = queryClient.getQueryData<ProjectListResponse>([
        "projects",
        1,
        1000,
        "",
        "all",
        "name",
        "asc",
      ]);

      // Optimistically update to the new value
      if (previousProjects) {
        queryClient.setQueryData<ProjectListResponse>(
          ["projects", 1, 1000, "", "all", "name", "asc"],
          {
            ...previousProjects,
            data: previousProjects.data.map((project) =>
              project.id === id ? { ...project, ...data } : project
            ),
          }
        );
      }

      // Return a context object with the snapshotted value
      return { previousProjects };
    },
    onError: (err, newTodo, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousProjects) {
        queryClient.setQueryData(
          ["projects", 1, 1000, "", "all", "name", "asc"],
          context.previousProjects
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}
