import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const isDark = theme === "dark";
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const goldHex = "#c8a24e";

  const t = {
    isDark,
    theme,
    toggleTheme,
    goldHex,
    bg: isDark ? "bg-neutral-950" : "bg-stone-50",
    text: isDark ? "text-stone-100" : "text-stone-900",
    muted: isDark ? "text-stone-400" : "text-stone-500",
    surface: isDark ? "bg-neutral-900 border-neutral-800" : "bg-white border-stone-200",
    surface2: isDark ? "bg-neutral-800/70" : "bg-stone-100",
    border: isDark ? "border-neutral-800" : "border-stone-200",
    gold: isDark ? "text-amber-400" : "text-amber-700",
    goldBg: isDark
      ? "bg-gradient-to-br from-amber-400 to-amber-700"
      : "bg-gradient-to-br from-amber-600 to-amber-800",
  };

  return <ThemeContext.Provider value={t}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
