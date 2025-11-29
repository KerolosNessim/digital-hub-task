import { tasks as initialTasks } from "@/lib/mock-tasks";
import type { Task } from "@/types/task";

// Create a mutable copy that will be shared across all API routes
export let tasksStore: Task[] = [...initialTasks];

// Helper function to reset tasks (useful for testing)
export function resetTasks() {
  tasksStore = [...initialTasks];
}
