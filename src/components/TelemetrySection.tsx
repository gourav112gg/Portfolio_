"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  Flame,
  GitCommitHorizontal,
  GitFork,
  Layers,
  Sparkles,
  Star,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import { TELEMETRY_DEFAULTS } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";

type GitHubData = typeof TELEMETRY_DEFAULTS.github & { source?: string };
type KaggleData = typeof TELEMETRY_DEFAULTS.kaggle & { source?: string };
type WakaTimeData = typeof TELEMETRY_DEFAULTS.wakatime & { source?: string };

type KaggleTab = "inventory" | "achievements" | "datasets" | "competitions";

const HEATMAP_WEEKS = 52;
const HEATMAP_DAYS = 7;

function getSeededLevel(week: number, day: number): number {
  const hash = Math.sin((week + 1) * 12.9898 + (day + 1) * 78.233) * 43758.5453;
  const frac = hash - Math.floor(hash);
  if (frac < 0.28) return 0;
  if (frac < 0.54) return 1;
  if (frac < 0.76) return 2;
  if (frac < 0.91) return 3;
  return 4;
}

const HEATMAP_COLORS_DARK = [
  "bg-zinc-900/90 border-white/5",
  "bg-emerald-950/90 border-emerald-900/40",
  "bg-emerald-800/80 border-emerald-700/40",
  "bg-emerald-600/90 border-emerald-500/40",
  "bg-emerald-400 border-emerald-300/60 shadow-[0_0_8px_rgba(52,211,153,0.45)]",
];

const HEATMAP_COLORS_LIGHT = [
  "bg-zinc-100 border-zinc-200",
  "bg-emerald-100 border-emerald-200",
  "bg-emerald-300 border-emerald-400",
  "bg-emerald-500 border-emerald-600",
  "bg-emerald-600 border-emerald-700",
];

function formatBadgeLabel(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function CountUpMetric({
  target,
  suffix = " hrs",
  showPlus = true,
  active,
}: {
  target: number;
  suffix?: string;
  showPlus?: boolean;
  active: boolean;
}) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!active) return;
    let rafId = 0;
    const duration = 1200;
    const start = performance.now();
    const initial = Math.max(0, Math.floor(target * 0.65));

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(initial + (target - initial) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span>
      {value.toLocaleString()}
      {suffix}
      {showPlus ? "+" : ""}
    </span>
  );
}

function OctocatIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const EMERGING_ROLES = [
  {
    title: "AI Developer",
    subtitle: "Building practical intelligent systems",
    accent: "bg-sky-500/20 text-sky-400 border-sky-400/30",
    Icon: Sparkles,
  },
  {
    title: "Full-Stack Developer",
    subtitle: "From first sketch to live deployment",
    accent: "bg-emerald-500/20 text-emerald-400 border-emerald-400/30",
    Icon: Code2,
  },
  {
    title: "Data Science Student",
    subtitle: "B.Tech CS (AI & DS) · 9.0/10 CGPA",
    accent: "bg-violet-500/20 text-violet-400 border-violet-400/30",
    Icon: Database,
  },
  {
    title: "Creative Designer",
    subtitle: "Brand strategy & visual interfaces",
    accent: "bg-amber-500/20 text-amber-400 border-amber-400/30",
    Icon: Layers,
  },
];

export interface TelemetrySectionProps {
  showTelemetry?: boolean;
  showArchitectingBox?: boolean;
}

