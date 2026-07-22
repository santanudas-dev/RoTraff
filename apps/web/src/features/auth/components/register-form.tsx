import axios, { AxiosError } from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { emailRegistrationSchema, EmailRegistrationInput } from "@smart-traffic/shared";
import { useRegister } from "../hooks/use-register";

function getRegistrationErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message ?? error.message ?? "Could not create account. Try again.";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Could not create account. Try again.";
}

export function RegisterForm() {
  const register = useRegister();

  const {
    register: registerField,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailRegistrationInput>({
    resolver: zodResolver(emailRegistrationSchema),
  });

  const onSubmit = handleSubmit((values) => {
    register.mutate(values);
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="fullName" className="text-sm text-text-secondary">
          Full name
        </label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          className="rounded-md border border-border-default bg-surface-raised px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          {...registerField("fullName")}
        />
        {errors.fullName ? (
          <span className="text-sm text-danger">{errors.fullName.message}</span>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm text-text-secondary">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="rounded-md border border-border-default bg-surface-raised px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          {...registerField("email")}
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
          autoComplete="new-password"
          className="rounded-md border border-border-default bg-surface-raised px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          {...registerField("password")}
        />
        {errors.password ? (
          <span className="text-sm text-danger">{errors.password.message}</span>
        ) : null}
      </div>

      {register.isError ? (
        <span className="text-sm text-danger">{getRegistrationErrorMessage(register.error)}</span>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting || register.isPending}
        className="rounded-md bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-hover disabled:opacity-60"
      >
        {register.isPending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
