"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, LockKeyhole, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useDarkMode } from "../../lib/use-dark-mode";
import { isRecord } from "../../lib/request";

export default function LoginPage() {
  const router = useRouter();
  const { darkMode } = useDarkMode();
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
        }),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        setNotice(isRecord(payload) && typeof payload.error === "string" ? payload.error : "Unable to sign in.");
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
        <div className={`login-card w-full max-w-[440px] rounded-2xl border px-6 py-8 shadow-[0_16px_50px_rgba(15,23,42,0.08)] sm:px-10 sm:py-10 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}>
          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff8e8] text-[#4caa08]">
              <LockKeyhole size={23} strokeWidth={1.9} />
            </div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4caa08]">
              Your learning journey
            </p>
            <h1 className={`text-[30px] font-bold leading-tight tracking-[-1px] ${darkMode ? "text-slate-100" : "text-[#172537]"}`}>
              Welcome back
            </h1>
            <p className={`mt-2 text-[15px] leading-6 ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
              Sign in to keep practicing and track your progress.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className={`mb-2 block text-sm font-semibold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                Username
              </label>
              <div className="flex h-12 items-center gap-3 rounded-lg border border-slate-300 px-3.5 transition focus-within:border-[#4caa08] focus-within:ring-2 focus-within:ring-[#4caa08]/15">
                <UserRound size={18} className="shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  minLength={3}
                  maxLength={24}
                  pattern="[A-Za-z0-9_]{3,24}"
                  placeholder="your_username"
                  required
                  className={`h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-slate-400 ${darkMode ? "text-slate-100" : "text-slate-800"}`}
                />
              </div>
              <p className="mt-1.5 text-xs text-slate-400">Use 3–24 letters, numbers, or underscores.</p>
            </div>

            <div>
              <label htmlFor="password" className={`mb-2 block text-sm font-semibold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                Password
              </label>
              <div className="flex h-12 items-center gap-3 rounded-lg border border-slate-300 px-3.5 transition focus-within:border-[#4caa08] focus-within:ring-2 focus-within:ring-[#4caa08]/15">
                <LockKeyhole size={18} className="shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  className={`h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-slate-400 ${darkMode ? "text-slate-100" : "text-slate-800"}`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#4caa08] px-4 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#438f09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4caa08] disabled:cursor-wait disabled:opacity-70"
            >
              {submitting ? "Signing in..." : "Sign in"}
              {!submitting && <ArrowRight size={17} />}
            </button>
            <p aria-live="polite" role={notice ? "alert" : undefined} className={`min-h-5 text-center text-sm ${notice ? "text-red-600" : darkMode ? "text-slate-300" : "text-slate-500"}`}>
              {notice}
            </p>
          </form>

          <div className={`mt-6 border-t pt-5 text-center ${darkMode ? "border-slate-700" : "border-slate-100"}`}>
            <p className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-semibold text-[#438f09] hover:underline">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
