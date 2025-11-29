import { NextResponse } from "next/server";
import { getProjects } from "@/lib/services/projects";
import type { ProjectStatus, SortBy } from "@/types/project";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "5");

  const search = (searchParams.get("search") ?? "");
  const status = searchParams.get("status") as ProjectStatus | "all" | null;

  const sortBy = (searchParams.get("sortBy") as SortBy | null) ?? "name";
  const sortDir = (searchParams.get("sortDir") as "asc" | "desc" | null) ?? "asc";

  const response = await getProjects({
    page,
    pageSize,
    search,
    status,
    sortBy,
    sortDir,
  });

  return NextResponse.json(response);
}
