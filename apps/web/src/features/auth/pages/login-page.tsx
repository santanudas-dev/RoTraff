import { Link } from "react-router-dom";
import { LoginForm } from "../components/login-form";

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-sunken px-4">
      <div className="w-full max-w-sm rounded-lg border border-border-subtle bg-surface-raised p-8 shadow-md">
        <h1 className="mb-1 text-2xl font-semibold text-text-primary">Welcome back</h1>
        <p className="mb-6 text-sm text-text-secondary">
          Sign in to continue to Smart Traffic
        </p>

        <LoginForm />

        <p className="mt-6 text-center text-sm text-text-secondary">
          Don&apos;t have an account?{" "}
          <Link to="/auth/register" className="text-brand hover:text-brand-hover">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
