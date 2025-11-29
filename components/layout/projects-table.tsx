// components/layout/projects-table.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type {
  Project,
  ProjectStatus,
  ProjectsTableProps,
  SortBy,
} from "@/types/project";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useAppSelector } from "@/store";
import { canEditBudget, canEditProjectStatus } from "@/lib/permissions";
import { getStatusBadgeClasses } from "@/lib/get-status-badge";
import { getProgressPercent } from "@/lib/get-progress";
import ProjectsTableSkeleton from "./projects-table-skeleton";

export default function ProjectsTable({
  rows,
  total,
  page,
  pageSize,
  isLoading,
  isError,
  error,
  search,
  statusFilter,
  sortBy,
  sortDir,
  onPageChange,
  onSearchChange,
  onStatusFilterChange,
  onSortChange,
  onRefetch,
  onUpdateProject,
}: ProjectsTableProps) {
  const { user } = useAppSelector((state) => state.auth);
  const totalPages = total > 0 ? Math.ceil(total / pageSize) : 1;

  const handlePrev = () => {
    onPageChange(Math.max(page - 1, 1));
  };

  const handleNext = () => {
    onPageChange(Math.min(page + 1, totalPages));
  };

  const sortIndicator = (column: SortBy) => {
    if (sortBy !== column) return "";
    return sortDir === "asc" ? "↑" : "↓";
  };

  return (
    <>
      {/* Filters */}
      <section className="bg-white rounded-xl shadow p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <Input
              placeholder="Search by project name..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select
              value={statusFilter}
              onValueChange={(value) =>
                onStatusFilterChange(value as "all" | ProjectStatus)
              }
            >
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="NotStarted">Not Started</SelectItem>
                <SelectItem value="InProgress">In Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="OnHold">On Hold</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {!user ? (
        <ProjectsTableSkeleton />
      ) : (
        <section className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Projects</h2>
          </div>

          {isLoading ? (
            <div className="space-y-2">
              {Array.from({ length: pageSize }).map((_, i) => (
                <div
                  key={i}
                  className="h-10 bg-slate-100 rounded-md animate-pulse"
                />
              ))}
            </div>
          ) : isError ? (
            <p className="text-sm text-red-600">
              {(error as Error | undefined)?.message ||
                "Failed to load projects"}
            </p>
          ) : !rows || rows.length === 0 ? (
            <p className="text-sm text-gray-500">No projects found.</p>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>
                        <button
                          type="button"
                          className="flex items-center gap-1"
                          onClick={() => onSortChange("name")}
                        >
                          Name {sortIndicator("name")}
                        </button>
                      </TableHead>
                      <TableHead>
                        <button
                          type="button"
                          className="flex items-center gap-1"
                          onClick={() => onSortChange("status")}
                        >
                          Status {sortIndicator("status")}
                        </button>
                      </TableHead>
                      <TableHead>
                        <button
                          type="button"
                          className="flex items-center gap-1"
                          onClick={() => onSortChange("startDate")}
                        >
                          Start Date {sortIndicator("startDate")}
                        </button>
                      </TableHead>
                      <TableHead>
                        <button
                          type="button"
                          className="flex items-center gap-1"
                          onClick={() => onSortChange("endDate")}
                        >
                          End Date {sortIndicator("endDate")}
                        </button>
                      </TableHead>
                      <TableHead>
                        <button
                          type="button"
                          className="flex items-center gap-1"
                          onClick={() => onSortChange("progress")}
                        >
                          Progress {sortIndicator("progress")}
                        </button>
                      </TableHead>
                      <TableHead>
                        <button
                          type="button"
                          className="flex items-center gap-1"
                          onClick={() => onSortChange("budget")}
                        >
                          Budget {sortIndicator("budget")}
                        </button>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((project) => (
                      <TableRow key={project.id}>
                        <TableCell className="font-medium">
                          <Link
                            href={`/projects/${project.id}`}
                            className="text-blue-600 hover:underline"
                          >
                            {project.name}
                          </Link>
                        </TableCell>
                        <TableCell>
                          {canEditProjectStatus(user?.role) ? (
                            <Select
                              value={project.status}
                              onValueChange={(value) => {
                                onUpdateProject(project.id, {
                                  status: value as ProjectStatus,
                                });
                              }}
                            >
                              <SelectTrigger
                                className={`h-8 w-[140px] ${getStatusBadgeClasses(
                                  project.status
                                )}`}
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="NotStarted">
                                  Not Started
                                </SelectItem>
                                <SelectItem value="InProgress">
                                  In Progress
                                </SelectItem>
                                <SelectItem value="Completed">
                                  Completed
                                </SelectItem>
                                <SelectItem value="OnHold">On Hold</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <span
                              className={getStatusBadgeClasses(project.status)}
                            >
                              {project.status}
                            </span>
                          )}
                        </TableCell>
                        <TableCell>{project.startDate}</TableCell>
                        <TableCell>{project.endDate}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-500"
                                style={{
                                  width: `${getProgressPercent(
                                    project.progress
                                  )}%`,
                                }}
                              />
                            </div>
                            <span className="text-xs text-gray-700 w-10 text-right">
                              {getProgressPercent(project.progress)}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {canEditBudget(user?.role) ? (
                            <input
                              type="number"
                              className="w-24 border rounded px-2 py-1 text-xs"
                              defaultValue={project.budget}
                              onBlur={(e) => {
                                const value = Number(e.target.value) || 0;
                                if (value !== project.budget) {
                                  onUpdateProject(project.id, {
                                    budget: value,
                                  });
                                }
                              }}
                            />
                          ) : (
                            <span className="text-sm">
                              ${project.budget.toLocaleString()}
                            </span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    disabled={page === 1}
                    className="px-3 py-1 rounded-md border text-xs disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <span className="text-xs text-gray-600">
                    Page <span className="font-medium">{page}</span> of{" "}
                    <span className="font-medium">{totalPages || 1}</span>
                  </span>
                  <button
                    onClick={handleNext}
                    disabled={page >= totalPages}
                    className="px-3 py-1 rounded-md border text-xs disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      )}
    </>
  );
}
