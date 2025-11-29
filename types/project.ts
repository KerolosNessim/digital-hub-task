// types/project.ts

export type ProjectStatus = "NotStarted" | "InProgress" | "Completed" | "OnHold";

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  startDate: string; // ISO date string: "2025-01-01"
  endDate: string;   // ISO date string
  progress: number;  // 0 - 100
  budget: number;    // in whatever currency
}

export interface ProjectListResponse {
  data: Project[];
  total: number;
}

export interface UseProjectsParams {
  page: number;
  pageSize: number;
  search?: string;
  status?: "all" | ProjectStatus;
  sortBy?: SortBy;
  sortDir?: "asc" | "desc";
}

export type SortBy = "name" | "status" | "startDate" | "endDate" | "progress" | "budget";

export interface ProjectsTableProps {
  rows: Project[];
  total: number;
  page: number;
  pageSize: number;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  isFetching: boolean;
  search: string;
  statusFilter: "all" | ProjectStatus;
  sortBy: SortBy;
  sortDir: "asc" | "desc";
  onPageChange: (page: number) => void;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: "all" | ProjectStatus) => void;
  onSortChange: (column: SortBy) => void;
  onRefetch: () => void;
  onUpdateProject: (id: string, data: Partial<Project>) => void;
}


export interface ProjectChartsProps {
  projects: Project[];
  isLoading: boolean;
}