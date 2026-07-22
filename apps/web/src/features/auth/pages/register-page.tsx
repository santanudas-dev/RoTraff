import { Link } from "react-router-dom";
import { RegisterForm } from "../components/register-form";

export function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-sunken px-4">
      <div className="w-full max-w-sm rounded-lg border border-border-subtle bg-surface-raised p-8 shadow-md">
        <h1 className="mb-1 text-2xl font-semibold text-text-primary">Create your account</h1>
        <p className="mb-6 text-sm text-text-secondary">
          Join Smart Traffic to plan smarter commutes
        </p>

        <RegisterForm />

        <p className="mt-6 text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-brand hover:text-brand-hover">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
