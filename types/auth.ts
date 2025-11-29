
export type UserRole = "Admin" | "ProjectManager" | "Developer";

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}
