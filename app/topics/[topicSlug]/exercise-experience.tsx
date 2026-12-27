"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CircleHelp,
  CheckCircle2,
  Filter,
  Folder,
  Printer,
  Contrast,
  Share2,
} from "lucide-react";
import { useDarkMode } from "../../../lib/use-dark-mode";
import { isRecord } from "../../../lib/request";

export type ExerciseSection = { slug: string; title: string };

export type ExerciseQuestion = {
  slug: string;
  prompt: string;
  options: { text: string; isCorrect: boolean }[];
  answer: string;
  explanation: string;
  difficulty: string;
  section: string;
};

function ZezinhoTopAd() {
  return (
    <div
      role="complementary"
      aria-label="Anúncio fictício da Zezinho Brinquedos"
      className="mb-7 grid min-h-[245px] overflow-hidden rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 via-orange-50 to-emerald-100 shadow-lg sm:grid-cols-[1.05fr_0.95fr]"
    >
      <div className="relative z-10 flex flex-col items-start justify-center p-6 sm:p-8">
        <span className="mb-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-800">
          Anúncio · loja fictícia
        </span>
        <p className="text-sm font-bold uppercase tracking-wide text-orange-700">
          Zezinho Brinquedos
        </p>
        <h2 className="mt-1 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
          A imaginação
          <br />
          ganha vida!
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-700">
          Monte, invente e brinque com o Kit Cidade Colorida.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-sm text-slate-600 line-through">R$ 119,90</span>
          <span className="text-xl font-extrabold text-emerald-800">R$ 89,90</span>
          <span className="rounded-md bg-emerald-700 px-2 py-1 text-xs font-bold text-white">
            ZE10 · 10% OFF
          </span>
        </div>
      </div>
      <div className="relative min-h-[190px] sm:min-h-[245px]">
        <Image
          src="/ads/zezinho-playroom.svg"
          alt="Ilustração 3D original de brinquedos coloridos em uma sala de brincar"
          fill
          sizes="(max-width: 640px) 100vw, 40vw"
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}

function ZezinhoSideAd() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-violet-100 bg-gradient-to-b from-white to-violet-50 shadow-lg"
    >
      <div className="relative h-[220px]">
        <Image
          src="/ads/zezinho-robot.svg"
          alt="Ilustração 3D original de um robô de brinquedo entre blocos coloridos"
          fill
          sizes="(max-width: 1024px) 100vw, 30vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-violet-800 shadow">
          Brinquedo do mês
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
          Zezinho Brinquedos · oferta fictícia
        </p>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900">
          Robô Zeca
        </h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Um amigo montável para inventar novas aventuras.
        </p>
        <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-slate-100 pt-4">
          <span className="text-sm text-slate-500">Preço de demonstração</span>
          <span className="whitespace-nowrap text-lg font-extrabold text-violet-800">
            R$ 59,90
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ExerciseExperience({
  topicTitle,
  questions,
  sections,
  databaseError,
}: {
  topicTitle: string;
  questions: ExerciseQuestion[];
  sections: ExerciseSection[];
  databaseError?: string;
}) {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [showAnswers, setShowAnswers] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [accountNotice, setAccountNotice] = useState("");
  const [sectionQuery, setSectionQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState<string | null>(
    sections[0]?.slug ?? null
  );

  const { darkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/favorites", { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 401) return;
        const payload: unknown = await response.json();
        if (!response.ok || !isRecord(payload) || !Array.isArray(payload.favorites)) {
          setAccountNotice("Could not load your favorite questions.");
          return;
        }
        setFavorites(payload.favorites.filter((slug): slug is string => typeof slug === "string"));
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== "AbortError") {
          setAccountNotice("Could not connect to load your favorite questions.");
        }
      });
    return () => controller.abort();
  }, []);

  async function recordAnswer(questionSlug: string, optionIndex: number) {
    if (selected[questionSlug] === optionIndex) return;
    setSelected((current) => ({ ...current, [questionSlug]: optionIndex }));
    setAccountNotice("");
    try {
      const response = await fetch("/api/progress/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionSlug, optionIndex }),
      });
      if (response.status === 401) {
        setAccountNotice("Sign in to save answers and track your progress.");
      } else if (!response.ok) {
        const payload: unknown = await response.json();
        setAccountNotice(isRecord(payload) && typeof payload.error === "string" ? payload.error : "Could not save your answer.");
      }
    } catch (error) {
      console.error("Could not save the answer.", error);
      setAccountNotice("Could not save your answer. Check your connection and try again.");
    }
  }

  async function toggleFavorite(questionSlug: string) {
    const nextFavorite = !favorites.includes(questionSlug);
    setAccountNotice("");
    try {
      const response = await fetch("/api/favorites", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionSlug, favorite: nextFavorite }),
      });
      if (response.status === 401) {
        setAccountNotice("Sign in to save favorite questions.");
        return;
      }
      if (!response.ok) {
        const payload: unknown = await response.json();
        setAccountNotice(isRecord(payload) && typeof payload.error === "string" ? payload.error : "Could not update favorites.");
        return;
      }
      setFavorites((current) =>
        nextFavorite
          ? [...current, questionSlug]
          : current.filter((slug) => slug !== questionSlug),
      );
    } catch (error) {
      console.error("Could not update the saved question.", error);
      setAccountNotice("Could not update favorites. Check your connection and try again.");
    }
  }

  const filteredSections = sections.filter((section) =>
    section.title.toLowerCase().includes(sectionQuery.trim().toLowerCase()),
  );
  const activeSection =
    filteredSections.find((section) => section.slug === selectedSection) ??
    filteredSections[0] ??
    null;
  const visibleQuestions = activeSection
    ? questions.filter((question) => question.section === activeSection.slug)
    : [];

  return (
    <main
      className={`app-shell min-h-screen bg-[#f7f8fa] text-[#172537] ${
        darkMode ? "is-dark" : ""
      }`}
    >
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-4">
          <Link
            href="/"
            className={`inline-flex items-center gap-2 text-sm font-semibold ${darkMode ? "text-lime-400" : "text-[#4caa08]"}`}
          >
            <ArrowLeft size={18} /> IndiaBIX
          </Link>
          <div className="flex items-center gap-2">
            <button
              aria-label="Share topic"
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
              className={`exercise-icon ${darkMode ? "text-slate-100" : "text-slate-700"}`}
            >
              <Share2 size={18} />
            </button>
            <button
              aria-label="Print questions"
              onClick={() => window.print()}
              className={`exercise-icon ${darkMode ? "text-slate-100" : "text-slate-700"}`}
            >
              <Printer size={18} />
            </button>
            <button
                onClick={toggleDarkMode}
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                className={`exercise-icon ${darkMode ? "text-slate-100" : "text-slate-700"}`}
              >
                <Contrast size={18} />
              </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-4 py-8">
        <nav
            className={`mb-5 text-sm ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >

          <Link href="/" className="hover:text-[#4caa08]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className={darkMode ? "text-slate-200" : "text-slate-700"}>
            {topicTitle}
          </span>
        </nav>

        {accountNotice && (
          <p role="status" className={`mb-5 rounded-lg border px-4 py-3 text-sm ${darkMode ? "border-amber-700 bg-amber-950/40 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
            {accountNotice}{" "}
            {accountNotice.startsWith("Sign in") && (
              <Link href="/login" className="ml-1 font-semibold underline underline-offset-2">
                Sign in
              </Link>
            )}
          </p>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <ZezinhoTopAd />
        <aside
          aria-label="Anúncio lateral da Zezinho Brinquedos"
          className="min-w-0 lg:row-span-2 lg:sticky lg:top-20"
        >
          <ZezinhoSideAd />
        </aside>
        <div className="min-w-0 lg:col-start-1">
        {sections.length > 0 && (
          <section className="mb-7 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="px-5 py-5">
              <label
                className={`flex h-14 items-center gap-3 rounded-lg border px-4 ${
                  darkMode
                    ? "border-slate-600 bg-slate-900 text-slate-200"
                    : "border-slate-300 bg-white text-slate-700"
                }`}
              >
                <Filter size={18} className="shrink-0" />
                <input
                  type="search"
                  aria-label="Filtrar seções"
                  placeholder="Filtrar"
                  value={sectionQuery}
                  onChange={(event) => setSectionQuery(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-slate-500"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 gap-x-10 gap-y-1 px-5 py-4 sm:grid-cols-2">
              {filteredSections.map((section) => {
                const isSelected = activeSection?.slug === section.slug;

                return (
                  <button
                    key={section.slug}
                    type="button"
                    onClick={() => setSelectedSection(section.slug)}
                    className={`flex items-center gap-2.5 rounded-lg px-2 py-2.5 text-left text-[15px] transition ${
                      isSelected
                        ? "bg-emerald-50 text-[#3d8f06]"
                        : darkMode
                          ? "text-slate-200 hover:bg-slate-700"
                          : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Folder
                      size={20}
                      className={`shrink-0 ${
                        isSelected ? "text-[#4caa08]" : "text-amber-400"
                      }`}
                      fill="currentColor"
                    />
                    <span className={isSelected ? "font-medium" : ""}>
                      {section.title}
                    </span>
                  </button>
                );
              })}
              {filteredSections.length === 0 && (
                <p className={`col-span-full py-3 text-center text-sm ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
                  Nenhuma seção encontrada.
                </p>
              )}
            </div>
          </section>
        )}

        {/* Título do exercício atual */}
        {activeSection && (
          <h1 className={`mb-6 text-xl font-medium ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
            <span className="font-semibold">Exercise : </span>
            <span className={darkMode ? "text-lime-400" : "text-[#4caa08]"}>
              {topicTitle} - {activeSection.title}
            </span>
          </h1>
        )}

        {databaseError ? (
          <section className="rounded-xl border border-amber-200 bg-amber-50 px-6 py-10 text-center">
            <CircleHelp size={34} className="mx-auto mb-3 text-amber-600" />
            <h2 className="font-semibold text-amber-950">Database setup required</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-amber-900">
              {databaseError}. Add{" "}
              <code className="rounded bg-white px-1.5 py-0.5">MONGODB_URI</code>{" "}
              to <code className="rounded bg-white px-1.5 py-0.5">.env</code>, then
              run <code className="rounded bg-white px-1.5 py-0.5">npm run db:seed</code>{" "}
              and restart the app.
            </p>
          </section>
        ) : !activeSection && sectionQuery.trim() ? (
          <section className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <CircleHelp size={34} className="mx-auto mb-3 text-slate-400" />
            <h2 className="font-semibold">Nenhuma seção encontrada</h2>
            <p className={`mt-1 text-sm ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
              Tente outro termo de busca.
            </p>
          </section>
        ) : visibleQuestions.length === 0 ? (
          <section className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <CircleHelp size={34} className="mx-auto mb-3 text-slate-400" />
            <h2 className="font-semibold">No questions are available yet</h2>
            <p className={`mt-1 text-sm ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
              Run the database seeder to add exercises for this topic.
            </p>
          </section>
        ) : (
          <div className="space-y-5">
            {visibleQuestions.map((question, questionIndex) => {
              const chosenIndex = selected[question.slug];

              return (
                <article
                  key={question.slug}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
                    <p className={`font-semibold leading-7 ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
                      <span className="mr-2 text-[#4caa08]">
                        {questionIndex + 1}.
                      </span>
                      {question.prompt}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(question.slug)}
                      aria-label={favorites.includes(question.slug) ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                      aria-pressed={favorites.includes(question.slug)}
                      className={`exercise-icon shrink-0 ${favorites.includes(question.slug) ? "text-[#4caa08]" : darkMode ? "text-slate-300" : "text-slate-600"}`}
                    >
                      {favorites.includes(question.slug) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                    </button>
                  </div>
                  <div className="space-y-2 px-5 py-4">
                    {question.options.map((option, optionIndex) => {
                      const letters = ["A", "B", "C", "D", "E"];
                      const isChosen = chosenIndex === optionIndex;
                      const reveal = showAnswers || isChosen;
                      const isCorrect = option.isCorrect;
                      const isWrong = isChosen && !isCorrect;

                      return (
                        <button
                          key={`${question.slug}-${optionIndex}`}
                          type="button"
                          onClick={() => recordAnswer(question.slug, optionIndex)}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-[15px] transition ${
                            isCorrect && reveal
                              ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                              : isWrong
                                ? "bg-red-50 text-red-800 ring-1 ring-red-200"
                                : isChosen
                                  ? "bg-blue-50 text-blue-900 ring-1 ring-blue-200"
                                  : "hover:bg-slate-50"
                          }`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                              isCorrect && reveal
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : isWrong
                                  ? "border-red-500 bg-red-500 text-white"
                                  : darkMode
                                    ? "border-slate-500 text-slate-200"
                                    : "border-slate-300 text-slate-700"
                            }`}
                          >
                            {letters[optionIndex]}
                          </span>
                          <span className="flex-1">{option.text}</span>
                          {isCorrect && reveal && (
                            <CheckCircle2 size={18} className="text-emerald-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {(showAnswers || chosenIndex !== undefined) && (
                    <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-sm">
                      <p className={`font-semibold ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
                        Answer: {question.answer}
                      </p>
                      <p className={`mt-1 leading-6 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}

            <button
              onClick={() => setShowAnswers(true)}
              className="w-full rounded-lg bg-[#243b53] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#172537]"
            >
              Show all answers
            </button>
          </div>
        )}
        </div>
        </div>
      </div>
    </main>
  );
}