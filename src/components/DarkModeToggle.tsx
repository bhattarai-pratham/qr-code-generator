// src/components/DarkModeToggle.tsx

import React from "react";

interface DarkModeToggleProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const DarkModeToggle: React.FC<DarkModeToggleProps> = ({ isDarkMode, toggleDarkMode }) => (
  <button
    onClick={toggleDarkMode}
    className="absolute top-4 right-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
  >
    {isDarkMode ? "Light Mode" : "Dark Mode"}
  </button>
);

export default DarkModeToggle;
