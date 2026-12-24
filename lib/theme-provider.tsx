"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "indiabix-dark";

type ThemeContextValue = {
  darkMode: boolean;
  toggleDarkMode: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const darkMode = useSyncExternalStore(
    subscribeToTheme,
    getDarkModeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    const next = !getDarkModeSnapshot();
    localStorage.setItem(STORAGE_KEY, String(next));
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.dispatchEvent(new Event("indiabix-theme-change"));
  }, []);

  const value = useMemo(() => ({ darkMode, toggleDarkMode }), [darkMode, toggleDarkMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function getDarkModeSnapshot() {
  return localStorage.getItem(STORAGE_KEY) === "true";
}

function getServerThemeSnapshot() {
  return false;
}

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("indiabix-theme-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("indiabix-theme-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useDarkMode() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useDarkMode must be used within a ThemeProvider");
  }
  return context;
}