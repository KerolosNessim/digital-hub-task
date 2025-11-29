import { LoginForm } from "@/components/auth/login-form";

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-2xl font-semibold mb-6 text-center">
          Project Dashboard Login
        </h1>

        <LoginForm />
      </div>
    </main>
  );
}
