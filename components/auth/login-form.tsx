"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAppDispatch, useAppSelector } from "@/store";
import { loginSuccess } from "@/store/authSlice";
import type { LoginFormValues, LoginResponse } from "@/types/auth";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { setToken } from "@/lib/auth-cookie";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().email("Email is invalid"),
  password: z.string().min(3, "Password is too short"),
});

export function LoginForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const body = await res.json();
        toast.error(body.message || "Login failed");
        return;
      }

      const body: LoginResponse = await res.json();

      dispatch(
        loginSuccess({
          user: body.user,
          token: body.token,
        })
      );
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(body.user));
      }

      toast.success("Login successful");
      setToken(body.token);

      router.push("/dashboard");
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4"
        noValidate
      >
        {/* Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="admin@test.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Password */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit button */}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className=" animate-spin" /> : "Login"}
        </Button>

        {/* Test accounts */}
        <div className="mt-4 text-xs text-gray-500 space-y-1">
          <p className="font-medium">Test accounts:</p>
          <p>admin@test.com / 123456 (Admin)</p>
          <p>pm@test.com / 123456 (ProjectManager)</p>
          <p>dev@test.com / 123456 (Developer)</p>
        </div>
      </form>
    </Form>
  );
}
