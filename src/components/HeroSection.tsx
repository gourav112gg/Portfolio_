"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, Bot, Github, Instagram, Linkedin, Zap } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

export default function HeroSection() {
  const { t } = useApp();
  const { content } = useContent();
  const { profile } = content;
  const [botHovered, setBotHovered] = useState(false);

  return (
    <section className="sticky top-0 z-0 min-h-screen flex flex-col justify-center bg-white dark:bg-black overflow-hidden pt-40 pb-20">
      {/* Dot Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_#444_0.5px,_transparent_0.5px)] [background-size:24px_24px] opacity-20"
        aria-hidden="true"
      />

      {/* Aceternity-Style Oscillating X-Crossing Spotlight Beams */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Left Spotlight Group (-45deg) */}
        <motion.div
          animate={{ x: [0, 80, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-screen h-screen pointer-events-none"
        >
          <div
            style={{
              transform: "translateY(-300px) rotate(-45deg)",
              background:
                "radial-gradient(68.54% 68.72% at 55.02% 31.46%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 50%, transparent 80%)",
            }}
            className="absolute top-0 left-0 w-[560px] h-[1380px]"
          />
          <div
            style={{
              transform: "rotate(-45deg) translate(5%, -50%)",
              background:
                "radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 80%, transparent 100%)",
            }}
            className="absolute top-0 left-0 w-[240px] h-[1380px] origin-top-left"
          />
          <div
            style={{
              transform: "rotate(-45deg) translate(-180%, -70%)",
              background:
                "radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 80%, transparent 100%)",
            }}
            className="absolute top-0 left-0 w-[240px] h-[1380px] origin-top-left"
          />
        </motion.div>

        {/* Right Spotlight Group (+45deg) */}
        <motion.div
          animate={{ x: [0, -80, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-screen h-screen pointer-events-none"
        >
          <div
            style={{
              transform: "translateY(-300px) rotate(45deg)",
              background:
                "radial-gradient(68.54% 68.72% at 55.02% 31.46%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 50%, transparent 80%)",
            }}
            className="absolute top-0 right-0 w-[560px] h-[1380px]"
          />
          <div
            style={{
              transform: "rotate(45deg) translate(-5%, -50%)",
              background:
                "radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 80%, transparent 100%)",
            }}
            className="absolute top-0 right-0 w-[240px] h-[1380px] origin-top-right"
          />
          <div
            style={{
              transform: "rotate(45deg) translate(180%, -70%)",
              background:
                "radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 80%, transparent 100%)",
            }}
            className="absolute top-0 right-0 w-[240px] h-[1380px] origin-top-right"
          />
        </motion.div>
      </div>

      {/* Left-Edge Tab: AVAILABLE FOR OPPORTUNITY (Top-to-Bottom, rounded-r-3xl) */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 hidden sm:block"
      >
        <a
          href="https://zanqir.online/"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white text-black py-10 px-4 text-[10px] font-black uppercase tracking-[0.5em] shadow-2xl rounded-r-3xl border-r border-y border-zinc-200 cursor-pointer hover:px-5 transition-all"
        >
          <span className="block [writing-mode:vertical-rl] rotate-0">
            {t(profile.availabilityText, "TERSEDIA UNTUK PELUANG")}
          </span>
        </a>
      </motion.div>

      {/* Main Centered 3-Row Hero Container */}
      <div className="relative z-10 w-full max-w-[105rem] mx-auto px-6 flex flex-col justify-center md:items-center gap-4">
        {/* ROW 1: bio1 (right-aligned beside AI & DATA) + AI & DATA + GitHub anchored to corner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center relative"
        >
          <p className="text-xs leading-relaxed tracking-[0.2em] font-medium uppercase md:text-right md:max-w-[220px] text-zinc-500 dark:text-[hsl(0,0%,65%)]">
            {t(
              profile.bioLeft,
              "HALO, SAYA GOURAV GARG. SAYA MEMBANGUN SISTEM SKALABEL BERBASIS KECERDASAN."
            )}
          </p>

          <div className="relative inline-flex items-center">
            <h1 className="text-[clamp(3rem,11vw,13rem)] font-black leading-[0.85] tracking-tighter text-shiny px-4 uppercase select-none pointer-events-none">
              AI &amp; DATA
            </h1>
            <motion.a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:flex absolute -top-4 right-2 z-30 pointer-events-auto cursor-pointer text-zinc-500 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors"
            >
              <Github width={32} height={32} strokeWidth={2} />
            </motion.a>
          </div>
        </motion.div>

        {/* ROW 2: LinkedIn anchored above S of SCI + SCI [Zap] ENCE */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="flex items-center md:justify-center relative z-20"
        >
          <div className="relative inline-flex items-center">
            <motion.a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:flex absolute -top-8 left-4 z-30 pointer-events-auto cursor-pointer text-zinc-500 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors"
            >
              <Linkedin width={32} height={32} strokeWidth={2} />
            </motion.a>

            <h1 className="text-[clamp(3rem,11vw,13rem)] font-black leading-[0.85] tracking-tighter px-4 uppercase select-none flex items-center pointer-events-none">
              <span className="text-shiny">SCI</span>
              <motion.a
                href={profile.workspaceUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Focus Mode Workspace"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center justify-center group cursor-pointer pointer-events-auto mx-[0.05em]"
                title="Open Focus Mode Workspace"
              >
                <Zap
                  className="w-[0.8em] h-[0.8em] text-sky-400 group-hover:text-sky-300 transition-colors"
                  strokeWidth={1.5}
                />
              </motion.a>
              <span className="text-shiny">ENCE</span>
            </h1>
          </div>
        </motion.div>

        {/* ROW 3: EN [Bot] GINEER + Instagram anchored cleanly above R of GINEER + bio2 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center relative z-30"
        >
          <div className="relative inline-flex items-center">
            <h1 className="text-[clamp(3rem,11vw,13rem)] font-black leading-[0.85] tracking-tighter px-4 uppercase select-none flex items-center pointer-events-none">
              <span className="text-shiny">EN</span>
              <span
                className="relative inline-flex items-center justify-center mx-[0.05em] pointer-events-auto"
                onMouseEnter={() => setBotHovered(true)}
                onMouseLeave={() => setBotHovered(false)}
              >
                <AnimatePresence>
                  {botHovered && (
                    <motion.span
                      initial={{ opacity: 0, y: 6, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.92 }}
                      className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white text-black px-3 py-1 text-[11px] font-semibold tracking-normal normal-case shadow-xl border border-zinc-200 z-30 pointer-events-none"
                    >
                      Talk to my AI Assistant
                    </motion.span>
                  )}
                </AnimatePresence>
                <motion.span
                  animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-flex items-center justify-center group cursor-pointer"
                >
                  <Bot
                    className="w-[0.85em] h-[0.85em] text-yellow-500 fill-yellow-500/10 group-hover:text-yellow-400 group-hover:fill-yellow-400/20 transition-colors"
                    strokeWidth={2}
                  />
                </motion.span>
              </span>
              <span className="text-shiny">GINEER</span>
            </h1>

            <motion.a
              href={profile.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:flex absolute top-0 -right-4 z-40 pointer-events-auto cursor-pointer text-zinc-500 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors"
            >
              <Instagram width={32} height={32} strokeWidth={2} />
            </motion.a>
          </div>

          <p className="text-xs leading-relaxed tracking-widest font-medium uppercase text-left md:max-w-[235px] md:pt-8 text-zinc-500 dark:text-[hsl(0,0%,65%)]">
            {t(
              profile.bioRight,
              "TERBUKA UNTUK SEGALA BENTUK KOLABORASI, TANPA BATAS LOKASI DAN BAHASA."
            )}
          </p>
        </motion.div>
      </div>

      {/* Bottom Bar: Left Hairline + JAKARTA, ID — 2026 + Expanding Pill CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="relative z-10 w-full max-w-[105rem] mx-auto px-6 md:px-20 mt-16 md:mt-24 flex items-center gap-6"
      >
        <div className="flex-1 h-[1px] bg-black/10 dark:bg-white/10" />

        <span className="text-xs font-bold tracking-[0.3em] text-zinc-500 dark:text-[hsl(0,0%,65%)] whitespace-nowrap uppercase">
          {profile.location} — 2026
        </span>

        <Link
          href="/resume"
          aria-label={t("View Resume", "Lihat Resume")}
          className="group h-12 w-12 hover:w-44 bg-black text-white dark:bg-white dark:text-black rounded-full shadow-xl flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 px-3.5 shrink-0"
        >
          <span className="hidden group-hover:inline-block whitespace-nowrap text-[11px] font-bold uppercase tracking-widest">
            {t("View Resume", "Lihat Resume")}
          </span>
          <ArrowDownRight className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:rotate-45" />
        </Link>
      </motion.div>
    </section>
  );
}
