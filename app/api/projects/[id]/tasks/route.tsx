import { NextResponse, type NextRequest } from "next/server";
import { tasksStore } from "@/lib/tasks-store";
import type { Task } from "@/types/task";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const projectTasks: Task[] = tasksStore.filter((t) => t.projectId === id);

  return NextResponse.json(projectTasks);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  try {
    const body = await req.json();

    // Basic validation
    if (!body.title || !body.assignee) {
      return NextResponse.json(
        { message: "Title and Assignee are required" },
        { status: 400 }
      );
    }

    const newTask: Task = {
      id: `t-${Date.now()}`,
      projectId: id,
      title: body.title,
      status: body.status || "Todo",
      priority: body.priority || "Medium",
      assignee: body.assignee,
    };

    // Add to the shared store
    tasksStore.push(newTask);

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create task" },
      { status: 500 }
    );
  }
}
