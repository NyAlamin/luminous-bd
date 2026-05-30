"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { cn } from "@/lib/cn";
import { loginSchema, registerSchema } from "@/lib/schemas/auth";
import { useAuth } from "@/contexts/auth-context";
import { z } from "zod";

type Tab = "login" | "register";

export function AuthForm({ initialTab = "login" }: { initialTab?: Tab }) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login, register } = useAuth();
  const router = useRouter();

  function collectErrors(issues: z.core.$ZodIssue[]) {
    const map: Record<string, string> = {};
    for (const issue of issues) {
      const key = String(issue.path[0]);
      if (!map[key]) map[key] = issue.message;
    }
    return map;
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    const form = new FormData(e.currentTarget);
    const values = {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      remember: form.get("remember") === "on",
    };

    const result = loginSchema.safeParse(values);
    if (!result.success) {
      setErrors(collectErrors(result.error.issues));
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await login(values.email, values.password);
      router.push("/");
    } catch (err: any) {
      setServerError(err.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    const form = new FormData(e.currentTarget);
    const values = {
      fullName: String(form.get("fullName") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      confirmPassword: String(form.get("confirmPassword") ?? ""),
      agree: form.get("agree") === "on",
    };

    const result = registerSchema.safeParse(values);
    if (!result.success) {
      setErrors(collectErrors(result.error.issues));
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await register({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });
      router.push("/");
    } catch (err: any) {
      setServerError(err.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-1 text-center">
        <h1 className="text-2xl font-bold">
          Welcome <span className="text-brand">Back!</span>
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          {tab === "login"
            ? "Login to your account to continue"
            : "Create an account to get started"}
        </p>
      </div>

      {/* Tabs */}
      <div className="my-6 grid grid-cols-2 rounded-lg border border-line bg-surface-2 p-1">
        {(["login", "register"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => {
              setTab(t);
              setErrors({});
              setServerError("");
            }}
            className={cn(
              "rounded-md py-2 text-sm font-medium capitalize transition-colors",
              tab === t
                ? "bg-brand text-base"
                : "text-text-secondary hover:text-text-primary",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Server error */}
      {serverError && (
        <div className="mb-4 rounded-lg border border-status-danger/30 bg-status-danger/10 px-4 py-3 text-sm text-status-danger">
          {serverError}
        </div>
      )}

      {tab === "login" ? (
        <form onSubmit={handleLogin} className="space-y-4" noValidate>
          <Field label="Email Address" name="email" type="email" placeholder="Enter your email" error={errors.email} />
          <Field label="Password" name="password" type="password" placeholder="Enter your password" error={errors.password} />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-text-secondary">
              <input type="checkbox" name="remember" className="accent-brand" />
              Remember me
            </label>
            <Link href="/forgot-password" className="text-brand hover:text-brand-light">
              Forgot Password?
            </Link>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            <LogIn className="h-5 w-5" />
            {submitting ? "Logging in..." : "Login"}
          </Button>

          <p className="text-center text-sm text-text-secondary">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => { setTab("register"); setErrors({}); setServerError(""); }}
              className="font-medium text-brand hover:text-brand-light"
            >
              Register here
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="space-y-4" noValidate>
          <Field label="Full Name" name="fullName" placeholder="Enter your full name" error={errors.fullName} />
          <Field label="Email Address" name="email" type="email" placeholder="Enter your email" error={errors.email} />
          <Field label="Password" name="password" type="password" placeholder="Create a password" error={errors.password} />
          <Field label="Confirm Password" name="confirmPassword" type="password" placeholder="Confirm your password" error={errors.confirmPassword} />

          <label className="flex items-start gap-2 text-sm text-text-secondary">
            <input type="checkbox" name="agree" className="mt-0.5 accent-brand" />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="text-brand hover:text-brand-light">
                Terms &amp; Conditions
              </Link>
            </span>
          </label>
          {errors.agree && <p className="-mt-2 text-xs text-status-danger">{errors.agree}</p>}

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            <UserPlus className="h-5 w-5" />
            {submitting ? "Creating..." : "Register"}
          </Button>

          <p className="text-center text-sm text-text-secondary">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => { setTab("login"); setErrors({}); setServerError(""); }}
              className="font-medium text-brand hover:text-brand-light"
            >
              Login here
            </button>
          </p>
        </form>
      )}
    </div>
  );
}