"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  Braces,
  Building2,
  CalendarClock,
  ChartColumn,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  CircleGauge,
  Clock3,
  Coffee,
  Columns3,
  Contrast,
  Cpu,
  Database,
  Ellipsis,
  Files,
  Globe2,
  House,
  Languages,
  Laptop,
  Lightbulb,
  LogIn,
  Menu,
  MessagesSquare,
  MonitorCog,
  Search,
  Settings,
  Share2,
  Sigma,
  Terminal,
  UserRound,
  UsersRound,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import Lenis from "lenis";
import type { CategoryIcon, LearningCategory } from "../lib/categories";
import { useDarkMode } from "../lib/use-dark-mode";

function topicSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .replace(/-{2,}/g, "-");
}

const iconByName = {
  gauge: CircleGauge,
  check: Check,
  calendar: CalendarClock,
  people: UsersRound,
  settings: Settings,
  code: Braces,
  chart: ChartNoAxesCombined,
  brain: BrainCircuit,
  briefcase: BriefcaseBusiness,
} satisfies Record<CategoryIcon, typeof CircleGauge>;

const menuSections = [
  [
    { label: "Home", icon: House },
    { label: "Aptitude", icon: Sigma },
    { label: "Arithmetic Aptitude", icon: Sigma },
    { label: "Data Interpretation", icon: ChartColumn },
    { label: "Verbal Ability", icon: Languages },
    { label: "Logical Reasoning", icon: BrainCircuit },
    { label: "Verbal Reasoning", icon: Languages },
    { label: "Nonverbal Reasoning", icon: Columns3 },
  ],
  [
    { label: "Online Tests", icon: Clock3 },
    { label: "Current Affairs", icon: Globe2 },
    { label: "General Knowledge", icon: Lightbulb },
    { label: "HR Interview", icon: MessagesSquare },
    { label: "Group Discussion", icon: UsersRound },
    { label: "Placement Papers", icon: Files },
    { label: "Technical Interview", icon: MonitorCog },
  ],
  [
    { label: "Mechanical Engineering", icon: Wrench },
    { label: "Civil Engineering", icon: Building2 },
    { label: "ECE", icon: Cpu },
    { label: "EEE", icon: Zap },
    { label: "CSE", icon: Laptop },
    { label: "Read more...", icon: Ellipsis },
  ],
  [
    { label: "C Programming", icon: Terminal },
    { label: "C++", icon: Columns3 },
    { label: "C#", icon: Coffee },
    { label: "Java", icon: Coffee },
    { label: "Database", icon: Database },
  ],
] as const;

