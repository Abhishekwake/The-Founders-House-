"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

type Theme = "dark" | "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("tfh-theme", next);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  };

  const isLight = !mounted || theme === "light";

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
    >
      <span className={isLight ? "theme-icon theme-icon-hide" : "theme-icon theme-icon-show"} aria-hidden="true">
        <Sun size={16} strokeWidth={2} />
      </span>
      <span className={isLight ? "theme-icon theme-icon-show" : "theme-icon theme-icon-hide"} aria-hidden="true">
        <Moon size={16} strokeWidth={2} />
      </span>
    </button>
  );
}
