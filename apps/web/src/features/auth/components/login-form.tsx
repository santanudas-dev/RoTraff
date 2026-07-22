import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { emailLoginSchema, EmailLoginInput } from "@smart-traffic/shared";
import { useLogin } from "../hooks/use-login";
import { authApi } from "../api/auth.api";

export function LoginForm() {
  const login = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailLoginInput>({
    resolver: zodResolver(emailLoginSchema),
  });

  const onSubmit = handleSubmit((values) => {
    login.mutate(values);
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm text-text-secondary">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="rounded-md border border-border-default bg-surface-raised px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          {...register("email")}
        />
        {errors.email ? (
          <span className="text-sm text-danger">{errors.email.message}</span>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm text-text-secondary">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          className="rounded-md border border-border-default bg-surface-raised px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          {...register("password")}
        />
        {errors.password ? (
          <span className="text-sm text-danger">{errors.password.message}</span>
        ) : null}
      </div>

      {login.isError ? (
        <span className="text-sm text-danger">Invalid email or password</span>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting || login.isPending}
        className="rounded-md bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-hover disabled:opacity-60"
      >
        {login.isPending ? "Signing in..." : "Sign in"}
      </button>

      <a
        href={authApi.googleRedirectUrl()}
        className="flex items-center justify-center gap-2 rounded-md border border-border-default px-4 py-2 font-medium text-text-primary transition hover:bg-surface-sunken"
      >
        Continue with Google
      </a>
    </form>
  );
}
