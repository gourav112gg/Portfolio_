"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { type ProjectItem } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br ${project.gradient} border border-black/15 p-4 flex flex-col justify-between text-white shadow-2xl`}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full blur-2xl opacity-45"
        style={{ backgroundColor: project.accentColor }}
      />
      <div className="relative z-10 flex items-center justify-between font-mono-code text-[10px] uppercase tracking-widest text-zinc-300">
        <span>{project.index} // {project.category}</span>
        <span>{project.year}</span>
      </div>
      <div className="relative z-10 space-y-1.5">
        <p className="text-lg sm:text-xl font-bold tracking-tight leading-tight">
          {project.title}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-white/10 px-2 py-0.5 font-mono-code text-[10px] text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSpotlight() {
  const { t } = useApp();
  const { content } = useContent();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const featured = content.projects.slice(0, 5);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setProgress(latest);
    if (featured.length === 0) return;
    const idx = Math.min(
      featured.length - 1,
      Math.max(0, Math.floor(latest * featured.length))
    );
    setActiveIdx(idx);
  });

  const project = featured[activeIdx] ?? featured[0];
  if (!project) return null;

  return (
    <section
      ref={containerRef}
      id="projects-spotlight"
      className="relative z-10 w-full h-[500vh] bg-black text-white"
    >
      {/* Sticky Full-Viewport Spotlight */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Full-bleed Blurred Project Backdrop + .mist-overlay */}
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
          >
            <div
              className="absolute inset-0 opacity-45 blur-3xl"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${project.accentColor}, transparent 65%)`,
              }}
            />
            <div className="absolute inset-0 backdrop-blur-2xl bg-black/55" />
          </motion.div>
        </AnimatePresence>

        {/* Top Bar */}
        <div className="relative z-20 flex items-center justify-between px-6 md:px-14 pt-24">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-400">
            {t("FEATURED PROJECTS", "PROYEK UNGGULAN")}
          </span>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Arfazrll"
              target="_blank"
              rel="noreferrer"
              className="font-mono-code text-xs uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
            >
              GitHub Profile ↗
            </a>
            <Link
              href="/projects"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-mono-code text-xs uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
            >
              {t("View All", "Lihat Semua")}
            </Link>
          </div>
        </div>

        {/* Centered Full-Width White Horizontal Minimap Strip */}
        <div className="relative z-20 w-full bg-white text-black py-6 md:py-8 px-6 md:px-14 shadow-[0_25px_80px_rgba(0,0,0,0.65)]">
          <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left of Center: Category/Year & Index + Title */}
            <div className="md:col-span-4 space-y-2">
              <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                {project.category} · {project.year}
              </p>
              <div className="flex items-baseline gap-3">
                <span className="font-mono-code text-sm font-bold text-zinc-400">
                  {project.index}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-zinc-950">
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Center: Sharp Project Preview Card */}
            <div className="md:col-span-4 h-[180px] sm:h-[210px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full"
                >
                  <ProjectPreviewVisual project={project} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right of Center: Description + VIEW MORE */}
            <div className="md:col-span-4 flex flex-col items-start md:items-end justify-between gap-4 md:text-right">
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-sm">
                {project.shortDescription}
              </p>
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-black text-white px-5 py-2.5 font-mono-code text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
              >
                <span>{t("VIEW MORE", "LIHAT DETAIL")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom-Left PAGE Counter & Progress Bar */}
        <div className="relative z-20 px-6 md:px-14 pb-24 sm:pb-16 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono-code text-xs tracking-[0.22em] text-zinc-300">
              PAGE {activeIdx + 1} / {featured.length}
            </span>
            <div className="w-36 sm:w-52 h-1 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-150"
                style={{ width: `${Math.max(12, progress * 100)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {featured.map((item, idx) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIdx ? "w-8 bg-white" : "w-2 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
