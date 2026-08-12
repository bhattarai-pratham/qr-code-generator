// src/hooks/useDarkMode.ts

import { useEffect, useState } from "react";

const STORAGE_KEY = "darkMode";

const getInitialDarkMode = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored !== null) return stored === "true";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

export const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode);

  const setDarkMode = (next: boolean) => {
    setIsDarkMode(next);
    localStorage.setItem(STORAGE_KEY, next.toString());
  };

  const toggleDarkMode = () => setDarkMode(!isDarkMode);

  // Keep the DOM in sync with the current mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  return { isDarkMode, setDarkMode, toggleDarkMode };
};
