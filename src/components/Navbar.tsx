"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  Cpu,
  FileText,
  FolderGit2,
  Globe,
  Image as ImageIcon,
  Moon,
  Scan,
  Sun,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

interface AboutSubpage {
  titleEn: string;
  titleId: string;
  subtitleEn: string;
  subtitleId: string;
  href: string;
  icon: LucideIcon;
}

const ABOUT_SUBPAGES: AboutSubpage[] = [
  {
    titleEn: "Project",
    titleId: "Proyek",
    subtitleEn: "Discover my latest builds",
    subtitleId: "Jelajahi karya terbaru saya",
    href: "/projects",
    icon: FolderGit2,
  },
  {
    titleEn: "Experience",
    titleId: "Pengalaman",
    subtitleEn: "My professional journey",
    subtitleId: "Perjalanan profesional saya",
    href: "/experience",
    icon: Briefcase,
  },
  {
    titleEn: "Skill",
    titleId: "Keahlian",
    subtitleEn: "Technical expertise",
    subtitleId: "Keahlian teknis",
    href: "/skills",
    icon: Cpu,
  },
  {
    titleEn: "Achievement",
    titleId: "Pencapaian",
    subtitleEn: "Milestones reached",
    subtitleId: "Pencapaian yang diraih",
    href: "/achievements",
    icon: Trophy,
  },
  {
    titleEn: "Blog",
    titleId: "Blog",
    subtitleEn: "Insights and docs",
    subtitleId: "Wawasan dan dokumentasi",
    href: "/blog",
    icon: BookOpen,
  },
  {
    titleEn: "Gallery",
    titleId: "Galeri",
    subtitleEn: "Visual portfolio & moments",
    subtitleId: "Portofolio visual & momen",
    href: "/gallery",
    icon: ImageIcon,
  },
  {
    titleEn: "Resume",
    titleId: "Resume",
    subtitleEn: "View or download my CV",
    subtitleId: "Lihat atau unduh CV saya",
    href: "/resume",
    icon: FileText,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, lang, toggleLang, t } = useApp();
  const [time, setTime] = useState<string>("--:--:--");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsAboutOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsAboutOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isAboutActive = ABOUT_SUBPAGES.some((item) =>
    pathname.startsWith(item.href)
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 pointer-events-none">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-3">
        {/* Left: Live Real-Time Clock */}
        <Link
          href="/"
          className="pointer-events-auto font-mono-code text-xs tracking-widest text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors px-2 py-1.5"
          aria-label="Home"
        >
          {time}
        </Link>

        {/* Center: Glassmorphic Pill Nav */}
        <nav
          ref={dropdownRef}
          aria-label="Primary Navigation"
          className="pointer-events-auto relative"
        >
          <div className="flex items-center gap-1 rounded-full border border-black/10 dark:border-white/15 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-xl px-1.5 py-1.5 shadow-sm dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
            <Link
              href="/"
              onClick={() => setIsAboutOpen(false)}
              className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                pathname === "/"
                  ? "bg-black text-white dark:bg-white dark:text-black shadow-sm"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white"
              }`}
            >
              {t("Home", "Beranda")}
            </Link>

            <button
              type="button"
              onClick={() => setIsAboutOpen((prev) => !prev)}
              aria-expanded={isAboutOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                isAboutActive || isAboutOpen
                  ? "bg-black text-white dark:bg-white dark:text-black shadow-sm"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white"
              }`}
            >
              <span>{t("About", "Tentang")}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isAboutOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <Link
              href="/contact"
              onClick={() => setIsAboutOpen(false)}
              className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                pathname === "/contact"
                  ? "bg-black text-white dark:bg-white dark:text-black shadow-sm"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white"
              }`}
            >
              {t("Contact", "Kontak")}
            </Link>
          </div>

          {/* About Dropdown Panel */}
          <AnimatePresence>
            {isAboutOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                role="menu"
                className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[310px] sm:w-[360px] rounded-2xl border border-black/10 dark:border-white/15 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl p-2 shadow-2xl"
              >
                <div className="flex flex-col gap-0.5">
                  {ABOUT_SUBPAGES.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname.startsWith(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setIsAboutOpen(false)}
                        className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                          isActive
                            ? "bg-black/5 dark:bg-white/10"
                            : "hover:bg-black/5 dark:hover:bg-white/5"
                        }`}
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/10 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-tight">
                            {t(item.titleEn, item.titleId)}
                          </span>
                          <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                            {t(item.subtitleEn, item.subtitleId)}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Right: 3 Circular Icon Buttons */}
        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href="https://arfazrllworkspace.vercel.app/"
            target="_blank"
            rel="noreferrer"
            title="Focus Mode"
            aria-label="Focus Mode"
            className="w-9 h-9 rounded-full border border-black/15 dark:border-white/15 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black/40 dark:hover:border-white/40 transition-all"
          >
            <Scan className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={toggleLang}
            title={t("Switch Language", "Ganti Bahasa")}
            aria-label="Toggle Language"
            className="relative w-9 h-9 rounded-full border border-black/15 dark:border-white/15 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black/40 dark:hover:border-white/40 transition-all cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span className="absolute -bottom-1 -right-1 rounded-full bg-black text-white dark:bg-white dark:text-black px-1 py-[1px] font-mono-code text-[8px] font-bold leading-none">
              {lang}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title={t("Toggle Theme", "Ganti Tema")}
            aria-label="Toggle Theme"
            className="w-9 h-9 rounded-full border border-black/15 dark:border-white/15 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black/40 dark:hover:border-white/40 transition-all cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
