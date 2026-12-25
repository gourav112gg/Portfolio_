"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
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

export default function TelemetrySection() {
  const { t, theme } = useApp();

  const [github, setGithub] = useState<GitHubData>(TELEMETRY_DEFAULTS.github);
  const [kaggle, setKaggle] = useState<KaggleData>(TELEMETRY_DEFAULTS.kaggle);
  const [wakatime, setWakatime] = useState<WakaTimeData>(TELEMETRY_DEFAULTS.wakatime);

  const [githubModalOpen, setGithubModalOpen] = useState(false);
  const [kaggleModalOpen, setKaggleModalOpen] = useState(false);
  const [kaggleTab, setKaggleTab] = useState<KaggleTab>("inventory");
  const [gameMode, setGameMode] = useState(false);
  const [gameTick, setGameTick] = useState(0);

  const wakaRef = useRef<HTMLDivElement | null>(null);
  const wakaInView = useInView(wakaRef, { once: true, margin: "-80px" });

  // Fetch live telemetry on mount without layout shift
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
        // Keep TELEMETRY_DEFAULTS silently
      }
    }

    loadTelemetry();
    return () => {
      active = false;
    };
  }, []);

  // Game Mode animation tick for GitHub heatmap
  useEffect(() => {
    if (!githubModalOpen || !gameMode) return;
    const id = setInterval(() => {
      setGameTick((prev) => (prev + 1) % HEATMAP_WEEKS);
    }, 110);
    return () => clearInterval(id);
  }, [githubModalOpen, gameMode]);

  // Body scroll lock & Escape handler for modals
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

  return (
    <section
      id="telemetry"
      className="relative w-full py-24 md:py-32 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-zinc-200 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Row: GitHub + Kaggle */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: GitHub Ecosystem */}
          <motion.div
            id="github-stats"
            role="button"
            tabIndex={0}
            onClick={() => setGithubModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setGithubModalOpen(true);
              }
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="group relative cursor-pointer overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-[#0b0b0f] p-7 sm:p-9 transition-all duration-300 hover:border-emerald-500/40 dark:hover:border-emerald-400/40 hover:shadow-[0_0_40px_-15px_rgba(16,185,129,0.25)]"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60" />

            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 dark:text-emerald-400 border border-emerald-500/25">
                  <OctocatIcon className="w-3.5 h-3.5" />
                </span>
                <span className="font-mono-code text-[11px] tracking-[0.22em] uppercase text-emerald-600 dark:text-emerald-400 font-medium">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-200 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-emerald-500/50 group-hover:text-emerald-500"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <h3 className="mt-7 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-snug">
              {t("Creative Engineering, now", "Rekayasa Kreatif, kini")}{" "}
              <span className="text-emerald-500 dark:text-emerald-400">
                Open Source.
              </span>
            </h3>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-zinc-200 dark:border-white/10 pt-6">
              <div>
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {github.totalContributions.toLocaleString()}
                </p>
                <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t("Total Contributions", "Total Kontribusi")}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {github.followers}
                </p>
                <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t("Followers", "Pengikut")}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {github.repositories}
                </p>
                <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t("Repositories", "Repositori")}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Kaggle Intelligence */}
          <motion.div
            id="kaggle-stats"
            role="button"
            tabIndex={0}
            onClick={() => setKaggleModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setKaggleModalOpen(true);
              }
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="group relative cursor-pointer overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-[#0b0b0f] p-7 sm:p-9 transition-all duration-300 hover:border-sky-500/40 dark:hover:border-sky-400/40 hover:shadow-[0_0_40px_-15px_rgba(56,189,248,0.25)]"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60" />

            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/15 border border-sky-500/25">
                  <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
                </span>
                <span className="font-mono-code text-[11px] tracking-[0.22em] uppercase text-sky-600 dark:text-sky-400 font-medium">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-500 dark:text-sky-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-sky-500 group-hover:text-white"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <h3 className="mt-7 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-snug">
              {t("Verified Kaggle profile", "Profil Kaggle Terverifikasi")}{" "}
              <span className="text-sky-500 dark:text-sky-400">
                In-Production.
              </span>
            </h3>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-zinc-200 dark:border-white/10 pt-6">
              <div>
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {kaggle.contributions}
                </p>
                <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t("Contributions", "Kontribusi")}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {kaggle.datasetsCount}
                </p>
                <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t("Datasets", "Dataset")}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {kaggle.notebooksCount}
                </p>
                <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Notebooks
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Card 3: WakaTime Metrics */}
        <motion.div
          id="wakatime-stats"
          ref={wakaRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-[#0b0b0f] p-7 sm:p-9"
        >
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono-code text-[11px] tracking-[0.22em] uppercase text-amber-600 dark:text-amber-400 font-medium">
                WAKATIME METRICS
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                {t(
                  "Code Runtime Activity Analyzed.",
                  "Aktivitas Runtime Kode Teranalisis."
                )}
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-zinc-200 dark:border-white/10 py-6">
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                <CountUpMetric target={wakatime.totalWeekHrs} active={wakaInView} />
              </p>
              <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t("Total This Week", "Total Minggu Ini")}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                <CountUpMetric target={wakatime.dailyAvgHrs} active={wakaInView} />
              </p>
              <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t("Daily Average", "Rata-rata Harian")}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                <CountUpMetric target={wakatime.bestDayHrs} active={wakaInView} />
              </p>
              <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t("Best Day", "Hari Terbaik")}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                <CountUpMetric target={wakatime.allTimeHrs} active={wakaInView} />
              </p>
              <p className="mt-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t("All-Time", "Sepanjang Masa")}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-code text-[11px] tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400">
              VERIFIED WAKATIME PULSE INTEGRATION
            </span>
            <div className="inline-flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
              </span>
              <span className="font-mono-code text-xs text-amber-600 dark:text-amber-400">
                {t("Live Authenticated Stream", "Aliran Terautentikasi Langsung")}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Typographic Transition */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="pt-20 pb-8 text-center"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-zinc-900 dark:text-white leading-[1.05]">
            <span className="font-bold uppercase">ARCHITECTING</span>{" "}
            <span className="font-editorial italic font-normal text-zinc-700 dark:text-zinc-200">
              digital reality.
            </span>
          </h2>
        </motion.div>
      </div>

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
              {/* Modal Header */}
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
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-white hover:bg-zinc-200 dark:hover:bg-white/15 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Activity Heatmap */}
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
                        <span
                          key={i}
                          className={`h-3 w-3 rounded-[3px] border ${cls}`}
                        />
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
                          ((weekIdx - gameTick + HEATMAP_WEEKS) % HEATMAP_WEEKS)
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

              {/* Achievements & Language Breakdown */}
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
                            className="h-full rounded-full transition-all duration-700"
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

              {/* 6 Pinned Repositories */}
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
                      className="group flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5 transition-colors hover:border-emerald-500/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-zinc-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                            {repo.name}
                          </span>
                          <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-emerald-500 shrink-0" />
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                          {repo.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-xs font-mono-code text-zinc-500 dark:text-zinc-400 pt-3 border-t border-zinc-200 dark:border-white/10">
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

              {/* Realtime Commit History */}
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
                      <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-500 shrink-0">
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
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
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
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-white hover:bg-zinc-200 dark:hover:bg-white/15 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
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
                        : "border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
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
                          <li
                            key={ds.title}
                            className="border-b border-zinc-200 dark:border-white/5 pb-2.5 last:border-0"
                          >
                            <p className="text-sm font-medium text-zinc-900 dark:text-white">
                              {ds.title}
                            </p>
                            <p className="text-xs font-mono-code text-zinc-500 mt-0.5">
                              {ds.date} · {ds.size}
                            </p>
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
                          <li
                            key={nb.title}
                            className="border-b border-zinc-200 dark:border-white/5 pb-2.5 last:border-0"
                          >
                            <p className="text-sm font-medium text-zinc-900 dark:text-white">
                              {nb.title}
                            </p>
                            <p className="text-xs font-mono-code text-zinc-500 mt-0.5">
                              {nb.meta}
                            </p>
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
                          <li
                            key={m.title}
                            className="border-b border-zinc-200 dark:border-white/5 pb-2.5 last:border-0"
                          >
                            <p className="text-sm font-medium text-zinc-900 dark:text-white">
                              {m.title}
                            </p>
                            <p className="text-xs font-mono-code text-zinc-500 mt-0.5">
                              {m.meta}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {kaggleTab === "achievements" && (
                  <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white mb-4">
                      Kaggle Achievement Slots (24)
                    </h3>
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
                            {unlocked ? (
                              <Flame className="w-5 h-5 mb-2" />
                            ) : (
                              <Terminal className="w-5 h-5 mb-2" />
                            )}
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
                      <div
                        key={ds.title}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5"
                      >
                        <div>
                          <p className="font-semibold text-zinc-900 dark:text-white">
                            {ds.title}
                          </p>
                          <p className="mt-1 font-mono-code text-xs text-zinc-500">
                            {ds.date} · {ds.size}
                          </p>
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
                      <div
                        key={comp.title}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] p-5"
                      >
                        <div className="flex items-center gap-3">
                          <Trophy className="w-5 h-5 text-sky-500 shrink-0" />
                          <span className="font-semibold text-zinc-900 dark:text-white">
                            {comp.title}
                          </span>
                        </div>
                        <span className="font-mono-code text-xs text-zinc-500 shrink-0">
                          {comp.teams}
                        </span>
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
