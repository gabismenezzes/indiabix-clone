"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  Contrast,
  LogOut,
  MessageSquareText,
  PenLine,
  Target,
  UserRound,
  X,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { isRecord } from "../../lib/request";
import { useDarkMode } from "../../lib/use-dark-mode";

type ProfileUser = {
  id: string;
  username: string;
  displayName: string;
  email: string;
  phone: string;
  gender: string;
  birthDate: string;
  city: string;
  country: string;
  bio: string;
  role: "student";
  createdAt: string;
};

type ProfileProgress = {
  answers: number;
  correctAnswers: number;
  accuracy: number;
  favorites: number;
  topics: {
    slug: string;
    title: string;
    answers: number;
    correctAnswers: number;
    accuracy: number;
    lastAnswered: string;
  }[];
};

type ProfileValues = Omit<ProfileUser, "id" | "role" | "createdAt">;

const emptyPassword = { currentPassword: "", newPassword: "", confirmPassword: "" };

export default function ProfileExperience({
  initialUser,
  progress,
}: {
  initialUser: ProfileUser;
  progress: ProfileProgress;
}) {
  const router = useRouter();
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [user, setUser] = useState(initialUser);
  const [values, setValues] = useState<ProfileValues>(profileValues(initialUser));
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [profileNotice, setProfileNotice] = useState("");
  const [password, setPassword] = useState(emptyPassword);
  const [passwordNotice, setPasswordNotice] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const cardClass = `rounded-xl border p-5 shadow-sm sm:p-7 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`;
  const headingClass = `text-lg font-semibold ${darkMode ? "text-slate-100" : "text-slate-800"}`;
  const labelClass = `text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-600"}`;

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setProfileNotice("");
    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        setProfileNotice(errorMessage(payload, "Unable to save your information."));
        return;
      }
      if (!isRecord(payload) || !isProfileUser(payload.user)) {
        setProfileNotice("Your profile was saved, but the displayed details could not be refreshed. Reload the page.");
        return;
      }
      const updated = payload.user;
      setUser(updated);
      setValues(profileValues(updated));
      setEditing(false);
      setProfileNotice("Profile updated.");
    } catch {
      setProfileNotice("Unable to connect. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordNotice("");
    if (password.newPassword !== password.confirmPassword) {
      setPasswordNotice("The new password and confirmation do not match.");
      return;
    }
    setChangingPassword(true);
    try {
      const response = await fetch("/api/profile/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: password.currentPassword,
          newPassword: password.newPassword,
        }),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        setPasswordNotice(errorMessage(payload, "Unable to change your password."));
        return;
      }
      setPassword(emptyPassword);
      setPasswordNotice("Password changed successfully.");
    } catch {
      setPasswordNotice("Unable to connect. Please try again.");
    } finally {
      setChangingPassword(false);
    }
  }

  async function logout() {
    setLoggingOut(true);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        const payload: unknown = await response.json();
        setProfileNotice(errorMessage(payload, "Unable to sign out."));
        setLoggingOut(false);
        return;
      }
      setLoggingOut(false);
      router.replace("/");
      router.refresh();
    } catch {
      setProfileNotice("Unable to connect. Please try again.");
      setLoggingOut(false);
    }
  }

  function cancelEdit() {
    setValues(profileValues(user));
    setEditing(false);
    setProfileNotice("");
  }

  return (
    <main className={`app-shell min-h-screen ${darkMode ? "is-dark bg-[#111827] text-slate-100" : "bg-[#f5f7f5] text-[#172537]"}`}>
      <header className={`sticky top-0 z-20 border-b px-4 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}>
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between">
          <Link href="/" aria-label="IndiaBIX home" className="flex items-center gap-2.5">
            <Image src="/brand-symbol.svg" alt="" width={27} height={27} priority />
            <span className={`text-[23px] font-bold tracking-[-1.2px] ${darkMode ? "text-slate-100" : "text-[#182334]"}`}>IndiaBIX</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className={`hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium sm:inline-flex ${darkMode ? "text-slate-200 hover:bg-slate-700" : "text-slate-600 hover:bg-slate-100"}`}>
              <ArrowLeft size={16} /> Home
            </Link>
            <button
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Ativar tema claro" : "Ativar tema escuro"}
              className={`icon-button h-10 w-10 ${darkMode ? "text-slate-100 hover:bg-slate-700" : "text-slate-700"}`}
            >
              <Contrast size={19} />
            </button>
            <button
              onClick={logout}
              disabled={loggingOut}
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition disabled:opacity-60 ${darkMode ? "text-slate-200 hover:bg-slate-700" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <LogOut size={17} /> {loggingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1280px] px-4 py-7 sm:py-10">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#4caa08]">Student area</p>
          <h1 className={`mt-1 text-2xl font-bold tracking-tight sm:text-3xl ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
            My profile
          </h1>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(300px,0.78fr)_minmax(0,1.5fr)]">
          <div className="space-y-5">
            <section className={cardClass} aria-labelledby="account-heading">
              <h2 id="account-heading" className={`${headingClass} border-b pb-4 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>Account</h2>
              <div className="grid gap-5 pt-5 sm:grid-cols-[minmax(110px,0.9fr)_minmax(150px,1.1fr)] lg:grid-cols-1 xl:grid-cols-[minmax(110px,0.9fr)_minmax(150px,1.1fr)]">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#4caa08]/15 text-[#4caa08] ring-8 ring-[#4caa08]/10">
                    <UserRound size={64} strokeWidth={1.4} />
                  </div>
                  <p className="mt-4 max-w-full break-all text-lg font-semibold text-[#4caa08]">{user.username}</p>
                  <span className={`mt-2 rounded-md border px-3 py-1 text-sm ${darkMode ? "border-slate-500 text-slate-200" : "border-slate-400 text-slate-700"}`}>Student</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Metric icon={<Bookmark size={20} />} title="Favorites" value={progress.favorites} darkMode={darkMode} />
                  <Metric icon={<MessageSquareText size={20} />} title="Answers" value={progress.answers} darkMode={darkMode} />
                  <Metric icon={<CheckCircle2 size={20} />} title="Correct" value={progress.correctAnswers} darkMode={darkMode} />
                  <Metric icon={<Target size={20} />} title="Accuracy" value={`${progress.accuracy}%`} darkMode={darkMode} />
                </div>
              </div>
            </section>

            <section className={cardClass} aria-labelledby="password-heading">
              <h2 id="password-heading" className={`${headingClass} border-b pb-4 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>Password</h2>
              <form onSubmit={changePassword} className="space-y-4 pt-5">
                <ProfileInput label="Current password" name="currentPassword" type="password" value={password.currentPassword} onChange={(value) => setPassword((current) => ({ ...current, currentPassword: value }))} darkMode={darkMode} autoComplete="current-password" />
                <ProfileInput label="New password" name="newPassword" type="password" value={password.newPassword} onChange={(value) => setPassword((current) => ({ ...current, newPassword: value }))} darkMode={darkMode} autoComplete="new-password" minLength={8} />
                <ProfileInput label="Confirm new password" name="confirmPassword" type="password" value={password.confirmPassword} onChange={(value) => setPassword((current) => ({ ...current, confirmPassword: value }))} darkMode={darkMode} autoComplete="new-password" minLength={8} />
                <button type="submit" disabled={changingPassword} className="rounded-lg bg-[#4caa08] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#438f09] disabled:opacity-60">
                  {changingPassword ? "Saving..." : "Change password"}
                </button>
                <p aria-live="polite" className={`min-h-5 text-sm ${passwordNotice.includes("successfully") ? "text-emerald-600" : "text-red-600"}`}>{passwordNotice}</p>
              </form>
            </section>
          </div>

          <div className="space-y-5">
            <form onSubmit={saveProfile} className={cardClass}>
              <section aria-labelledby="personal-heading">
                <div className={`flex items-center justify-between gap-3 border-b pb-4 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
                  <h2 id="personal-heading" className={headingClass}>Personal information</h2>
                  {!editing && (
                    <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium text-[#438f09] hover:bg-emerald-50">
                      <PenLine size={17} /> Edit
                    </button>
                  )}
                </div>
                {editing ? (
                  <div className="grid gap-x-5 gap-y-4 pt-5 sm:grid-cols-2">
                    <ProfileInput label="Username" name="username" value={values.username} onChange={setValue("username")} darkMode={darkMode} minLength={3} maxLength={24} />
                    <ProfileInput label="Name" name="displayName" value={values.displayName} onChange={setValue("displayName")} darkMode={darkMode} minLength={2} maxLength={80} />
                    <ProfileInput label="Email" name="email" type="email" value={values.email} onChange={setValue("email")} darkMode={darkMode} />
                    <ProfileInput label="Phone" name="phone" type="tel" value={values.phone} onChange={setValue("phone")} darkMode={darkMode} />
                    <ProfileInput label="Gender" name="gender" value={values.gender} onChange={setValue("gender")} darkMode={darkMode} maxLength={40} />
                    <ProfileInput label="Date of birth" name="birthDate" type="date" value={values.birthDate} onChange={setValue("birthDate")} darkMode={darkMode} />
                    <ProfileInput label="City" name="city" value={values.city} onChange={setValue("city")} darkMode={darkMode} maxLength={100} />
                    <ProfileInput label="Country" name="country" value={values.country} onChange={setValue("country")} darkMode={darkMode} maxLength={100} />
                  </div>
                ) : (
                  <div className="grid gap-x-6 gap-y-5 pt-5 sm:grid-cols-2">
                    <ProfileDetail label="Name" value={user.displayName} darkMode={darkMode} />
                    <ProfileDetail label="Username" value={user.username} darkMode={darkMode} />
                    <ProfileDetail label="Email" value={user.email} darkMode={darkMode} />
                    <ProfileDetail label="Phone" value={user.phone} darkMode={darkMode} />
                    <ProfileDetail label="Gender" value={user.gender} darkMode={darkMode} />
                    <ProfileDetail label="Date of birth" value={formatDate(user.birthDate)} darkMode={darkMode} />
                    <ProfileDetail label="City" value={user.city} darkMode={darkMode} />
                    <ProfileDetail label="Country" value={user.country} darkMode={darkMode} />
                  </div>
                )}
              </section>

              <section aria-labelledby="about-heading" className={`mt-7 border-t pt-5 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
                <div className="flex items-center justify-between gap-3">
                  <h2 id="about-heading" className={headingClass}>About me</h2>
                  {!editing && (
                    <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium text-[#438f09] hover:bg-emerald-50">
                      <PenLine size={17} /> Edit
                    </button>
                  )}
                </div>
                {editing ? (
                  <label className="mt-4 block">
                    <span className={labelClass}>Tell us about yourself</span>
                    <textarea
                      name="bio"
                      maxLength={500}
                      rows={4}
                      value={values.bio}
                      onChange={(event) => setValue("bio")(event.target.value)}
                      className={textareaClass(darkMode)}
                    />
                    <span className="mt-1 block text-right text-xs text-slate-400">{values.bio.length}/500</span>
                  </label>
                ) : (
                  <p className={`mt-4 whitespace-pre-wrap text-[15px] leading-6 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                    {user.bio || "Add a short introduction about yourself."}
                  </p>
                )}
              </section>

              {editing && (
                <div className={`mt-5 flex flex-wrap items-center gap-3 border-t pt-5 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
                  <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-[#4caa08] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#438f09] disabled:opacity-60">
                    <Check size={17} /> {saving ? "Saving..." : "Save changes"}
                  </button>
                  <button type="button" onClick={cancelEdit} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${darkMode ? "text-slate-200 hover:bg-slate-700" : "text-slate-600 hover:bg-slate-100"}`}>
                    <X size={17} /> Cancel
                  </button>
                </div>
              )}
              <p aria-live="polite" className={`mt-3 min-h-5 text-sm ${profileNotice.includes("updated") ? "text-emerald-600" : "text-red-600"}`}>{profileNotice}</p>
            </form>

            <section className={cardClass} aria-labelledby="progress-heading">
              <div className={`flex flex-wrap items-end justify-between gap-2 border-b pb-4 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4caa08]">Your learning</p>
                  <h2 id="progress-heading" className={`${headingClass} mt-1`}>My progress</h2>
                </div>
                <span className="text-sm text-slate-400">{progress.topics.length} {progress.topics.length === 1 ? "topic practiced" : "topics practiced"}</span>
              </div>
              {progress.topics.length ? (
                <ul className={`divide-y ${darkMode ? "divide-slate-700" : "divide-slate-100"}`}>
                  {progress.topics.map((topic) => (
                    <li key={topic.slug} className="py-4 first:pt-5 last:pb-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className={`font-semibold ${darkMode ? "text-slate-100" : "text-slate-800"}`}>{topic.title}</h3>
                          <p className="mt-1 text-sm text-slate-500">
                            {topic.answers} {topic.answers === 1 ? "answer" : "answers"} · {topic.correctAnswers} {topic.correctAnswers === 1 ? "correct answer" : "correct answers"}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[#438f09]">{topic.accuracy}%</span>
                      </div>
                      <div className={`mt-3 h-2 overflow-hidden rounded-full ${darkMode ? "bg-slate-700" : "bg-slate-100"}`}>
                        <div className="h-full rounded-full bg-[#4caa08] transition-[width]" style={{ width: `${topic.accuracy}%` }} />
                      </div>
                      <p className="mt-2 text-xs text-slate-400">Last activity: {formatDateTime(topic.lastAnswered)}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-8 text-center">
                  <Target size={30} className="mx-auto text-[#4caa08]" />
                  <p className={`mt-3 font-medium ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Your journey starts with your first answer.</p>
                  <Link href="/" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#438f09] hover:underline">
                    Explore exercises <ArrowLeft size={15} className="rotate-180" />
                  </Link>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );

  function setValue(field: keyof ProfileValues) {
    return (value: string) => setValues((current) => ({ ...current, [field]: value }));
  }
}

export function ProfileUnavailable() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f8f5] px-5 text-center text-slate-800">
      <div className="max-w-md rounded-xl border border-amber-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold">Unable to load your profile</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Check the database connection and try again.
        </p>
        <Link href="/" className="mt-5 inline-flex items-center gap-2 font-semibold text-[#438f09] hover:underline">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
    </main>
  );
}

function Metric({ icon, title, value, darkMode }: { icon: React.ReactNode; title: string; value: string | number; darkMode: boolean }) {
  return (
    <div className={`rounded-lg border p-3 ${darkMode ? "border-slate-600 bg-slate-900/40" : "border-slate-200 bg-slate-50"}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[#00a6c7]">{icon}</span>
        <span className={`text-lg font-bold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>{value}</span>
      </div>
      <p className="mt-2 text-sm font-semibold text-[#00a6c7]">{title}</p>
    </div>
  );
}

function ProfileInput({
  label,
  name,
  value,
  onChange,
  darkMode,
  type = "text",
  autoComplete,
  minLength,
  maxLength,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  darkMode: boolean;
  type?: string;
  autoComplete?: string;
  minLength?: number;
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className={labelClassFor(darkMode)}>{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        minLength={minLength}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        className={inputStyle(darkMode)}
      />
    </label>
  );
}

function ProfileDetail({ label, value, darkMode }: { label: string; value: string; darkMode: boolean }) {
  return (
    <div className="min-w-0">
      <p className="text-[15px] font-medium text-[#4caa08]">{label}</p>
      <p className={`mt-1.5 min-h-6 break-words pl-3 text-[15px] ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
        {value || <span className="text-slate-400">Not provided</span>}
      </p>
    </div>
  );
}

function inputStyle(darkMode: boolean) {
  return `mt-1.5 h-11 w-full rounded-lg border px-3 text-sm outline-none transition focus:border-[#4caa08] focus:ring-2 focus:ring-[#4caa08]/15 ${darkMode ? "border-slate-600 bg-slate-900 text-slate-100" : "border-slate-300 bg-white text-slate-800"}`;
}

function textareaClass(darkMode: boolean) {
  return `mt-1.5 w-full resize-y rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:border-[#4caa08] focus:ring-2 focus:ring-[#4caa08]/15 ${darkMode ? "border-slate-600 bg-slate-900 text-slate-100" : "border-slate-300 bg-white text-slate-800"}`;
}

function labelClassFor(darkMode: boolean) {
  return `text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-600"}`;
}

function profileValues(user: ProfileUser): ProfileValues {
  return {
    username: user.username,
    displayName: user.displayName,
    email: user.email,
    phone: user.phone,
    gender: user.gender,
    birthDate: user.birthDate,
    city: user.city,
    country: user.country,
    bio: user.bio,
  };
}

function errorMessage(payload: unknown, fallback: string) {
  return isRecord(payload) && typeof payload.error === "string" ? payload.error : fallback;
}

function isProfileUser(value: unknown): value is ProfileUser {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.username === "string" &&
    typeof value.displayName === "string" &&
    typeof value.email === "string" &&
    typeof value.phone === "string" &&
    typeof value.gender === "string" &&
    typeof value.birthDate === "string" &&
    typeof value.city === "string" &&
    typeof value.country === "string" &&
    typeof value.bio === "string" &&
    value.role === "student" &&
    typeof value.createdAt === "string"
  );
}

function formatDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-US", { dateStyle: "short", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(value));
}
