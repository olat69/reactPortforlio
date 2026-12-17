import { useEffect, useState } from "react";
import { ThemeContext } from "./useTheme";

export const ThemeProvider = ({ children }) => {
  // The first client render must match the HTML produced at build time.
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    try {
      setTheme(localStorage.getItem("theme") || preferred);
    } catch {
      setTheme(preferred);
    }
  }, []);

  useEffect(() => {
    if (!theme) return;
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The theme still works for this visit when storage is blocked.
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme: theme ?? "dark", toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
