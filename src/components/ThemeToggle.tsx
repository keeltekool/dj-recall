"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button
        className="inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-[220ms]"
        style={{
          borderColor: "var(--border-strong)",
          color: "var(--fg)",
        }}
        aria-label="Toggle theme"
      >
        ☀
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-[220ms] hover:border-[var(--accent)] hover:text-[var(--accent)]"
      style={{
        borderColor: "var(--border-strong)",
        color: "var(--fg)",
      }}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? "☾" : "☀"}
    </button>
  );
}
