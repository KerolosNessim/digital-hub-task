import { NextResponse } from "next/server";
import type { User } from "@/types/auth";

interface AuthUser extends User {
  password: string;
}

// Fake users 
const users: AuthUser[] = [
  {
    id: 1,
    email: "admin@test.com",
    password: "123456",
    name: "Admin User",
    role: "Admin",
  },
  {
    id: 2,
    email: "pm@test.com",
    password: "123456",
    name: "Project Manager",
    role: "ProjectManager",
  },
  {
    id: 3,
    email: "dev@test.com",
    password: "123456",
    name: "Developer User",
    role: "Developer",
  },
];

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }

  // Fake JWT token
  const token = `fake-jwt-token-${user.id}`;

  // password
  const { password: _pw, ...safeUser } = user;

  return NextResponse.json({
    token,
    user: safeUser as User,
  });
}
