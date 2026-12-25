"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";

export type Lang = "EN" | "ID";
export type Theme = "dark" | "light";

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  toggleLang: () => void;
  isTransitioningLang: boolean;
  t: (en: string, id: string) => string;
}

const AppContext = createContext<AppContextType>({
  theme: "dark",
  toggleTheme: () => {},
  lang: "EN",
  toggleLang: () => {},
  isTransitioningLang: false,
  t: (en) => en,
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [lang, setLang] = useState<Lang>("EN");
  const [isTransitioningLang, setIsTransitioningLang] = useState(false);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Sync html class with theme
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleLang = () => {
    setIsTransitioningLang(true);
    setTimeout(() => {
      setLang((prev) => (prev === "EN" ? "ID" : "EN"));
      setTimeout(() => {
        setIsTransitioningLang(false);
      }, 350);
    }, 300);
  };

  const t = (en: string, id: string) => (lang === "EN" ? en : id);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        toggleLang,
        isTransitioningLang,
        t,
      }}
    >
      {children}
      {isTransitioningLang && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white transition-opacity duration-300">
          <span className="font-mono-code text-sm tracking-[0.35em] uppercase">
            {lang === "EN" ? "Indonesia" : "English"}
          </span>
        </div>
      )}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
