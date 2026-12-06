"use client";

import { useTheme } from "@/context/theme-context";
import { BsMoon, BsSun } from "react-icons/bs";

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="fixed bottom-3 right-3 z-[1001] flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/85 shadow-xl shadow-black/10 backdrop-blur-lg transition hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-gray-950/85 sm:bottom-5 sm:right-5 sm:h-12 sm:w-12"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      aria-pressed={theme === "dark"}
    >
      {theme === "light" ? (
        <BsSun aria-hidden="true" />
      ) : (
        <BsMoon aria-hidden="true" />
      )}
    </button>
  );
}
