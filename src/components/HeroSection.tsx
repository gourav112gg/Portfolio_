"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

function GithubOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 sm:w-5 sm:h-5"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 sm:w-5 sm:h-5"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 sm:w-5 sm:h-5"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function HeroSection() {
  const { t } = useApp();

  return (
    <section className="min-h-screen relative flex flex-col justify-between pt-28 pb-8 px-6 md:px-14 overflow-hidden hero-spotlight">
      {/* Subtle Dot-Grid Background + Diagonal Spotlight Beams */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_#444_0.5px,_transparent_0.5px)] [background-size:24px_24px] opacity-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/4 w-[600px] h-[900px] -rotate-45 bg-gradient-to-b from-black/[0.04] dark:from-white/[0.07] via-transparent to-transparent blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 right-1/4 w-[420px] h-[750px] -rotate-45 bg-gradient-to-b from-black/[0.03] dark:from-white/[0.05] via-transparent to-transparent blur-2xl"
        aria-hidden="true"
      />

      {/* Left edge vertical rotated solid white pill tab (no green dot) */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 hidden sm:flex"
      >
        <Link
          href="/contact"
          style={{ writingMode: "vertical-rl" }}
          className="rotate-180 flex items-center bg-black text-white dark:bg-white dark:text-black px-2 py-4 rounded-l-xl font-mono-code text-[10px] font-semibold tracking-[0.22em] uppercase shadow-lg hover:px-2.5 transition-all"
        >
          {t("AVAILABLE FOR OPPORTUNITY", "TERSEDIA UNTUK PELUANG")}
        </Link>
      </motion.div>

      {/* Top Left Bio Blurb */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[1600px] w-full mx-auto"
      >
        <p className="font-mono-code text-[11px] tracking-[0.2em] uppercase max-w-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {t(
            "HI, I'M SYAHRIL ARFIAN ALMAZRIL. I BUILD SCALABLE SYSTEMS POWERED BY INTELLIGENCE.",
            "HALO, SAYA SYAHRIL ARFIAN ALMAZRIL. SAYA MEMBANGUN SISTEM SKALABEL BERBASIS KECERDASAN."
          )}
        </p>
      </motion.div>

      {/* Center Monumental 3-Line Headline with Corner-Tucked Social Icons */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto my-auto py-10 sm:py-12">
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.75rem] font-black tracking-tighter leading-[0.9] uppercase select-none">
          {/* Line 1: AI & DATA + GitHub tucked at top-right corner */}
          <motion.span
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start gap-2"
          >
            <span className="bg-gradient-to-r from-zinc-950 via-zinc-950 to-zinc-400 dark:from-white dark:via-white dark:to-zinc-500 bg-clip-text text-transparent">
              AI &amp; DATA
            </span>
            <a
              href="https://github.com/Arfazrll"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="mt-1 sm:mt-2 inline-flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:scale-110 transition-all"
            >
              <GithubOutlineIcon />
            </a>
          </motion.span>

          {/* Line 2: LinkedIn tucked at top-left of SOFT + Lightning SVG + WARE */}
          <motion.span
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-2 sm:gap-x-3"
          >
            <a
              href="https://linkedin.com/in/syahril-arfian-almazril"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="self-start mt-1 sm:mt-2 inline-flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:scale-110 transition-all"
            >
              <LinkedinOutlineIcon />
            </a>
            <span>SOFT</span>
            <motion.span
              whileHover={{ scale: 1.18, rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center justify-center cursor-pointer"
              title="High-Velocity Engineering"
            >
              <svg
                viewBox="0 0 48 64"
                className="w-8 h-10 sm:w-12 sm:h-14 md:w-14 md:h-16 lg:w-16 lg:h-20 drop-shadow-[0_0_16px_rgba(56,189,248,0.45)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M27 4L7 35H23L19 60L41 27H25L27 4Z"
                  fill="#38bdf8"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
            <span className="bg-gradient-to-r from-zinc-950 via-zinc-950 to-zinc-400 dark:from-white dark:via-white dark:to-zinc-500 bg-clip-text text-transparent">
              WARE
            </span>
          </motion.span>

          {/* Line 3: EN + Robot Face SVG + GINEER + Instagram tucked at top-right */}
          <motion.span
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-2 sm:gap-x-3"
          >
            <span>EN</span>
            <motion.span
              whileHover={{ rotate: 12, scale: 1.12 }}
              transition={{ type: "spring", stiffness: 320, damping: 16 }}
              className="inline-flex items-center justify-center cursor-pointer"
              title="Autonomous Intelligence"
            >
              <svg
                viewBox="0 0 64 64"
                className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 drop-shadow-[0_0_16px_rgba(234,179,8,0.4)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line
                  x1="32"
                  y1="6"
                  x2="32"
                  y2="14"
                  stroke="#eab308"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="32" cy="5" r="3.5" fill="#eab308" />
                <rect
                  x="10"
                  y="14"
                  width="44"
                  height="38"
                  rx="10"
                  fill="#eab308"
                />
                <rect x="4" y="26" width="6" height="14" rx="3" fill="#ca8a04" />
                <rect x="54" y="26" width="6" height="14" rx="3" fill="#ca8a04" />
                <circle cx="23" cy="30" r="4.5" fill="#09090b" />
                <circle cx="41" cy="30" r="4.5" fill="#09090b" />
                <circle cx="24" cy="29" r="1.4" fill="#ffffff" />
                <circle cx="42" cy="29" r="1.4" fill="#ffffff" />
                <rect x="21" y="40" width="22" height="4.5" rx="2.25" fill="#09090b" />
              </svg>
            </motion.span>
            <span className="bg-gradient-to-r from-zinc-950 via-zinc-950 to-zinc-400 dark:from-white dark:via-white dark:to-zinc-500 bg-clip-text text-transparent">
              GINEER
            </span>
            <a
              href="https://instagram.com/arfazrll"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="self-start mt-1 sm:mt-2 inline-flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:scale-110 transition-all"
            >
              <InstagramOutlineIcon />
            </a>
          </motion.span>
        </h1>
      </div>

      {/* Right Bio Blurb + Bottom Hairline Bar */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-end"
        >
          <p className="font-mono-code text-[11px] tracking-[0.2em] uppercase max-w-xs ml-auto text-right text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {t(
              "OPEN TO ALL FORMS OF COLLABORATION, REGARDLESS OF LOCATION AND LANGUAGE.",
              "TERBUKA UNTUK SEGALA BENTUK KOLABORASI, TANPA BATAS LOKASI DAN BAHASA."
            )}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="border-t border-black/10 dark:border-white/10 pt-5 flex items-center justify-between"
        >
          <span className="font-mono-code text-xs tracking-widest text-zinc-600 dark:text-zinc-400">
            JAKARTA, ID — 2026
          </span>

          <Link
            href="/resume"
            aria-label={t("View Resume", "Lihat Resume")}
            title={t("View Resume", "Lihat Resume")}
            className="w-12 h-12 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
          >
            <ArrowDownRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
