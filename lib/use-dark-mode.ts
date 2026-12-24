"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "indiabix-dark";

export function useDarkMode() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      const enabled = localStorage.getItem(STORAGE_KEY) === "true";
      setDarkMode(enabled);
      document.documentElement.dataset.theme = enabled ? "dark" : "light";
    };

    syncTheme();
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((current) => {
      const next = !current;
      localStorage.setItem(STORAGE_KEY, String(next));
      document.documentElement.dataset.theme = next ? "dark" : "light";
      return next;
    });
  }, []);

  return { darkMode, toggleDarkMode };
}