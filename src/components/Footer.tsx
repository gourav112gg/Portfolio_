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
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

const DRAWER_MARQUEE =
  "BACKEND ARCHITECTURE • UI/UX DESIGN • CREATIVE CODING • SYSTEM OPTIMIZATION • OPEN TO OPPORTUNITIES • FRONTEND DEVELOPMENT";

const ABOUT_SUBPAGES: {
  label: string;
  href: string;
  visibilityKey?: "featuredProjects" | "journey" | "certifications" | "latestStories" | "gallery";
}[] = [
  { label: "Projects", href: "/projects", visibilityKey: "featuredProjects" },
  { label: "Experience", href: "/experience", visibilityKey: "journey" },
  { label: "Skills", href: "/skills" },
  { label: "Achievements", href: "/achievements", visibilityKey: "certifications" },
  { label: "Blog", href: "/blog", visibilityKey: "latestStories" },
  { label: "Gallery", href: "/gallery", visibilityKey: "gallery" },
];

export default function Footer() {
  const { t } = useApp();
  const { content } = useContent();
  const { profile } = content;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [altCopyright, setAltCopyright] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [jakartaTime, setJakartaTime] = useState<string>("--:--:--");

  useEffect(() => {
    const id = setInterval(() => {
      setAltCopyright((prev) => !prev);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  // Only show scroll-to-top button once scrolled deep into the page
  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 1200);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setJakartaTime(`${formatted} IST`);
      } catch {
        setJakartaTime("IST (UTC+5:30)");
      }
    };

    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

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
      {/* Document-Bottom Footer (not floating over sections) */}
      <footer className="relative z-20 mt-auto w-full bg-white dark:bg-black border-t border-zinc-200 dark:border-white/10 px-6 md:px-14 py-8">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: Copyright */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
              © 2026
            </span>
            <div className="relative h-4 overflow-hidden min-w-[175px]">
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
                    : `${profile.name}.`}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Social Icons + MORE ^ */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={profile.workspaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Workspace"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 px-4 py-2 font-mono-code text-[11px] font-semibold uppercase tracking-wider transition-transform hover:scale-[1.03]"
            >
              <span>MORE</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Scroll-to-Top Button (appears only after scrolling down) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black shadow-xl transition-transform hover:-translate-y-0.5"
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
            <div className="relative border-b border-white/10 py-4 overflow-hidden">
              <div className="animate-marquee-left whitespace-nowrap">
                {[0, 1].map((dup) => (
                  <span
                    key={dup}
                    className="mx-6 font-mono-code text-[11px] uppercase tracking-[0.28em] text-zinc-400"
                  >
                    {DRAWER_MARQUEE} •
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation drawer"
                className="absolute right-5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-950 shadow-lg hover:scale-105 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 4-Column Directory */}
            <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {/* Col 1: LINKS */}
              <div className="space-y-4">
                <p className="font-mono-code text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  LINKS
                </p>
                <ul className="space-y-3 text-xl font-semibold">
                  <li>
                    <Link
                      href="/"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-zinc-300 transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/resume"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-zinc-300 transition-colors"
                    >
                      Resume
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-zinc-300 transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setAboutOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 hover:text-zinc-300 transition-colors"
                    >
                      <span>About</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {aboutOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-3 pt-2 space-y-2 text-sm font-normal text-zinc-400"
                        >
                          {ABOUT_SUBPAGES.filter(
                            (sub) =>
                              !sub.visibilityKey ||
                              content.sectionVisibility[sub.visibilityKey]
                          ).map((sub) => (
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

              {/* Col 2: SOCIALS */}
              <div className="space-y-4">
                <p className="font-mono-code text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  SOCIALS
                </p>
                <ul className="space-y-3 text-base text-zinc-300">
                  <li>
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Col 3: LOCAL TIME */}
              <div className="space-y-4">
                <p className="font-mono-code text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  LOCAL TIME
                </p>
                <p className="font-mono-code text-lg font-semibold text-white">
                  {jakartaTime}
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(profile.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-zinc-400 hover:text-white underline underline-offset-4"
                >
                  {profile.location}
                </a>
              </div>

              {/* Col 4: VERSION */}
              <div className="space-y-4">
                <p className="font-mono-code text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  VERSION
                </p>
                <p className="text-lg font-semibold text-white">2026 © Edition</p>
              </div>
            </div>

            {/* Oversized Bottom Wordmark */}
            <div className="w-full overflow-hidden border-t border-white/10 pt-4 pb-2 px-4 text-center select-none">
              <p className="font-black tracking-tighter leading-[0.82] text-[15vw] text-white/95">
                GOURAV GARG
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
