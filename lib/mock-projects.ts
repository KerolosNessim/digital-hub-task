
import type { Project } from "@/types/project";

const initialProjects: Project[] = [
  {
    id: "1",
    name: "Project Alpha",
    status: "InProgress",
    startDate: "2025-01-01",
    endDate: "2025-03-15",
    progress: 60,
    budget: 15000,
  },
  {
    id: "2",
    name: "Website Redesign",
    status: "Completed",
    startDate: "2024-10-01",
    endDate: "2024-12-20",
    progress: 100,
    budget: 8000,
  },
  {
    id: "3",
    name: "Mobile App MVP",
    status: "OnHold",
    startDate: "2025-02-01",
    endDate: "2025-05-30",
    progress: 30,
    budget: 20000,
  },
  {
    id: "4",
    name: "Internal Tooling",
    status: "NotStarted",
    startDate: "2025-04-01",
    endDate: "2025-07-01",
    progress: 0,
    budget: 12000,
  },
  {
    id: "5",
    name: "Marketing Campaign Q1",
    status: "InProgress",
    startDate: "2025-01-10",
    endDate: "2025-02-28",
    progress: 45,
    budget: 5000,
  },
  {
    id: "6",
    name: "Data Warehouse Migration",
    status: "InProgress",
    startDate: "2024-11-01",
    endDate: "2025-04-30",
    progress: 55,
    budget: 30000,
  },
  {
    id: "7",
    name: "Customer Portal",
    status: "NotStarted",
    startDate: "2025-05-01",
    endDate: "2025-08-15",
    progress: 0,
    budget: 18000,
  },
  {
    id: "8",
    name: "Automation Scripts",
    status: "Completed",
    startDate: "2024-09-01",
    endDate: "2024-10-15",
    progress: 100,
    budget: 6000,
  },
  {
    id: "9",
    name: "Support Platform Upgrade",
    status: "OnHold",
    startDate: "2025-01-20",
    endDate: "2025-04-01",
    progress: 20,
    budget: 9000,
  },
  {
    id: "10",
    name: "Security Audit",
    status: "NotStarted",
    startDate: "2025-03-01",
    endDate: "2025-03-31",
    progress: 0,
    budget: 7000,
  },
];

declare global {
  var projectsStore: Project[] | undefined;
}

export const projects = globalThis.projectsStore || initialProjects;

if (process.env.NODE_ENV !== "production") {
  globalThis.projectsStore = projects;
}