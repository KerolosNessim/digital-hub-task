"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/store";
import { logout } from "@/store/authSlice";
import { removeToken } from "@/lib/auth-cookie";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const navItems = [{ label: "Dashboard", href: "/dashboard" }];

export function AppShell({ children }: { children: ReactNode }) {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="fixed top-0 inset-x-0 z-30 flex items-center justify-between px-4 py-3 bg-black text-slate-50 md:hidden">
        <div>
          <h1 className="text-lg font-semibold">Project Panel</h1>
          {user && (
            <p className="mt-1 text-xs text-slate-300">
              {user.name} • {user.role}
            </p>
          )}
        </div>

        <Sheet>
          <SheetTrigger className="flex items-center justify-center rounded-md border border-slate-600 p-2 text-xs hover:bg-slate-800">
            <Menu className="size-6" />
          </SheetTrigger>
          <SheetContent side="left" className="bg-black text-slate-50 p-0">
            <SheetHeader className="px-4 py-4 border-b border-slate-700">
              <SheetTitle className="text-lg font-semibold text-slate-50">
                Project Panel
              </SheetTitle>
            </SheetHeader>
            <SidebarLinks />
          </SheetContent>
        </Sheet>
      </header>

      <aside className="hidden md:flex fixed inset-y-0 left-0 w-60 bg-black text-slate-50 flex-col">
        <div className="px-4 py-4 border-b border-slate-700">
          <h1 className="text-lg font-semibold">Project Panel</h1>
          {user && (
            <p className="mt-1 text-xs text-slate-300">
              {user.name} • {user.role}
            </p>
          )}
        </div>
        <SidebarLinks />
      </aside>

      <main className="max-md:pt-20 md:ml-60 min-h-screen overflow-y-auto overflow-x-hidden px-4 py-6">
        {children}
      </main>
    </div>
  );
}

function SidebarLinks() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await removeToken();
    dispatch(logout());
    router.push("/");
  };

  return (
    <div className="flex flex-col h-full">
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-3 py-2 rounded-md text-sm ${
                active
                  ? "bg-white text-black"
                  : "text-white hover:bg-white hover:text-black"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-slate-800 text-xs">
        <button
          onClick={handleLogout}
          className="w-full text-left px-3 py-2 rounded-md bg-white text-black hover:bg-slate-900 hover:text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
