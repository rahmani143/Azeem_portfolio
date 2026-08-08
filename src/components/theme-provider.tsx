"use client";

import * as React from "react";

type ThemeType = "light" | "dark" | "glsl";

type ThemeContextValue = {
  theme: ThemeType;
  resolvedTheme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  themes: ThemeType[];
};

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: ThemeType;
  themes?: ThemeType[];
  attribute?: string;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
};

const STORAGE_KEY = "theme";
const DEFAULT_THEME: ThemeType = "dark";

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined);

function getStoredTheme(): ThemeType | null {
  if (typeof window === "undefined") return null;
  const storedTheme = window.localStorage.getItem(STORAGE_KEY);
  if (storedTheme === "light" || storedTheme === "dark" || storedTheme === "glsl") {
    return storedTheme;
  }
  return null;
}

function applyTheme(theme: ThemeType) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("light", "dark", "glsl");
  root.classList.add(theme);
}

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  themes = ["light", "dark", "glsl"],
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<ThemeType>(() => {
    if (typeof window === "undefined") return defaultTheme;
    return getStoredTheme() ?? defaultTheme;
  });

  React.useEffect(() => {
    applyTheme(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage failures
    }
  }, [theme]);

  const setTheme = React.useCallback((value: ThemeType) => {
    setThemeState(value);
  }, []);

  const value = React.useMemo(
    () => ({
      theme,
      resolvedTheme: theme,
      setTheme,
      themes,
    }),
    [theme, setTheme, themes]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
