import type { UserRole } from "@/types/auth";

/**
 * Check if user has permission based on their role
 */
export function hasPermission(
  userRole: UserRole | null | undefined,
  allowedRoles: UserRole[]
): boolean {
  if (!userRole) return false;
  return allowedRoles.includes(userRole);
}

/**
 * Check if user can edit projects (Admin or ProjectManager only)
 */
export function canEditProjects(userRole: UserRole | null | undefined): boolean {
  return hasPermission(userRole, ["Admin", "ProjectManager", "Developer"]);
}

/**
 * Check if user can delete tasks (Admin or ProjectManager only)
 */
export function canDeleteTasks(userRole: UserRole | null | undefined): boolean {
  return hasPermission(userRole, ["Admin", "ProjectManager"]);
}

/**
 * Check if user can bulk update tasks (Admin or ProjectManager only)
 */
export function canBulkUpdateTasks(userRole: UserRole | null | undefined): boolean {
  return hasPermission(userRole, ["Admin", "ProjectManager"]);
}

/**
 * Check if user can add tasks (Admin only)
 */
export function canAddTasks(userRole: UserRole | null | undefined): boolean {
  return hasPermission(userRole, ["Admin"]);
}

/**
 * Check if user can edit tasks (All roles)
 */
export function canEditTasks(userRole: UserRole | null | undefined): boolean {
  return hasPermission(userRole, ["Admin", "ProjectManager"]);
}
/**
 * Check if user can edit budget (Admin only)
 */
export function canEditBudget(userRole: UserRole | null | undefined): boolean {
  return hasPermission(userRole, ["Admin"]);
}
/**
 * Check if user can edit project Status (Admin or ProjectManager only)
 */
export function canEditProjectStatus(userRole: UserRole | null | undefined): boolean {
  return hasPermission(userRole, ["Admin", "ProjectManager"]);
}
