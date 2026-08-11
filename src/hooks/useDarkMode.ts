// src/hooks/useDarkMode.ts

import { useState, useEffect } from "react";

const getStoredDarkMode = () => localStorage.getItem("darkMode") === "true";

export const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(getStoredDarkMode);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem("darkMode", newMode.toString());
  };

  // Keep the DOM in sync with the current mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  return { isDarkMode, toggleDarkMode };
};
