// app/api/projects/[id]/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/lib/mock-projects";
import type { Project } from "@/types/project";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const body = (await req.json()) as Partial<Project>;

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return NextResponse.json(
      { message: "Project not found" },
      { status: 404 }
    );
  }

  if (typeof body.budget === "number") {
    project.budget = body.budget;
  }

  if (body.status) {
    project.status = body.status;
  }

  return NextResponse.json(project);
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return NextResponse.json(
      { message: "Project not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(project);
}