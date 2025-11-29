// lib/mock-tasks.ts
import type { Task } from "@/types/task";

export const tasks: Task[] = [
  // ===== Project 1 =====
  {
    id: "t-1",
    projectId: "1",
    title: "Setup project structure",
    status: "Done",
    priority: "High",
    assignee: "Admin User",
  },
  {
    id: "t-2",
    projectId: "1",
    title: "Implement authentication flow",
    status: "InProgress",
    priority: "High",
    assignee: "Developer User",
  },
  {
    id: "t-3",
    projectId: "1",
    title: "Create dashboard layout",
    status: "Todo",
    priority: "Medium",
    assignee: "Project Manager",
  },

  // ===== Project 2 =====
  {
    id: "t-4",
    projectId: "2",
    title: "Design new homepage",
    status: "InProgress",
    priority: "High",
    assignee: "Designer",
  },
  {
    id: "t-5",
    projectId: "2",
    title: "Migrate old content",
    status: "InProgress",
    priority: "Medium",
    assignee: "Content Team",
  },
  {
    id: "t-6",
    projectId: "2",
    title: "QA and cross-browser testing",
    status: "Todo",
    priority: "Low",
    assignee: "QA Engineer",
  },

  // ===== Project 3 =====
  {
    id: "t-7",
    projectId: "3",
    title: "Define MVP scope",
    status: "Done",
    priority: "High",
    assignee: "Product Owner",
  },
  {
    id: "t-8",
    projectId: "3",
    title: "Create API integration",
    status: "Todo",
    priority: "High",
    assignee: "Developer User",
  },
  {
    id: "t-9",
    projectId: "3",
    title: "Prepare mobile UI wireframes",
    status: "Todo",
    priority: "Medium",
    assignee: "Designer",
  },

  // ===== Project 4 ===== Internal Tooling
  {
    id: "t-10",
    projectId: "4",
    title: "Define internal tooling requirements",
    status: "Todo",
    priority: "High",
    assignee: "Product Manager",
  },
  {
    id: "t-11",
    projectId: "4",
    title: "Choose tech stack",
    status: "Todo",
    priority: "Medium",
    assignee: "Tech Lead",
  },
  {
    id: "t-12",
    projectId: "4",
    title: "Create prototype for core tool",
    status: "Todo",
    priority: "Medium",
    assignee: "Developer User",
  },

  // ===== Project 5 ===== Marketing Campaign Q1
  {
    id: "t-13",
    projectId: "5",
    title: "Define campaign goals",
    status: "InProgress",
    priority: "High",
    assignee: "Marketing Manager",
  },
  {
    id: "t-14",
    projectId: "5",
    title: "Prepare social media assets",
    status: "Todo",
    priority: "Medium",
    assignee: "Designer",
  },
  {
    id: "t-15",
    projectId: "5",
    title: "Set up tracking & analytics",
    status: "Todo",
    priority: "High",
    assignee: "Data Analyst",
  },

  // ===== Project 6 ===== Data Warehouse Migration
  {
    id: "t-16",
    projectId: "6",
    title: "Audit current data sources",
    status: "InProgress",
    priority: "High",
    assignee: "Data Engineer",
  },
  {
    id: "t-17",
    projectId: "6",
    title: "Design target warehouse schema",
    status: "Todo",
    priority: "High",
    assignee: "Data Architect",
  },
  {
    id: "t-18",
    projectId: "6",
    title: "Implement ETL pipelines",
    status: "Todo",
    priority: "High",
    assignee: "Backend Engineer",
  },

  // ===== Project 7 ===== Customer Portal
  {
    id: "t-19",
    projectId: "7",
    title: "Gather customer requirements",
    status: "Todo",
    priority: "High",
    assignee: "Project Manager",
  },
  {
    id: "t-20",
    projectId: "7",
    title: "Design portal UI/UX",
    status: "Todo",
    priority: "Medium",
    assignee: "Designer",
  },
  {
    id: "t-21",
    projectId: "7",
    title: "Plan authentication & roles",
    status: "Todo",
    priority: "High",
    assignee: "Tech Lead",
  },

  // ===== Project 8 ===== Automation Scripts
  {
    id: "t-22",
    projectId: "8",
    title: "Identify manual processes to automate",
    status: "Done",
    priority: "Medium",
    assignee: "Ops Engineer",
  },
  {
    id: "t-23",
    projectId: "8",
    title: "Write base automation scripts",
    status: "Done",
    priority: "High",
    assignee: "Developer User",
  },
  {
    id: "t-24",
    projectId: "8",
    title: "Document usage of scripts",
    status: "InProgress",
    priority: "Low",
    assignee: "Technical Writer",
  },

  // ===== Project 9 ===== Support Platform Upgrade
  {
    id: "t-25",
    projectId: "9",
    title: "Evaluate support platforms",
    status: "InProgress",
    priority: "Medium",
    assignee: "Support Lead",
  },
  {
    id: "t-26",
    projectId: "9",
    title: "Plan migration strategy",
    status: "Todo",
    priority: "High",
    assignee: "Project Manager",
  },
  {
    id: "t-27",
    projectId: "9",
    title: "Train support team",
    status: "Todo",
    priority: "Medium",
    assignee: "HR Trainer",
  },

  // ===== Project 10 ===== Security Audit
  {
    id: "t-28",
    projectId: "10",
    title: "List all critical systems",
    status: "Todo",
    priority: "High",
    assignee: "Security Engineer",
  },
  {
    id: "t-29",
    projectId: "10",
    title: "Run vulnerability scans",
    status: "Todo",
    priority: "High",
    assignee: "Security Engineer",
  },
  {
    id: "t-30",
    projectId: "10",
    title: "Prepare security audit report",
    status: "Todo",
    priority: "Medium",
    assignee: "Security Lead",
  },
];
