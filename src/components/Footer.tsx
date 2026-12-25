"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
  X,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";

const DRAWER_MARQUEE =
  "BACKEND ARCHITECTURE • UI/UX DESIGN • CREATIVE CODING • SYSTEM OPTIMIZATION • OPEN TO OPPORTUNITIES • FRONTEND DEVELOPMENT";

const ABOUT_SUBPAGES = [
  { label: "About Me", href: "/about" },
  { label: "Projects Archive", href: "/projects" },
  { label: "Experience & Labs", href: "/experience" },
  { label: "Certifications", href: "/certificates" },
  { label: "Journal & Blog", href: "/blog" },
  { label: "Visual Gallery", href: "/gallery" },
];

export default function Footer() {
  const { t } = useApp();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [altCopyright, setAltCopyright] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [jakartaTime, setJakartaTime] = useState<string>("--:--:--");

  // Alternate copyright label every 3.5 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setAltCopyright((prev) => !prev);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  // Show scroll-to-top button when scrolled down
  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Live Jakarta UTC+7 clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setJakartaTime(`${formatted} WIB`);
      } catch {
        setJakartaTime("UTC+7");
      }
    };

    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Lock body scroll & Escape handler when drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Floating Bottom Pill Bar */}
      <footer className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl">
        <div className="flex items-center justify-between gap-3 rounded-full border border-zinc-200/80 dark:border-white/15 bg-white/85 dark:bg-[#0b0b0f]/85 backdrop-blur-xl px-4 sm:px-5 py-2.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.25)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]">
          {/* Left: Copyright */}
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
              © 2026
            </span>
            <div className="relative h-4 overflow-hidden min-w-[140px] sm:min-w-[185px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={altCopyright ? "rights" : "name"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="block truncate text-xs font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {altCopyright
                    ? t("All rights reserved.", "Hak cipta dilindungi.")
                    : "Syahril Arfian Almazril."}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Social Icons + MORE ^ */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={SOCIAL_LINKS.workspace}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Workspace"
                className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                aria-label="Twitter"
                onClick={() => setDrawerOpen(true)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider transition-transform hover:scale-[1.03]"
            >
              <span>MORE</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-4 right-4 sm:right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 dark:border-white/15 bg-white/90 dark:bg-[#0b0b0f]/90 backdrop-blur-xl text-zinc-800 dark:text-white shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Full-Screen Overlay Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-zinc-950 text-white"
          >
            {/* Top Marquee + Close Button */}
            <div>
              <div className="border-b border-white/10 py-3.5 overflow-hidden">
                <div className="animate-marquee-fast">
                  {[0, 1].map((dup) => (
                    <span
                      key={dup}
                      className="font-mono-code text-xs tracking-[0.25em] uppercase text-zinc-300 whitespace-nowrap pr-8"
                    >
                      {DRAWER_MARQUEE} • {DRAWER_MARQUEE} •
                    </span>
                  ))}
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation drawer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-zinc-950 shadow-lg transition-transform hover:scale-105"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 4-Column Directory */}
            <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {/* Column 1: LINKS */}
              <div>
                <p className="font-mono-code text-[11px] tracking-[0.25em] uppercase text-zinc-500 mb-5">
                  LINKS
                </p>
                <ul className="space-y-3 text-lg font-medium">
                  <li>
                    <Link
                      href="/"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-emerald-400 transition-colors"
                    >
                      {t("Home", "Beranda")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/resume"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-emerald-400 transition-colors"
                    >
                      Resume
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-emerald-400 transition-colors"
                    >
                      {t("Contact", "Kontak")}
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setAboutOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                    >
                      <span>{t("About", "Tentang")}</span>
                      {aboutOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>

                    <AnimatePresence>
                      {aboutOpen && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-2.5 ml-3 space-y-2 border-l border-white/15 pl-3.5 text-sm text-zinc-400 overflow-hidden"
                        >
                          {ABOUT_SUBPAGES.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                onClick={() => setDrawerOpen(false)}
                                className="hover:text-white transition-colors"
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                </ul>
              </div>

              {/* Column 2: SOCIALS */}
              <div>
                <p className="font-mono-code text-[11px] tracking-[0.25em] uppercase text-zinc-500 mb-5">
                  SOCIALS
                </p>
                <ul className="space-y-3 text-lg font-medium">
                  <li>
                    <a
                      href={SOCIAL_LINKS.email}
                      className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-zinc-400" />
                      <span>Email</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-zinc-400" />
                      <span>LinkedIn</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                    >
                      <Instagram className="w-4 h-4 text-zinc-400" />
                      <span>Instagram</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                    >
                      <Github className="w-4 h-4 text-zinc-400" />
                      <span>GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 3: LOCAL TIME */}
              <div>
                <p className="font-mono-code text-[11px] tracking-[0.25em] uppercase text-zinc-500 mb-5">
                  LOCAL TIME
                </p>
                <p className="font-mono-code text-2xl font-semibold tracking-tight text-white">
                  {jakartaTime}
                </p>
                <p className="mt-2 text-sm text-zinc-400">Jakarta, Indonesia</p>
              </div>

              {/* Column 4: VERSION */}
              <div>
                <p className="font-mono-code text-[11px] tracking-[0.25em] uppercase text-zinc-500 mb-5">
                  VERSION
                </p>
                <p className="font-mono-code text-lg font-medium text-white">
                  2026 © Edition
                </p>
                <p className="mt-2 text-sm text-zinc-400">
                  {t(
                    "Engineered with Next.js 15 & TypeScript",
                    "Dibangun dengan Next.js 15 & TypeScript"
                  )}
                </p>
              </div>
            </div>

            {/* Oversized Bottom Wordmark */}
            <div className="w-full overflow-hidden border-t border-white/10 pt-4 pb-2 px-4 select-none">
              <p className="text-center font-bold uppercase tracking-[0.06em] text-[15vw] leading-[0.85] text-white/90">
                ARFAZRLL
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
