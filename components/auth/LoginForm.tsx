"use client";

import { useActionState, useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, UserRound } from "lucide-react";
import { z } from "zod";
import { loginAction, type LoginState } from "@/actions/auth-action";
import { Button } from "@/components/ui/button";
import { parseLoginForm } from "@/lib/validations/login";

const inputClass = "h-12 w-full rounded-xl border border-slate-300 bg-slate-50 pl-11 text-base text-slate-950 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-3 focus:ring-blue-100 aria-invalid:border-rose-500";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, {});
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [clientErrors, setClientErrors] = useState<LoginState["fieldErrors"]>();
  const errors = clientErrors ?? state.fieldErrors;
  const usernameError = errors?.username?.[0];
  const passwordError = errors?.password?.[0];

  function clearFieldError(field: "username" | "password") {
    if (errors?.[field]) setClientErrors({ ...errors, [field]: undefined });
  }

  function validateBeforeSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const result = parseLoginForm(new FormData(form));

    if (result.success) {
      setClientErrors(undefined);
      return;
    }

    event.preventDefault();
    const { fieldErrors } = z.flattenError(result.error);
    setClientErrors(fieldErrors);

    const firstInvalid = form.elements.namedItem(fieldErrors.username ? "username" : "password");
    if (firstInvalid instanceof HTMLInputElement) firstInvalid.focus();
  }

  return (
    <form action={formAction} noValidate onSubmit={validateBeforeSubmit} className="mt-8 space-y-5">
      <div className="space-y-2">
        <label htmlFor="username" className="block text-sm font-semibold text-slate-800">
          Όνομα χρήστη
        </label>
        <div className="relative">
          <UserRound aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-500" />
          <input
            id="username"
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              clearFieldError("username");
            }}
            aria-invalid={Boolean(usernameError)}
            aria-describedby={usernameError ? "username-error" : undefined}
            className={`${inputClass} pr-4`}
          />
        </div>
        {usernameError && (
          <p id="username-error" role="alert" className="text-sm text-rose-700">{usernameError}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-semibold text-slate-800">
          Κωδικός πρόσβασης
        </label>
        <div className="relative">
          <LockKeyhole aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-500" />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            autoCapitalize="none"
            spellCheck={false}
            required
            onChange={() => clearFieldError("password")}
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? "password-error" : undefined}
            className={`${inputClass} pr-13`}
          />
          <button
            type="button"
            aria-label={showPassword ? "Απόκρυψη κωδικού" : "Εμφάνιση κωδικού"}
            aria-controls="password"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center rounded-r-xl text-slate-500 hover:text-slate-900 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600"
          >
            {showPassword ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
          </button>
        </div>
        {passwordError && (
          <p id="password-error" role="alert" className="text-sm text-rose-700">{passwordError}</p>
        )}
      </div>

      {!pending && !clientErrors && state.message && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {state.message}
        </p>
      )}

      <Button
        type="submit"
        disabled={pending}
        className="mt-1 h-12 w-full cursor-pointer gap-2 rounded-xl bg-blue-700 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 focus-visible:ring-blue-500/60"
      >
        {pending ? "Γίνεται σύνδεση…" : "Σύνδεση"}
        {pending ? (
          <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" />
        ) : (
          <ArrowRight aria-hidden="true" className="size-4" />
        )}
      </Button>
    </form>
  );
}