"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import type { ProjectChartsProps } from "@/types/project";

const STATUS_COLORS = {
  NotStarted: "#94a3b8",
  InProgress: "#3b82f6",
  Completed: "#10b981",
  OnHold: "#f59e0b",
};

export function ProjectCharts({ projects, isLoading }: ProjectChartsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow p-6 flex flex-col gap-4"
          >
            <div className="h-4 w-40 bg-slate-100 rounded animate-pulse" />
            <div className="h-[260px] bg-slate-100 rounded-lg animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  if (!projects || projects.length === 0) {
    return null;
  }

  // Status distribution data
  const statusData = [
    {
      name: "Not Started",
      value: projects.filter((p) => p.status === "NotStarted").length,
      color: STATUS_COLORS.NotStarted,
    },
    {
      name: "In Progress",
      value: projects.filter((p) => p.status === "InProgress").length,
      color: STATUS_COLORS.InProgress,
    },
    {
      name: "Completed",
      value: projects.filter((p) => p.status === "Completed").length,
      color: STATUS_COLORS.Completed,
    },
    {
      name: "On Hold",
      value: projects.filter((p) => p.status === "OnHold").length,
      color: STATUS_COLORS.OnHold,
    },
  ].filter((item) => item.value > 0);

  // Progress data (top 5 projects by progress)
  const progressData = projects
    .slice()
    .sort((a, b) => Number(b.progress) - Number(a.progress))
    .slice(0, 5)
    .map((project) => ({
      name:
        project.name.length > 15
          ? project.name.substring(0, 15) + "..."
          : project.name,
      progress: Number(project.progress),
    }));

  // Budget data (top 5 projects by budget)
  const budgetData = projects
    .slice()
    .sort((a, b) => b.budget - a.budget)
    .slice(0, 5)
    .map((project) => ({
      name:
        project.name.length > 15
          ? project.name.substring(0, 15) + "..."
          : project.name,
      budget: project.budget,
    }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      {/* Status Distribution */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xs font-semibold mb-4">
          Project Status Distribution
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
              }
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ fontSize: "12px" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Progress Chart */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xs font-semibold mb-4">
          Top 5 Projects by Progress
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={80}
              style={{ fontSize: "10px" }}
            />
            <YAxis domain={[0, 100]} style={{ fontSize: "10px" }} />
            <Tooltip contentStyle={{ fontSize: "12px" }} />
            <Bar dataKey="progress" fill="#3b82f6" name="Progress %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Budget Chart */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xs font-semibold mb-4">Top 5 Projects by Budget</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={budgetData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={80}
              style={{ fontSize: "10px" }}
            />
            <YAxis style={{ fontSize: "10px" }} />
            <Tooltip
              formatter={(value: number) => `$${value.toLocaleString()}`}
              contentStyle={{ fontSize: "12px" }}
            />
            <Bar dataKey="budget" fill="#10b981" name="Budget ($)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