export default function HomeExperience({
  categories,
}: {
  categories: LearningCategory[];
}) {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(true);
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [notice, setNotice] = useState("");
  const [signedIn, setSignedIn] = useState(false);

  const visibleCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return categories;
    return categories.filter((category) =>
      [category.title, ...category.items].some((item) =>
        item.toLowerCase().includes(normalizedQuery),
      ),
    );
  }, [categories, query]);

  useEffect(() => {
    let lenis: Lenis | null = null;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      lenis = new Lenis({ autoRaf: true, anchors: true, smoothWheel: true });
    }

    const cards = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    document.documentElement.classList.add("reveal-ready");
    cards.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
      lenis?.destroy();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, [visibleCategories]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/auth/me", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const result: unknown = await response.json();
        if (
          typeof result === "object" &&
          result !== null &&
          "user" in result &&
          typeof result.user === "object" &&
          result.user !== null
        ) {
          setSignedIn(true);
        }
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Could not check the current account.", error);
        }
      });

    return () => controller.abort();
  }, []);

  async function sharePage() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNotice("Link copied to clipboard");
    } catch {
      setNotice("Share this page with a friend");
    }
    window.setTimeout(() => setNotice(""), 2400);
  }

  return (
    <div className={`app-shell min-h-screen ${darkMode ? "is-dark" : ""}`}>
      <header className={`sticky top-0 z-30 flex h-[72px] items-center justify-between px-4 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:px-7 ${darkMode ? "bg-slate-800" : "bg-[#f2f2f2]"}`}>
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className={`icon-button -ml-1 ${darkMode ? "text-slate-100 hover:bg-slate-700" : ""}`}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <a href="#home" className="flex items-center gap-2.5" aria-label="IndiaBIX home">
            <Image
              src="/brand-symbol.svg"
              alt=""
              width={26}
              height={26}
              priority
              fetchPriority="high"
              className="h-[26px] w-[26px]"
            />
            <span className={`whitespace-nowrap text-[25px] font-bold leading-none tracking-[-1.3px] ${darkMode ? "text-slate-100" : "text-[#182334]"}`}>
              IndiaBIX
            </span>
          </a>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <label className={`search-box hidden h-[44px] w-[250px] items-center gap-3 rounded-xl border px-3 sm:flex lg:w-[250px] ${darkMode ? "border-slate-600 bg-slate-900" : "border-[#d1d1d1]"}`}>
            <Search size={19} strokeWidth={2.2} className={`shrink-0 ${darkMode ? "text-slate-200" : "text-[#172537]"}`} />
            <input
              aria-label="Search topics"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              className={`min-w-0 flex-1 bg-transparent text-[15px] outline-none ${darkMode ? "text-slate-100 placeholder:text-slate-400" : "placeholder:text-[#777]"}`}
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear search" className="text-slate-400 hover:text-slate-700">
                <X size={16} />
              </button>
            )}
          </label>
          <button onClick={sharePage} aria-label="Share this page" className={`icon-button ${darkMode ? "text-slate-100 hover:bg-slate-700" : ""}`}>
            <Share2 size={19} fill="currentColor" strokeWidth={1.6} />
          </button>
          <button
            onClick={toggleDarkMode}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className={`icon-button ${darkMode ? "text-slate-100 hover:bg-slate-700" : ""}`}
          >
            <Contrast size={21} strokeWidth={1.8} />
          </button>
          <Link href={signedIn ? "/profile" : "/login"} aria-label={signedIn ? "My account" : "Sign in"} className={`icon-button ${darkMode ? "text-slate-100 hover:bg-slate-700" : ""}`}>
            {signedIn ? <UserRound size={20} strokeWidth={2.2} /> : <LogIn size={20} strokeWidth={2.2} />}
          </Link>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-72px)]">
        <nav
          aria-label="Main navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`sticky top-[72px] h-[calc(100vh-72px)] shrink-0 overflow-hidden transition-[width] duration-300 ease-in-out ${
            menuOpen ? "w-[min(270px,42vw)]" : "w-0"
          }`}
        >
          <div className={`flex h-full w-[min(270px,42vw)] flex-col border-r p-4 shadow-xl ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}>
          <div className="flex items-center justify-between">
            <div className="flex min-w-0 items-center gap-3">
            </div>
          </div>

          <div className="mt-4 flex-1 overflow-y-auto">
            {menuSections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="mb-6">
                {sectionIndex === 0 && (
                  <h2 className={`mb-4 text-sm font-semibold uppercase ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
                    Main Menu
                  </h2>
                )}
                {sectionIndex === 2 && (
                  <h2 className={`mb-4 text-sm font-semibold uppercase ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
                    Engineering Topics
                  </h2>
                )}
                {sectionIndex === 3 && (
                  <h2 className={`mb-4 text-sm font-semibold uppercase ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
                    Programming Languages
                  </h2>
                )}
                <ul className="space-y-2">
                  {section.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.label === "Home" ? "/" : item.label === "Aptitude" ? "#practice-categories" : `/topics/${topicSlug(item.label)}`}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${darkMode ? "text-slate-100 hover:bg-slate-700 hover:text-emerald-300" : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"}`}
                      >
                        <item.icon size={18} className="shrink-0 text-[#4caa08]" />
                        {item.label}
                        <ArrowRight size={15} className="ml-auto shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={`mt-4 border-t pt-4 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
            <button
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className={`flex w-full items-center justify-center gap-2 rounded-lg border py-2 text-sm font-medium transition ${darkMode ? "border-slate-600 bg-slate-900 text-slate-100 hover:bg-slate-700" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"}`}
            >
              <Contrast size={18} strokeWidth={1.8} />
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
          </div>
        </nav>

      <main id="home" className="mx-auto w-full min-w-0 max-w-[1600px] px-4 pb-14 pt-[22px] sm:px-6">
        <section className="mb-[19px]">
          <h1 className={`mb-[5px] text-[22px] font-semibold leading-7 tracking-[-0.35px] ${darkMode ? "text-lime-400" : "text-[#4caa08]"}`}>
            Welcome to IndiaBIX.Com!
          </h1>
          <p className={`text-[16px] leading-6 ${darkMode ? "text-slate-200" : "text-[#172537]"}`}>
            Aptitude questions and answers for your placement interviews and competitive exams!
          </p>
          <label className={`search-box mt-4 flex h-11 items-center gap-3 rounded-xl border px-3 sm:hidden ${darkMode ? "border-slate-600 bg-slate-900" : "border-[#d1d1d1]"}`}>
            <Search size={19} className={`shrink-0 ${darkMode ? "text-slate-200" : "text-[#172537]"}`} />
            <input
              aria-label="Search topics"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search topics"
              className={`min-w-0 flex-1 bg-transparent text-[15px] outline-none ${darkMode ? "text-slate-100 placeholder:text-slate-400" : "placeholder:text-[#777]"}`}
            />
            {query && <button onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}
          </label>
        </section>

        <section
          id="practice-categories"
          aria-label="Practice categories"
          className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCategories.map((category, index) => {
            const CategoryIllustration = iconByName[category.icon];
            const normalizedQuery = query.trim().toLowerCase();
            const titleMatches = category.title.toLowerCase().includes(normalizedQuery);
            const matchingItems = normalizedQuery && !titleMatches
              ? category.items.filter((item) => item.toLowerCase().includes(normalizedQuery))
              : category.items;

            return (
              <article
                key={category.slug}
                id={category.slug}
                data-reveal
                className={`category-card group relative min-h-[228px] overflow-hidden rounded-[5px] border px-[30px] pb-[25px] pt-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.17)] ${darkMode ? "border-slate-700 bg-slate-800" : "border-[#e6e6e6] bg-white"}`}
                style={{ transitionDelay: `${(index % 3) * 55}ms` }}
              >
                <CategoryIllustration
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-[27px] right-[27px] h-[94px] w-[94px] transition duration-300 group-hover:scale-105 ${darkMode ? "text-slate-700 group-hover:text-slate-600" : "text-[#f0f0f0] group-hover:text-[#e8f4dc]"}`}
                  strokeWidth={2.4}
                />
                <h2 className={`relative z-10 mb-[20px] text-[21px] font-semibold leading-7 tracking-[-0.3px] ${darkMode ? "text-lime-400" : "text-[#4caa08]"}`}>
                  {category.title}
                </h2>
                <ul className="relative z-10 space-y-[10px]">
                  {matchingItems.map((item) => (
                    <li key={item}>
                      <Link
                        href={`/topics/${topicSlug(item)}`}
                        className={`inline-flex items-center gap-[9px] text-[16px] leading-6 transition-colors ${darkMode ? "text-slate-200 hover:text-lime-300" : "text-[#172537] hover:text-[#4caa08]"}`}
                      >
                        <ChevronRight size={14} strokeWidth={2.2} className={`shrink-0 ${darkMode ? "text-slate-300" : "text-[#173148]"}`} />
                        <span>{item}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
          {visibleCategories.length === 0 && (
            <div className={`col-span-full rounded-xl border border-dashed py-12 text-center ${darkMode ? "border-slate-600 text-slate-300" : "border-slate-300 text-slate-500"}`}>
              No topics found for “{query}”. Try another search.
            </div>
          )}
        </section>

        <footer className={`mt-12 flex flex-col items-center justify-between gap-3 border-t pt-5 text-sm sm:flex-row ${darkMode ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-500"}`}>
          <span>Practice a little. Achieve a lot.</span>
          <a href="#home" className={`inline-flex items-center gap-1 font-medium hover:underline ${darkMode ? "text-lime-400" : "text-[#4caa08]"}`}>
            Back to top <ChevronRight size={15} className="-rotate-90" />
          </a>
        </footer>
      </main>
      </div>
      <div aria-live="polite" className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
        {notice && <p className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white shadow-lg">{notice}</p>}
      </div>
    </div>
  );
}