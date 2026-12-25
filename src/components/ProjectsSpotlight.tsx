"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cpu,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";

function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  switch (project.slug) {
    case "browser-automation-agent":
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-5 md:p-7">
          {/* Terminal top bar */}
          <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              <span className="font-mono-code ml-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                agent-cli — python 3.11
              </span>
            </div>
            <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-medium text-sky-600 dark:text-sky-300">
              <Terminal className="h-3 w-3" />
              PLAYWRIGHT READY
            </span>
          </div>

          {/* Terminal body */}
          <div className="font-mono-code my-4 space-y-2.5 text-xs md:text-[13px]">
            <div className="flex items-center gap-2 text-zinc-800 dark:text-zinc-100">
              <span className="text-sky-500">$</span>
              <span>
                python main.py --task &quot;Inspect target workflow&quot;
              </span>
            </div>
            <div className="space-y-1.5 pl-4 text-[11px] text-zinc-600 dark:text-zinc-400 md:text-xs">
              <p className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span>
                <span>
                  [Groq] Fast planner initialized (latency: 118ms)
                </span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span>
                <span>
                  [Gemini] Multimodal DOM grounding active (42 nodes)
                </span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-sky-500">→</span>
                <span>
                  Executing self-healing selector recovery on SPA tree...
                </span>
              </p>
            </div>
          </div>

          {/* Bottom status bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-black/5 bg-black/[0.03] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-code flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-300">
              <Bot className="h-3.5 w-3.5 text-sky-500" />
              <span>browser-use · autonomous loop</span>
            </div>
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              JSON Replay Exported
            </span>
          </div>
        </div>
      );

    case "swarm-ai-blog-writer":
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-5 md:p-7">
          <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
            <span className="font-mono-code flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
              <GitBranch className="h-3.5 w-3.5 text-emerald-500" />
              swarm-orchestrator / handoff-graph
            </span>
            <span className="font-mono-code rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-600 dark:text-emerald-300">
              4 AGENTS ACTIVE
            </span>
          </div>

          {/* Multi-agent pipeline nodes */}
          <div className="my-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { name: "Researcher", role: "Web & Citations", step: "01" },
              { name: "Outliner", role: "Structure", step: "02" },
              { name: "Writer", role: "MDX Draft", step: "03" },
              { name: "Fact-Check", role: "Verification", step: "04" },
            ].map((agent, idx) => (
              <div
                key={agent.name}
                className="relative rounded-xl border border-black/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[10px] text-emerald-600 dark:text-emerald-400">
                    {agent.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      idx === 2
                        ? "animate-pulse bg-emerald-500"
                        : "bg-emerald-500/50"
                    }`}
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-zinc-900 dark:text-white">
                  {agent.name}
                </p>
                <p className="font-mono-code mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                  {agent.role}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-black/5 bg-black/[0.03] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="font-mono-code text-[11px] text-zinc-600 dark:text-zinc-300">
              Shared State Schema · Zero Context Drift
            </span>
            <span className="font-mono-code text-[10px] text-emerald-600 dark:text-emerald-400">
              14 Citations Verified
            </span>
          </div>
        </div>
      );

    case "creative-portfolio-website":
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 md:p-7">
          {/* Shader-like iridescent gradient mesh */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-violet-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 left-10 h-44 w-44 rounded-full bg-fuchsia-500/20 blur-3xl"
          />

          <div className="relative z-10 flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
            <span className="font-mono-code flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
              <Sparkles className="h-3.5 w-3.5 text-violet-500" />
              webgl-shader · lenis 60fps
            </span>
            <span className="font-mono-code rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[10px] text-violet-600 dark:text-violet-300">
              EN / ID · DUAL THEME
            </span>
          </div>

          <div className="relative z-10 my-5 flex flex-col items-center justify-center text-center">
            <p className="font-mono-code text-[10px] uppercase tracking-[0.3em] text-violet-600 dark:text-violet-300">
              Digital Flagship
            </p>
            <h4 className="font-editorial mt-2 text-2xl italic tracking-tight text-zinc-900 dark:text-white md:text-3xl">
              Engineering Intelligence.
            </h4>
            <p className="font-mono-code mt-2 text-[11px] text-zinc-500 dark:text-zinc-400">
              5-Track Sticky Choreography · 3D Feature Cubes
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between rounded-xl border border-black/5 bg-black/[0.03] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="font-mono-code text-[11px] text-zinc-600 dark:text-zinc-300">
              GitHub · Kaggle · WakaTime Live
            </span>
            <span className="font-mono-code text-[10px] text-violet-600 dark:text-violet-300">
              Next.js 15 + GSAP
            </span>
          </div>
        </div>
      );

    case "snbtin-platform":
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-5 md:p-7">
          <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
            <span className="font-mono-code flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
              <GraduationCap className="h-3.5 w-3.5 text-amber-500" />
              snbtin-analytics · IRT Scoring
            </span>
            <span className="font-mono-code rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] text-amber-600 dark:text-amber-300">
              TRYOUT LIVE
            </span>
          </div>

          <div className="my-5 grid grid-cols-3 gap-3">
            {[
              { label: "Penalaran Umum", score: "742", pct: "88%" },
              { label: "Kuantitatif", score: "718", pct: "82%" },
              { label: "Literasi", score: "765", pct: "91%" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-black/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <p className="font-mono-code text-[10px] text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">
                  {item.score}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{ width: item.pct }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-black/5 bg-black/[0.03] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="font-mono-code text-[11px] text-zinc-600 dark:text-zinc-300">
              Adaptive Tryouts & Weakness Diagnostics
            </span>
            <span className="font-mono-code text-[10px] text-amber-600 dark:text-amber-400">
              PostgreSQL · Prisma
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-5 md:p-7">
          <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
            <span className="font-mono-code flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
              <Cpu className="h-3.5 w-3.5 text-teal-500" />
              terraflow-iot · mqtt://edge-cluster
            </span>
            <span className="font-mono-code rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 text-[10px] text-teal-600 dark:text-teal-300">
              TELEMETRY SYNC
            </span>
          </div>

          <div className="my-5 grid grid-cols-3 gap-3">
            {[
              { label: "Soil Moisture", value: "64.2%", status: "Optimal" },
              { label: "ESP32 Nodes", value: "24 / 24", status: "Online" },
              { label: "Valve State", value: "AUTO", status: "Zone A-D" },
            ].map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-black/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <p className="font-mono-code text-[10px] text-zinc-500 dark:text-zinc-400">
                  {metric.label}
                </p>
                <p className="mt-1 text-base font-bold text-zinc-900 dark:text-white md:text-lg">
                  {metric.value}
                </p>
                <p className="font-mono-code mt-1 text-[10px] text-teal-600 dark:text-teal-400">
                  {metric.status}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-black/5 bg-black/[0.03] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="font-mono-code text-[11px] text-zinc-600 dark:text-zinc-300">
              InfluxDB Time-Series · LoRaWAN Ring Buffer
            </span>
            <span className="font-mono-code text-[10px] text-teal-600 dark:text-teal-400">
              Sub-second Ingestion
            </span>
          </div>
        </div>
      );
  }
}

export default function ProjectsSpotlight() {
  const { t } = useApp();
  const featuredProjects = PROJECTS.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrollStepRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const step = Math.min(
      featuredProjects.length - 1,
      Math.max(0, Math.floor(latest * featuredProjects.length))
    );
    if (step !== lastScrollStepRef.current) {
      lastScrollStepRef.current = step;
      setActiveIndex(step);
    }
  });

  const currentProject = featuredProjects[activeIndex] ?? featuredProjects[0];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? featuredProjects.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === featuredProjects.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      ref={containerRef}
      id="projects-spotlight"
      className="relative w-full bg-zinc-50 text-zinc-950 dark:bg-[#050507] dark:text-white md:h-[340vh]"
    >
      <div className="sticky top-0 flex min-h-screen w-full flex-col justify-between overflow-hidden px-6 py-14 md:px-12 md:py-16 lg:px-20">
        {/* Blurred gradient backdrop matching active project's accentColor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(circle 650px at 50% 45%, ${currentProject.accentColor}24, transparent 70%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[130px] transition-colors duration-700 dark:opacity-45"
          style={{ backgroundColor: currentProject.accentColor }}
        />

        {/* Top Bar: Counter + External/Archive Links */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10">
          <div className="flex items-center gap-4">
            <span className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              <Layers className="h-3.5 w-3.5" />
              {t("Featured Spotlight", "Sorotan Proyek")}
            </span>
            <span className="h-3.5 w-px bg-black/15 dark:bg-white/15" />
            <span className="font-mono-code text-xs font-medium text-zinc-800 dark:text-zinc-200">
              Page {activeIndex + 1} / {featuredProjects.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Arfazrll"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-xs text-zinc-700 backdrop-blur-md transition-colors hover:border-black/30 hover:text-black dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              <span>GitHub Profile</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <Link
              href="/projects"
              className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition-transform hover:scale-[1.02] dark:border-white/15 dark:bg-white dark:text-zinc-950"
            >
              <span>{t("View All", "Lihat Semua")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Center Stage: Preview Visual Card */}
        <div className="relative z-10 mx-auto my-8 flex w-full max-w-4xl flex-1 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <div
                className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/80 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-zinc-950/80"
                style={{
                  boxShadow: `0 25px 70px -20px ${currentProject.accentColor}30`,
                }}
              >
                {/* Accent top border line */}
                <div
                  className="h-1 w-full transition-colors duration-500"
                  style={{ backgroundColor: currentProject.accentColor }}
                />

                <div className="min-h-[260px] md:min-h-[300px]">
                  <ProjectPreviewVisual project={currentProject} />
                </div>

                {/* Tech stack footer inside card */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 bg-black/[0.02] px-5 py-3 dark:border-white/10 dark:bg-white/[0.02] md:px-7">
                  <div className="flex flex-wrap items-center gap-2">
                    {currentProject.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-code rounded-md border border-black/10 bg-white/80 px-2.5 py-0.5 text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-400">
                    {currentProject.role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Bar: Project Metadata + Step Controls */}
        <div className="relative z-10 mx-auto w-full max-w-6xl border-t border-black/10 pt-5 dark:border-white/10">
          {/* Scroll-linked thin progress bar */}
          <div className="mb-5 hidden h-0.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10 md:block">
            <motion.div
              className="h-full origin-left rounded-full"
              style={{
                scaleX: smoothProgress,
                backgroundColor: currentProject.accentColor,
              }}
            />
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            {/* Project Index, Title, Category · Year, Short Description */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-2"
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-mono-code text-2xl font-bold tracking-tight md:text-3xl"
                    style={{ color: currentProject.accentColor }}
                  >
                    {currentProject.index}
                  </span>
                  <span className="font-mono-code text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    {currentProject.category} · {currentProject.year}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white md:text-3xl">
                  {currentProject.title}
                </h3>
                <p className="max-w-xl text-sm text-zinc-600 dark:text-zinc-400 md:text-base">
                  {currentProject.shortDescription}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Controls: Step dots + Prev/Next + View More */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Step selector pills 01..05 */}
              <div className="flex items-center gap-1.5">
                {featuredProjects.map((proj, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select project ${proj.index}: ${proj.title}`}
                      className={`font-mono-code rounded-full px-2.5 py-1 text-[11px] transition-all ${
                        isActive
                          ? "bg-zinc-900 font-semibold text-white dark:bg-white dark:text-zinc-950"
                          : "text-zinc-500 hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                      }`}
                    >
                      {proj.index}
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/80 text-zinc-800 transition-colors hover:border-black/40 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:border-white/40 dark:hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/80 text-zinc-800 transition-colors hover:border-black/40 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:border-white/40 dark:hover:bg-white/10"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* View More Link */}
              <Link
                href={`/projects/${currentProject.slug}`}
                className="font-mono-code inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2.5 text-xs font-medium text-zinc-900 transition-all hover:bg-zinc-900 hover:text-white dark:border-white/15 dark:text-white dark:hover:bg-white dark:hover:text-zinc-950"
              >
                <span>{t("View More", "Selengkapnya")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
