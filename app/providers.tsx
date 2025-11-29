// app/providers.tsx
"use client";

import { ReactNode, useEffect } from "react";
import { Provider as ReduxProvider } from "react-redux";
import { store, useAppDispatch } from "@/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { loginSuccess } from "@/store/authSlice";
import type { User } from "@/types/auth";

const queryClient = new QueryClient();

function AuthHydrator({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        const user: User = JSON.parse(userStr);
        dispatch(
          loginSuccess({
            user,
            token: "",
          })
        );
      } catch {}
    }
  }, [dispatch]);

  return <>{children}</>;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <AuthHydrator>{children}</AuthHydrator>
      </QueryClientProvider>
    </ReduxProvider>
  );
}
