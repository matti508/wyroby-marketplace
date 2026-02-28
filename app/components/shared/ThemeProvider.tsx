"use client";

import { useEffect } from "react";
import { useThemeStore } from "../../lib/theme-store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.style.setProperty("--background", "#F5F0EB");
      root.style.setProperty("--foreground", "#1C1C1E");
      root.style.setProperty("--stone", "#3A3A3C");
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.style.setProperty("--background", "#1C1C1E");
      root.style.setProperty("--foreground", "#1C1C1E");
      root.style.setProperty("--stone", "#D4C5B0");
      root.classList.add("dark");
      root.classList.remove("light");
    }
  }, [theme]);

  return <>{children}</>;
}