export default function TelemetrySection({
  showTelemetry = true,
  showArchitectingBox = true,
}: TelemetrySectionProps = {}) {
  const { t, theme } = useApp();

  const [github, setGithub] = useState<GitHubData>(TELEMETRY_DEFAULTS.github);
  const [kaggle, setKaggle] = useState<KaggleData>(TELEMETRY_DEFAULTS.kaggle);
  const [wakatime, setWakatime] = useState<WakaTimeData>(TELEMETRY_DEFAULTS.wakatime);

  const [githubModalOpen, setGithubModalOpen] = useState(false);
  const [kaggleModalOpen, setKaggleModalOpen] = useState(false);
  const [kaggleTab, setKaggleTab] = useState<KaggleTab>("inventory");
  const [gameMode, setGameMode] = useState(false);
  const [gameTick, setGameTick] = useState(0);
  const [emergingIdx, setEmergingIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setEmergingIdx((prev) => (prev + 1) % EMERGING_ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const stackRef = useRef<HTMLDivElement>(null);
  const wakaRef = useRef<HTMLDivElement | null>(null);
  const wakaInView = useInView(wakaRef, { once: true, margin: "-80px" });

  const { scrollYProgress: stackProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  // Scale down earlier sticky cards as subsequent cards slide over them
  const card1Scale = useTransform(stackProgress, [0, 0.45], [1, 0.88]);
  const card2Scale = useTransform(stackProgress, [0.35, 0.85], [1, 0.92]);

  useEffect(() => {
    let active = true;
    async function loadTelemetry() {
      try {
        const [ghRes, kgRes, wkRes] = await Promise.allSettled([
          fetch("/api/telemetry/github"),
          fetch("/api/telemetry/kaggle"),
          fetch("/api/telemetry/wakatime"),
        ]);
        if (!active) return;
        if (ghRes.status === "fulfilled" && ghRes.value.ok) {
          const data = (await ghRes.value.json()) as GitHubData;
          setGithub((prev) => ({ ...prev, ...data }));
        }
        if (kgRes.status === "fulfilled" && kgRes.value.ok) {
          const data = (await kgRes.value.json()) as KaggleData;
          setKaggle((prev) => ({ ...prev, ...data }));
        }
        if (wkRes.status === "fulfilled" && wkRes.value.ok) {
          const data = (await wkRes.value.json()) as WakaTimeData;
          setWakatime((prev) => ({ ...prev, ...data }));
        }
      } catch {
        // Fallback to defaults
      }
    }
    loadTelemetry();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!githubModalOpen || !gameMode) return;
    const id = setInterval(() => {
      setGameTick((prev) => (prev + 1) % HEATMAP_WEEKS);
    }, 110);
    return () => clearInterval(id);
  }, [githubModalOpen, gameMode]);

  useEffect(() => {
    const isAnyOpen = githubModalOpen || kaggleModalOpen;
    if (!isAnyOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGithubModalOpen(false);
        setKaggleModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [githubModalOpen, kaggleModalOpen]);

  const heatmapPalette =
    theme === "dark" ? HEATMAP_COLORS_DARK : HEATMAP_COLORS_LIGHT;

  if (!showTelemetry && !showArchitectingBox) {
    return null;
  }

  return (
    <section id="telemetry" className="relative z-20 w-full bg-white dark:bg-[#050507]">
      {/* 3 STICKY OVERLAPPING H-SCREEN TELEMETRY CARDS */}
      {showTelemetry ? (
      <div ref={stackRef} className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Card 1: GitHub Ecosystem (z-index 1) */}
        <div className="h-screen flex items-center justify-center sticky top-[-2vh] z-[1]">
          <motion.div
            id="github-stats"
            style={{ scale: card1Scale }}
            role="button"
            tabIndex={0}
            onClick={() => setGithubModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setGithubModalOpen(true);
              }
            }}
            className="group relative w-full origin-top cursor-pointer overflow-hidden rounded-[2.5rem] md:rounded-[3rem] border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-[#0b0b0f] p-8 sm:p-12 md:p-14 shadow-[0_20px_70px_rgba(0,0,0,0.45)] transition-colors hover:border-emerald-500/40"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/25">
                  <OctocatIcon className="w-4 h-4" />
                </span>
                <span className="font-mono-code text-xs tracking-[0.22em] uppercase text-emerald-600 dark:text-emerald-400 font-medium">
                  GITHUB ECOSYSTEM
                </span>
              </div>
              <button
                type="button"
                aria-label="Open GitHub Ecosystem Details"
                onClick={(e) => {
                  e.stopPropagation();
                  setGithubModalOpen(true);
                }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/5 text-zinc-700 dark:text-white group-hover:scale-105 transition-transform"
              >
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>

            <h3 className="mt-8 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
              {t("Creative Engineering, now", "Rekayasa Kreatif, kini")}{" "}
              <span className="text-emerald-500 dark:text-emerald-400">
                Open Source.
              </span>
            </h3>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
              {t(
                "A verified dashboard of technical milestones, total contributions, and real-time project activity.",
                "Dasbor terverifikasi pencapaian teknis, total kontribusi, dan aktivitas proyek real-time."
              )}
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-zinc-200 dark:border-white/10 pt-8">
              <div>
                <p className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
                  {github.totalContributions.toLocaleString()}
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("Total Contributions", "Total Kontribusi")}
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
                  {github.followers}
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("Followers", "Pengikut")}
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
                  {github.repositories}
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("Repositories", "Repositori")}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Card 2: Kaggle Intelligence (z-index 2) */}
        <div className="h-screen flex items-center justify-center sticky top-[calc(24px-2vh)] z-[2]">
          <motion.div
            id="kaggle-stats"
            style={{ scale: card2Scale }}
            role="button"
            tabIndex={0}
            onClick={() => setKaggleModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setKaggleModalOpen(true);
              }
            }}
            className="group relative w-full origin-top cursor-pointer overflow-hidden rounded-[2.5rem] md:rounded-[3rem] border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0e1017] p-8 sm:p-12 md:p-14 shadow-[0_20px_70px_rgba(0,0,0,0.5)] transition-colors hover:border-sky-500/40"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" />
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-3">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-sky-500/15 border border-sky-500/25">
                  <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-400" />
                </span>
                <span className="font-mono-code text-xs tracking-[0.22em] uppercase text-sky-600 dark:text-sky-400 font-medium">
                  KAGGLE INTELLIGENCE
                </span>
              </div>
              <button
                type="button"
                aria-label="Open Kaggle Intelligence Details"
                onClick={(e) => {
                  e.stopPropagation();
                  setKaggleModalOpen(true);
                }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-500 dark:text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all"
              >
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>

            <h3 className="mt-8 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
              {t("Verified Kaggle profile", "Profil Kaggle Terverifikasi")}{" "}
              <span className="text-sky-500 dark:text-sky-400">
                In-Production.
              </span>
            </h3>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
              {t(
                "Authenticated data retrieved directly from the Kaggle Public API. Complete inventory of technical assets.",
                "Data terautentikasi langsung dari Kaggle Public API. Inventaris lengkap aset teknis."
              )}
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-zinc-200 dark:border-white/10 pt-8">
              <div>
                <p className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
                  {kaggle.contributions}
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("Contributions", "Kontribusi")}
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
                  {kaggle.datasetsCount}
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("Datasets", "Dataset")}
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
                  {kaggle.notebooksCount}
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  Notebooks
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Card 3: WakaTime Metrics (z-index 3) */}
        <div className="h-screen flex items-center justify-center sticky top-[calc(48px-2vh)] z-[3]">
          <div
            id="wakatime-stats"
            ref={wakaRef}
            className="relative w-full origin-top overflow-hidden rounded-[2.5rem] md:rounded-[3rem] border border-zinc-200 dark:border-white/15 bg-zinc-100 dark:bg-[#121218] p-8 sm:p-12 md:p-14 shadow-[0_20px_70px_rgba(0,0,0,0.55)]"
          >
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />

            <span className="font-mono-code text-xs tracking-[0.22em] uppercase text-amber-600 dark:text-amber-400 font-medium">
              WAKATIME METRICS
            </span>
            <h3 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {t(
                "Code Runtime Activity Analyzed.",
                "Aktivitas Runtime Kode Teranalisis."
              )}
            </h3>

            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-zinc-200 dark:border-white/10 py-8">
              <div>
                <p className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
                  <CountUpMetric target={wakatime.totalWeekHrs} active={wakaInView} />
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("Total This Week", "Total Minggu Ini")}
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
                  <CountUpMetric target={wakatime.dailyAvgHrs} active={wakaInView} />
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("Daily Average", "Rata-rata Harian")}
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
                  <CountUpMetric target={wakatime.bestDayHrs} active={wakaInView} />
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("Best Day", "Hari Terbaik")}
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
                  <CountUpMetric target={wakatime.allTimeHrs} active={wakaInView} />
                </p>
                <p className="mt-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  {t("All-Time", "Sepanjang Masa")}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-code text-xs tracking-[0.2em] uppercase text-zinc-500">
                VERIFIED WAKATIME PULSE INTEGRATION
              </span>
              <div className="inline-flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
                </span>
                <span className="font-mono-code text-xs text-amber-600 dark:text-amber-400">
                  {t("Live Authenticated Stream", "Aliran Terautentikasi Langsung")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      ) : (
        <div ref={stackRef} className="h-0 overflow-hidden" aria-hidden="true" />
      )}

      {/* BLOCK 4: ARCHITECTING DIGITAL REALITY + 3-LAYER DEPTH-SANDWICHED FROSTED BOX */}
      {showArchitectingBox && (
        <div className="relative min-h-[110vh] flex flex-col items-center justify-center overflow-hidden px-6 py-20 md:py-36 gap-8 md:gap-12">
          {/* Heading ABOVE the Box (mix-blend-difference) */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mix-blend-difference text-center select-none pointer-events-none"
          >
            <h4 className="text-4xl md:text-6xl lg:text-[7rem] font-black tracking-[-0.05em] leading-[0.9] uppercase text-white">
              ARCHITECTING
              <span className="block italic font-editorial font-light lowercase tracking-normal mt-1">
                digital reality
              </span>
            </h4>
          </motion.div>

          {/* 3-Layer Depth-Sandwiched Open Box */}
          <div className="relative w-full max-w-[655px] aspect-[655/352] flex items-center justify-center">
            {/* Layer 0: Back Flaps & Interior Back Face */}
            <svg
              viewBox="0 0 655 352"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full z-0 pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="boxBackGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
                </linearGradient>
                <linearGradient id="boxInterior" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(161,161,170,0.28)" />
                  <stop offset="100%" stopColor="rgba(24,24,27,0.45)" />
                </linearGradient>
              </defs>
              {/* Back open flap */}
              <path
                d="M155 110L327.5 34L500 110L327.5 182L155 110Z"
                fill="url(#boxBackGrad)"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1.2"
              />
              {/* Left open wing flap */}
              <path
                d="M155 110L68 154L240 226L327.5 182L155 110Z"
                fill="rgba(255,255,255,0.10)"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.2"
              />
              {/* Right open wing flap */}
              <path
                d="M500 110L587 154L415 226L327.5 182L500 110Z"
                fill="rgba(255,255,255,0.10)"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.2"
              />
              {/* Interior cavity */}
              <path
                d="M155 110V264L327.5 332V182L155 110Z"
                fill="url(#boxInterior)"
              />
              <path
                d="M500 110V264L327.5 332V182L500 110Z"
                fill="rgba(24,24,27,0.6)"
              />
            </svg>

            {/* Layer 1: Emerging Cycling Role Pill (rises out of box opening) */}
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <AnimatePresence mode="wait">
                {(() => {
                  const role = EMERGING_ROLES[emergingIdx];
                  const Icon = role.Icon;
                  return (
                    <motion.div
                      key={role.title}
                      initial={{ y: 88, scale: 0.92, opacity: 0 }}
                      animate={{ y: -22, scale: 1.12, opacity: 1 }}
                      exit={{ y: -88, scale: 0.94, opacity: 0 }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      className="w-[260px] rounded-full p-2.5 bg-white/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex items-center gap-3 backdrop-blur-xl"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${role.accent}`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-zinc-950 dark:text-white leading-tight truncate">
                          {role.title}
                        </p>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                          {role.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>

            {/* Layer 2: Frosted Translucent Front Box Body (overlaps pill bottom) */}
            <svg
              viewBox="0 0 655 352"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full z-20 pointer-events-none"
              aria-label="3D Open Frosted Box"
            >
              <defs>
                <linearGradient id="frontGlassLeft" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.38)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
                </linearGradient>
                <linearGradient id="frontGlassRight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
                </linearGradient>
              </defs>
              {/* Front Left Wall (frosted translucent) */}
              <path
                d="M155 182L327.5 250V336L155 268V182Z"
                fill="url(#frontGlassLeft)"
                fillOpacity="0.65"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="1.2"
                style={{ backdropFilter: "blur(24px)" }}
              />
              {/* Front Right Wall (frosted translucent) */}
              <path
                d="M500 182L327.5 250V336L500 268V182Z"
                fill="url(#frontGlassRight)"
                fillOpacity="0.65"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.2"
                style={{ backdropFilter: "blur(24px)" }}
              />
              {/* Folded Front Lip Highlights */}
              <path
                d="M155 182L327.5 250L500 182"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>
      )}

      {/* Full-Screen GitHub Ecosystem Modal */}
      <AnimatePresence>
        {githubModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-white/95 dark:bg-[#050507]/95 backdrop-blur-xl"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
              <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/25">
                      <OctocatIcon className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400">
                      GITHUB ECOSYSTEM • @{github.username}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    Open Source Telemetry &amp; Architecture
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setGithubModalOpen(false)}
                  aria-label="Close GitHub Modal"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-8 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                      Activity Heatmap ({github.yearlyContributions.toLocaleString()} Yearly Contributions)
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      52-week contribution cadence across public &amp; private repositories
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setGameMode((prev) => !prev)}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono-code border transition-colors ${
                        gameMode
                          ? "border-emerald-500 bg-emerald-500/20 text-emerald-600 dark:text-emerald-300"
                          : "border-zinc-300 dark:border-white/15 bg-white dark:bg-white/5 text-zinc-600 dark:text-zinc-300"
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Game Mode: {gameMode ? "ON" : "OFF"}
                    </button>
                    <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono-code text-zinc-500 dark:text-zinc-400">
                      <span>Less</span>
                      {heatmapPalette.map((cls, i) => (
                        <span key={i} className={`h-3 w-3 rounded-[3px] border ${cls}`} />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto pb-2">
                  <div className="inline-grid grid-flow-col grid-rows-7 gap-1 min-w-[680px]">
                    {Array.from({ length: HEATMAP_WEEKS }).map((_, weekIdx) =>
                      Array.from({ length: HEATMAP_DAYS }).map((__, dayIdx) => {
                        const baseLevel = getSeededLevel(weekIdx, dayIdx);
                        const waveDist = Math.abs(
                          (weekIdx - gameTick + HEATMAP_WEEKS) % HEATMAP_WEEKS
                        );
                        const level = gameMode
                          ? waveDist < 3
                            ? 4
                            : waveDist < 6
                            ? Math.max(2, baseLevel)
                            : baseLevel
                          : baseLevel;
                        return (
                          <div
                            key={`${weekIdx}-${dayIdx}`}
                            className={`h-3 w-3 rounded-[3px] border transition-colors duration-200 ${heatmapPalette[level]}`}
                          />
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="w-4 h-4 text-emerald-500" />
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                      GitHub Achievements
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {github.badges.map((badge) => (
                      <div
                        key={badge}
                        className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-3 text-center"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 mb-2">
                          <Trophy className="w-4 h-4" />
                        </div>
                        <span className="font-mono-code text-[11px] font-medium text-zinc-800 dark:text-zinc-200 leading-tight">
                          {formatBadgeLabel(badge)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Code2 className="w-4 h-4 text-emerald-500" />
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                      Language Breakdown
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {github.languages.map((langItem) => (
                      <div key={langItem.name}>
                        <div className="flex items-center justify-between text-xs font-mono-code mb-1.5">
                          <span className="text-zinc-800 dark:text-zinc-200">
                            {langItem.name}
                          </span>
                          <span className="text-zinc-500 dark:text-zinc-400">
                            {langItem.percent}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${langItem.percent * 3.5}%`,
                              maxWidth: "100%",
                              backgroundColor: langItem.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white mb-4">
                  Pinned Repositories
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {github.pinnedRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5 hover:border-emerald-500/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-zinc-900 dark:text-white group-hover:text-emerald-500">
                            {repo.name}
                          </span>
                          <ExternalLink className="w-4 h-4 text-zinc-400 shrink-0" />
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                          {repo.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-xs font-mono-code text-zinc-500 pt-3 border-t border-zinc-200 dark:border-white/10">
                        <span>{repo.language}</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-amber-400" />
                            {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="w-3.5 h-3.5" />
                            {repo.forks}
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <GitCommitHorizontal className="w-4 h-4 text-emerald-500" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                    Realtime Commit History
                  </h3>
                </div>
                <div className="divide-y divide-zinc-200 dark:divide-white/10">
                  {github.commits.map((commit, idx) => (
                    <div
                      key={`${commit.repo}-${idx}`}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                        <span className="font-mono-code text-xs text-emerald-600 dark:text-emerald-400">
                          {commit.repo}
                        </span>
                        <span className="text-zinc-700 dark:text-zinc-300">
                          {commit.message}
                        </span>
                      </div>
                      <span className="font-mono-code text-xs text-zinc-500 shrink-0">
                        {commit.ago}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Kaggle Intelligence Modal */}
      <AnimatePresence>
        {kaggleModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-white/95 dark:bg-[#050507]/95 backdrop-blur-xl"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
              <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                    <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-sky-600 dark:text-sky-400">
                      KAGGLE INTELLIGENCE • VERIFIED PROFILE
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    Datasets, Models &amp; Competition Telemetry
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setKaggleModalOpen(false)}
                  aria-label="Close Kaggle Modal"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {(
                  [
                    { id: "inventory", label: "Technical Inventory" },
                    { id: "achievements", label: "Achievements (24)" },
                    { id: "datasets", label: `Your Datasets (${kaggle.datasets.length})` },
                    { id: "competitions", label: `Your Competitions (${kaggle.competitions.length})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setKaggleTab(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-mono-code uppercase tracking-wider border transition-colors ${
                      kaggleTab === tab.id
                        ? "border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-300"
                        : "border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                {kaggleTab === "inventory" && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Database className="w-4 h-4 text-sky-500" />
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                          Datasets ({kaggle.datasets.length})
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {kaggle.datasets.slice(0, 5).map((ds) => (
                          <li key={ds.title} className="border-b border-zinc-200 dark:border-white/5 pb-2.5 last:border-0">
                            <p className="text-sm font-medium text-zinc-900 dark:text-white">{ds.title}</p>
                            <p className="text-xs font-mono-code text-zinc-500 mt-0.5">{ds.date} · {ds.size}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <FileCode2 className="w-4 h-4 text-sky-500" />
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                          Notebooks ({kaggle.notebooks.length})
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {kaggle.notebooks.map((nb) => (
                          <li key={nb.title} className="border-b border-zinc-200 dark:border-white/5 pb-2.5 last:border-0">
                            <p className="text-sm font-medium text-zinc-900 dark:text-white">{nb.title}</p>
                            <p className="text-xs font-mono-code text-zinc-500 mt-0.5">{nb.meta}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Layers className="w-4 h-4 text-sky-500" />
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                          Models ({kaggle.models.length})
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {kaggle.models.map((m) => (
                          <li key={m.title} className="border-b border-zinc-200 dark:border-white/5 pb-2.5 last:border-0">
                            <p className="text-sm font-medium text-zinc-900 dark:text-white">{m.title}</p>
                            <p className="text-xs font-mono-code text-zinc-500 mt-0.5">{m.meta}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {kaggleTab === "achievements" && (
                  <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                      {Array.from({ length: 24 }).map((_, idx) => {
                        const unlocked = idx < 8;
                        return (
                          <div
                            key={idx}
                            className={`flex flex-col items-center justify-center rounded-xl border p-4 text-center ${
                              unlocked
                                ? "border-sky-500/35 bg-sky-500/10 text-sky-600 dark:text-sky-300"
                                : "border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.02] text-zinc-400 opacity-60"
                            }`}
                          >
                            {unlocked ? <Flame className="w-5 h-5 mb-2" /> : <Terminal className="w-5 h-5 mb-2" />}
                            <span className="font-mono-code text-[11px]">
                              {unlocked ? `Badge #${idx + 1}` : `Slot #${idx + 1}`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {kaggleTab === "datasets" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {kaggle.datasets.map((ds) => (
                      <div key={ds.title} className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5">
                        <div>
                          <p className="font-semibold text-zinc-900 dark:text-white">{ds.title}</p>
                          <p className="mt-1 font-mono-code text-xs text-zinc-500">{ds.date} · {ds.size}</p>
                        </div>
                        <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono-code text-xs text-sky-600 dark:text-sky-400 shrink-0">
                          {ds.votes} Votes
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {kaggleTab === "competitions" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {kaggle.competitions.map((comp) => (
                      <div key={comp.title} className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5">
                        <div className="flex items-center gap-3">
                          <Trophy className="w-5 h-5 text-sky-500 shrink-0" />
                          <span className="font-semibold text-zinc-900 dark:text-white">{comp.title}</span>
                        </div>
                        <span className="font-mono-code text-xs text-zinc-500 shrink-0">{comp.teams}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
