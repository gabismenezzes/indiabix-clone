"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { isRecord } from "../../lib/request";
import { useDarkMode } from "../../lib/use-dark-mode";

export default function RegisterPage() {
  const router = useRouter();
  const { darkMode } = useDarkMode();
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const password = String(formData.get("password") ?? "");
    if (password !== formData.get("confirmPassword")) {
      setNotice("Passwords do not match.");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: formData.get("displayName"),
          username: formData.get("username"),
          email: formData.get("email"),
          password,
        }),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        setNotice(isRecord(payload) && typeof payload.error === "string" ? payload.error : "Unable to create your account.");
        return;
      }
      router.replace("/profile");
      router.refresh();
    } catch {
      setNotice("Unable to connect. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className={`login-shell flex min-h-screen flex-col ${darkMode ? "is-dark bg-[#111827] text-slate-100" : "bg-[#f6f8f5] text-[#172537]"}`}>
      <header className="flex h-[72px] items-center justify-between px-5 sm:px-10">
        <Link href="/" aria-label="IndiaBIX home" className="flex items-center gap-2.5">
          <Image src="/brand-symbol.svg" alt="" width={28} height={28} priority />
          <span className="text-[24px] font-bold tracking-[-1.2px]">IndiaBIX</span>
        </Link>
        <Link
          href="/"
          className={`inline-flex items-center gap-2 text-sm font-medium transition hover:text-[#438f09] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4caa08] ${darkMode ? "text-slate-300 hover:text-lime-400" : "text-slate-600"}`}
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">Back to home</span>
          <span className="sm:hidden">Home</span>
        </Link>
      </header>

      <section className="flex flex-1 items-center justify-center px-4 pb-12 pt-6 sm:px-6">
        <div className={`login-card w-full max-w-[480px] rounded-2xl border px-6 py-8 shadow-[0_16px_50px_rgba(15,23,42,0.08)] sm:px-10 sm:py-10 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}>
          <div className="mb-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff8e8] text-[#4caa08]">
              <UserRound size={23} strokeWidth={1.9} />
            </div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4caa08]">Get started</p>
            <h1 className={`text-[30px] font-bold leading-tight tracking-[-1px] ${darkMode ? "text-slate-100" : "text-[#172537]"}`}>
              Create your account
            </h1>
            <p className={`mt-2 text-[15px] leading-6 ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
              Save your answers and track your progress.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Full name" id="displayName" icon={<UserRound size={18} />} darkMode={darkMode}>
              <input id="displayName" name="displayName" type="text" autoComplete="name" minLength={2} maxLength={80} required placeholder="What should we call you?" className={inputClass(darkMode)} />
            </Field>
            <Field label="Username" id="username" icon={<UserRound size={18} />} darkMode={darkMode}>
              <input id="username" name="username" type="text" autoComplete="username" autoCapitalize="none" minLength={3} maxLength={24} pattern="[A-Za-z0-9_]{3,24}" required placeholder="your_username" className={inputClass(darkMode)} />
            </Field>
            <Field label="Email (optional)" id="email" icon={<Mail size={18} />} darkMode={darkMode}>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" className={inputClass(darkMode)} />
            </Field>
            <Field label="Password" id="password" icon={<LockKeyhole size={18} />} darkMode={darkMode}>
              <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required placeholder="At least 8 characters" className={inputClass(darkMode)} />
            </Field>
            <Field label="Confirm password" id="confirmPassword" icon={<LockKeyhole size={18} />} darkMode={darkMode}>
              <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} maxLength={128} required placeholder="Enter your password again" className={inputClass(darkMode)} />
            </Field>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#4caa08] px-4 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#438f09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4caa08] disabled:cursor-wait disabled:opacity-70"
            >
              {submitting ? "Creating account..." : "Create account"}
              {!submitting && <ArrowRight size={17} />}
            </button>
            <p aria-live="polite" role={notice ? "alert" : undefined} className={`min-h-5 text-center text-sm ${notice ? "text-red-600" : darkMode ? "text-slate-300" : "text-slate-500"}`}>
              {notice}
            </p>
          </form>

          <div className={`mt-3 border-t pt-5 text-center ${darkMode ? "border-slate-700" : "border-slate-100"}`}>
            <p className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[#438f09] hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function inputClass(darkMode: boolean) {
  return `h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-slate-400 ${darkMode ? "text-slate-100" : "text-slate-800"}`;
}

function Field({
  id,
  label,
  icon,
  darkMode,
  children,
}: {
  id: string;
  label: string;
  icon: ReactNode;
  darkMode: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={`mb-2 block text-sm font-semibold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
        {label}
      </label>
      <div className="flex h-12 items-center gap-3 rounded-lg border border-slate-300 px-3.5 transition focus-within:border-[#4caa08] focus-within:ring-2 focus-within:ring-[#4caa08]/15">
        <span className="shrink-0 text-slate-400" aria-hidden="true">{icon}</span>
        {children}
      </div>
    </div>
  );
}
