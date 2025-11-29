import { NextResponse, type NextRequest } from "next/server";
import { tasksStore } from "@/lib/tasks-store";
import type { Task } from "@/types/task";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string; taskId: string }> }
) {
  const { taskId } = await context.params;

  try {
    const body = await req.json();
    const taskIndex = tasksStore.findIndex((t) => t.id === taskId);

    if (taskIndex === -1) {
      return NextResponse.json({ message: "Task not found" }, { status: 404 });
    }

    // Update the task in the shared store
    tasksStore[taskIndex] = { ...tasksStore[taskIndex], ...body };

    return NextResponse.json(tasksStore[taskIndex]);
  } catch (error) {
    console.error("Error updating task:", error);
    return NextResponse.json(
      { message: "Failed to update task" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string; taskId: string }> }
) {
  const { taskId } = await context.params;

  try {
    const taskIndex = tasksStore.findIndex((t) => t.id === taskId);

    if (taskIndex === -1) {
      return NextResponse.json({ message: "Task not found" }, { status: 404 });
    }

    // Remove from shared store
    tasksStore.splice(taskIndex, 1);

    return NextResponse.json({ message: "Task deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete task" },
      { status: 500 }
    );
  }
}
