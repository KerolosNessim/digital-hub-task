import { ProjectStatus } from "@/types/project";

export function getStatusBadgeClasses(status: ProjectStatus) {
  const base =
    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium";
  switch (status) {
    case "Completed":
      return `${base} bg-emerald-50 text-emerald-700 border border-emerald-100`;
    case "InProgress":
      return `${base} bg-blue-50 text-blue-700 border border-blue-100`;
    case "OnHold":
      return `${base} bg-amber-50 text-amber-700 border border-amber-100`;
    case "NotStarted":
    default:
      return `${base} bg-slate-50 text-slate-700 border border-slate-200`;
  }
}