import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "./lib/auth-cookie";


export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = await getToken();

  const isAuthRoute = pathname === "/" || pathname.startsWith("/login");
  const isProtectedRoute =
    pathname.startsWith("/dashboard") || pathname.startsWith("/projects");

  if (isAuthRoute && token) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  if (isProtectedRoute && !token) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/dashboard/:path*", "/projects/:path*"],
};
