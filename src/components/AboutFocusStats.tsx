"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

interface StatItem {
  id: string;
  labelEn: string;
  labelId: string;
  target: number;
  decimals: number;
  suffixEn: string;
  suffixId: string;
  href: string;
}

const STATS: StatItem[] = [
  {
    id: "cgpa",
    labelEn: "Current CGPA",
    labelId: "Current CGPA",
    target: 9.0,
    decimals: 1,
    suffixEn: " /10",
    suffixId: " /10",
    href: "/resume",
  },
  {
    id: "projects",
    labelEn: "Projects",
    labelId: "Projects",
    target: 15,
    decimals: 0,
    suffixEn: "+",
    suffixId: "+",
    href: "/projects",
  },
  {
    id: "experience",
    labelEn: "Years Experience",
    labelId: "Years Experience",
    target: 1,
    decimals: 0,
    suffixEn: "+",
    suffixId: "+",
    href: "/experience",
  },
  {
    id: "tools",
    labelEn: "Tools & Tech",
    labelId: "Tools & Tech",
    target: 40,
    decimals: 0,
    suffixEn: "+",
    suffixId: "+",
    href: "/skills",
  },
];

function AnimatedCounter({
  target,
  decimals,
  suffix,
}: {
  target: number;
  decimals: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState<string>(
    decimals > 0 ? target.toFixed(decimals) : target.toString()
  );

  useEffect(() => {
    if (!isInView) return;

    const duration = 1200;
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      setDisplayValue(
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString()
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(
          decimals > 0 ? target.toFixed(decimals) : target.toString()
        );
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

function FourPointStar({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
    </svg>
  );
}

export interface AboutFocusStatsProps {
  showCoreFocus?: boolean;
  showStatsAndAbout?: boolean;
}

function StatsAndAboutTrack() {
  const { t } = useApp();
  const { content } = useContent();
  const trackRef = useRef<HTMLDivElement>(null);

  const parseStat = (raw: string, fallback: number, fallbackSuffix: string) => {
    const match = String(raw || "").trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return { target: fallback, decimals: fallback % 1 !== 0 ? 1 : 0, suffix: fallbackSuffix };
    const num = parseFloat(match[1]);
    return {
      target: Number.isFinite(num) ? num : fallback,
      decimals: match[1].includes(".") ? match[1].split(".")[1].length : 0,
      suffix: match[2] || fallbackSuffix,
    };
  };

  const liveStats: StatItem[] = [
    {
      id: "cgpa",
      labelEn: "Current CGPA",
      labelId: "Current CGPA",
      ...parseStat(content.stats?.cgpa ?? "9.0", 9.0, ""),
      suffixEn: " /10",
      suffixId: " /10",
      href: "/resume",
    },
    {
      id: "projects",
      labelEn: "Projects",
      labelId: "Projects",
      ...parseStat(content.stats?.projectsCount ?? "15+", 15, "+"),
      suffixEn: (content.stats?.projectsCount ?? "15+").replace(/[\d.]/g, "") || "+",
      suffixId: (content.stats?.projectsCount ?? "15+").replace(/[\d.]/g, "") || "+",
      href: "/projects",
    },
    {
      id: "experience",
      labelEn: "Years Experience",
      labelId: "Years Experience",
      ...parseStat(content.stats?.yearsExperience ?? "1+", 1, "+"),
      suffixEn: (content.stats?.yearsExperience ?? "1+").replace(/[\d.]/g, "") || "+",
      suffixId: (content.stats?.yearsExperience ?? "1+").replace(/[\d.]/g, "") || "+",
      href: "/experience",
    },
    {
      id: "tools",
      labelEn: "Tools & Tech",
      labelId: "Tools & Tech",
      ...parseStat(content.stats?.toolsCount ?? "40+", 40, "+"),
      suffixEn: (content.stats?.toolsCount ?? "40+").replace(/[\d.]/g, "") || "+",
      suffixId: (content.stats?.toolsCount ?? "40+").replace(/[\d.]/g, "") || "+",
      href: "/skills",
    },
  ];

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Scrub horizontally from Panel 1 (Stats) to Panel 2 (About Me)
  const trackX = useTransform(scrollYProgress, [0.1, 0.55], ["0vw", "-100vw"]);
  // Outer frame subtle scale + radius during scrub
  const frameScale = useTransform(scrollYProgress, [0, 0.15, 0.5], [1, 0.985, 1]);
  // Rising rounded-t-[80px] About Me curtain inside Panel 2
  const aboutCardY = useTransform(scrollYProgress, [0.5, 0.85], ["28vh", "0vh"]);
  const aboutCardScale = useTransform(scrollYProgress, [0.5, 0.85], [0.91, 1]);

  return (
      <div className="relative z-10 mt-[20vh] bg-white dark:bg-[#050507] shadow-[0_-25px_70px_rgba(0,0,0,0.45)]">
        {/* BLOCK 0 (h-[520vh]): 200vw HORIZONTAL SCRUBBED TRACK */}
        <div ref={trackRef} className="relative h-[520vh] w-full">
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <motion.div
              style={{ x: trackX, scale: frameScale }}
              className="flex w-[200vw] h-full origin-center"
            >
              {/* PANEL 1 (100vw): PROFESSIONAL STATISTICS */}
              <div className="w-screen h-full flex flex-col justify-between px-6 sm:px-12 md:px-16 py-20 md:py-24 shrink-0">
                <div className="space-y-6 max-w-5xl">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 dark:border-white/15 bg-zinc-100/70 dark:bg-white/[0.04] px-4 py-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-zinc-700 dark:text-zinc-300">
                      {t("PROFESSIONAL STATISTICS", "STATISTIK PROFESIONAL")}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.03] text-zinc-950 dark:text-white">
                      {t("Data that speaks. AI that reasons.", "Data yang berbicara. AI yang bernalar.")}
                    </h2>
                    <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.03] text-zinc-950 dark:text-white">
                      {t("Software that ships.", "Perangkat lunak yang siap rilis.")}
                    </h2>
                    <p className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-400 dark:text-zinc-500 pt-2">
                      {t("Three disciplines, one engineer", "Tiga disiplin, satu insinyur")}
                    </p>
                    <p className="text-2xl sm:text-4xl md:text-5xl font-editorial italic text-zinc-600 dark:text-zinc-400">
                      {t("and the numbers behind the work.", "dan angka di balik setiap karya.")}
                    </p>
                  </div>
                </div>

                {/* Bottom Metrics Bar + Scroll to Explore */}
                <div className="space-y-6">
                  <div className="flex justify-end">
                    <span className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                      <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                      {t("Scroll to Explore", "Gulir untuk Jelajahi")}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-zinc-200 dark:border-white/10 pt-8">
                    {liveStats.map((stat) => (
                      <Link
                        key={stat.id}
                        href={stat.href}
                        className="group rounded-2xl border border-zinc-200/80 dark:border-white/10 bg-zinc-50/70 dark:bg-white/[0.02] p-5 hover:border-zinc-400 dark:hover:border-white/30 transition-all"
                      >
                        <div className="flex items-center justify-between text-xs font-mono-code uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                          <span>{t(stat.labelEn, stat.labelId)}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
                          <AnimatedCounter
                            target={stat.target}
                            decimals={stat.decimals}
                            suffix={t(stat.suffixEn, stat.suffixId)}
                          />
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* PANEL 2 (100vw): RISING ROUNDED-T-[80px] ABOUT ME CURTAIN */}
              <div className="w-screen h-full relative flex items-end shrink-0 px-2 sm:px-6 pt-16">
                <motion.div
                  style={{ y: aboutCardY, scale: aboutCardScale }}
                  className="w-full h-full origin-bottom rounded-t-[48px] md:rounded-t-[80px] bg-zinc-900 text-white border-t border-x border-white/10 flex flex-col justify-between overflow-hidden px-6 sm:px-14 py-12 md:py-16"
                >
                  {/* Top Row: About Me Pill + My Short Story + Portrait Card */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-5">
                      <span className="inline-flex items-center rounded-full border border-white/20 px-4 py-1.5 font-mono-code text-xs uppercase tracking-[0.22em] text-zinc-300">
                        {t("About Me", "Tentang Saya")}
                      </span>
                      <h3 className="text-3xl sm:text-5xl font-editorial italic text-white">
                        {t("My Short Story", "Cerita Singkat Saya")}
                      </h3>
                      <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                        {t(
                          "A B.Tech Computer Science (AI & Data Science) student at Chandigarh Engineering College, CGC Jhanjeri (Punjab, India) shipping full-stack and AI products end to end — from architecture to production.",
                          "A B.Tech Computer Science (AI & Data Science) student at Chandigarh Engineering College, CGC Jhanjeri (Punjab, India) shipping full-stack and AI products end to end — from architecture to production."
                        )}
                      </p>
                    </div>

                    <div className="lg:col-span-5 flex justify-start lg:justify-end">
                      <div className="relative w-52 h-64 sm:w-60 sm:h-72 rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black flex flex-col items-center justify-center p-6 text-center shadow-2xl">
                        <div className="w-20 h-20 rounded-full bg-[#D1FF4D] text-black flex items-center justify-center font-black text-2xl mb-4">
                          GG
                        </div>
                        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-400">
                          Profile
                        </p>
                        <p className="text-sm font-semibold text-white mt-1">
                          Gourav Garg
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Giant AI ENGINEER + #D1FF4D Lime 4-Point Star Marquee */}
                  <div className="w-full overflow-hidden border-t border-white/10 pt-6">
                    <div className="animate-marquee-fast flex items-center gap-8 whitespace-nowrap">
                      {[0, 1, 2, 3].map((idx) => (
                        <div key={idx} className="flex items-center gap-8">
                          <span className="text-[4.5rem] sm:text-[7.5rem] md:text-[10rem] lg:text-[12rem] font-black tracking-tighter leading-none uppercase text-white">
                            AI ENGINEER
                          </span>
                          <span className="inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#D1FF4D] text-black shrink-0">
                            <FourPointStar className="w-7 h-7 sm:w-10 sm:h-10" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
  );
}

export default function AboutFocusStats({
  showCoreFocus = true,
  showStatsAndAbout = true,
}: AboutFocusStatsProps = {}) {
  const { t } = useApp();

  if (!showCoreFocus && !showStatsAndAbout) {
    return null;
  }

  return (
    <div className="relative">
      {showCoreFocus && (
        <div className="sticky top-0 h-screen w-full flex items-center justify-center z-0 overflow-hidden px-4 sm:px-8 md:px-14 bg-white dark:bg-[#050507]">
          <div className="relative w-full max-w-[1440px] border border-red-900/60 dark:border-red-500/40 p-7 sm:p-12 md:p-16 bg-zinc-50/40 dark:bg-black/40">
            {/* 4 Red Corner Square Anchors */}
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-red-500" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500" aria-hidden="true" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-red-500" aria-hidden="true" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-red-500" aria-hidden="true" />

            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-14">
              <span className="font-mono-code text-xs tracking-[0.22em] uppercase text-red-600 dark:text-red-500">
                {t("CORE FOCUS", "FOKUS UTAMA")}
              </span>
              <span className="font-mono-code text-xs tracking-[0.22em] uppercase text-zinc-500 dark:text-zinc-400">
                {t("AI, DATA & SOFTWARE ENGINEER", "INSINYUR AI, DATA & PERANGKAT LUNAK")}
              </span>
            </div>

            {/* Large Editorial Quote / Manifesto */}
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-zinc-950 dark:text-white mb-12 md:mb-16">
              &ldquo;Build for real people.{" "}
              <span className="text-zinc-400 dark:text-zinc-500">
                Keep it simple, make it secure,
              </span>{" "}
              <span className="font-editorial italic font-normal text-zinc-900 dark:text-zinc-100">
                and never let the AI claim more than it knows.
              </span>
              &rdquo;
            </h2>

            {/* Bottom 3-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-black/10 dark:border-white/10">
              <div>
                <p className="text-base md:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {t(
                    "I build intelligent systems and the",
                    "Saya membangun sistem cerdas dan"
                  )}{" "}
                  <span className="font-editorial italic text-zinc-950 dark:text-white">
                    {t("data infrastructure", "infrastruktur data")}
                  </span>{" "}
                  {t(
                    "that makes them reliable at scale.",
                    "yang membuatnya andal dalam skala besar."
                  )}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono-code text-[11px] tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400">
                  {t("SCOPE & PLATFORM", "CAKUPAN & PLATFORM")}
                </p>
                <p className="text-sm md:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t(
                    "Focusing on predictive models, optimized data processing, and RAG pipelines designed for production environments and measurable performance.",
                    "Berfokus pada model prediktif, pemrosesan data teroptimasi, dan pipeline RAG yang dirancang untuk lingkungan produksi dan performa terukur."
                  )}
                </p>
                <p className="font-editorial italic text-sm text-red-600 dark:text-red-400 pt-1">
                  {t(
                    "Bridging labs and live systems.",
                    "Menjembatani riset dan sistem produksi."
                  )}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono-code text-[11px] tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400">
                  {t("INTEGRATION", "INTEGRASI")}
                </p>
                <p className="text-sm md:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t(
                    "Beyond models, I architect full-stack ecosystems: secure backends, robust data architectures, and scalable pipelines.",
                    "Di luar model, saya merancang ekosistem full-stack: backend aman, arsitektur data tangguh, dan pipeline skalabel."
                  )}
                </p>
                <span className="font-signature text-3xl text-zinc-900 dark:text-white block pt-1 select-none">
                  Gourav
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {showStatsAndAbout && <StatsAndAboutTrack />}
    </div>
  );
}
