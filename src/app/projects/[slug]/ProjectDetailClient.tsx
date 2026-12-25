"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Layers,
  Terminal,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ProjectItem } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";

interface ProjectDetailClientProps {
  project: ProjectItem;
  moreProjects: ProjectItem[];
}

export default function ProjectDetailClient({
  project,
  moreProjects,
}: ProjectDetailClientProps) {
  const { t } = useApp();
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleCopy = async (command: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const scrollCarousel = (direction: "prev" | "next") => {
    if (!carouselRef.current) return;
    const amount = direction === "next" ? 360 : -360;
    carouselRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  const tocItems = [
    {
      id: "mission-brief",
      label: t("Mission Brief", "Ringkasan Misi"),
    },
    {
      id: "key-features",
      label: t("Key Features", "Fitur Utama"),
    },
    {
      id: "engineering-chronicles",
      label: t("Engineering Chronicles", "Kronik Rekayasa"),
    },
    {
      id: "installation",
      label: t("Installation Instructions", "Instruksi Instalasi"),
    },
  ];

  return (
    <div className="relative min-h-screen bg-white text-zinc-950 dark:bg-[#050507] dark:text-white">
      <Navbar />

      <main className="relative overflow-hidden pb-32 pt-28 sm:pt-36">
        <div
          aria-hidden="true"
          className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-[480px]"
        />

        {/* Header */}
        <section className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                <span className="font-mono-code">
                  {t("Back to Projects", "Kembali ke Proyek")}
                </span>
              </Link>

              <span
                className={`font-mono-code inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] uppercase tracking-wider ${
                  project.status === "ongoing"
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300"
                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.status === "ongoing"
                      ? "bg-amber-500 animate-pulse"
                      : "bg-emerald-500"
                  }`}
                />
                {project.status === "ongoing"
                  ? t("Ongoing Project", "Proyek Berjalan")
                  : t("Completed Project", "Proyek Selesai")}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {project.description}
            </p>

            {/* Hero Visual Banner */}
            <div
              className={`relative mt-10 flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br p-7 dark:border-white/10 sm:min-h-[340px] sm:p-10 ${project.gradient}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)",
                  backgroundSize: "22px 22px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: project.accentColor }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono-code rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs uppercase tracking-widest text-white backdrop-blur-md">
                  {project.category}
                </span>
                <span className="font-mono-code text-sm text-white/75">
                  #{project.index} — {project.year}
                </span>
              </div>

              <div className="relative z-10 mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/60">
                    {project.realm}
                  </p>
                  <p className="mt-1.5 max-w-xl text-lg font-medium text-white sm:text-2xl">
                    {project.shortDescription}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded-lg border border-white/15 bg-black/35 px-2.5 py-1 text-[11px] text-white/90 backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 4-column Metadata Strip */}
        <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-black/10 bg-zinc-50/70 p-6 dark:border-white/10 dark:bg-[#0c0c10]/90 md:grid-cols-4">
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {t("Role", "Peran")}
              </p>
              <p className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-white">
                {project.role}
              </p>
            </div>
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {t("Timeline", "Linimasa")}
              </p>
              <p className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-white">
                {project.timeline}
              </p>
            </div>
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {t("Team", "Tim")}
              </p>
              <p className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-white">
                {project.team}
              </p>
            </div>
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {t("Tech Stack", "Teknologi")}
              </p>
              <p className="mt-1.5 text-sm font-medium text-zinc-950 dark:text-white">
                {project.techStack.slice(0, 3).join(", ")}
                {project.techStack.length > 3
                  ? ` +${project.techStack.length - 3}`
                  : ""}
              </p>
            </div>
          </div>
        </section>

        {/* 2-column Body + Sticky Sidebar */}
        <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Main Content */}
            <div className="space-y-14 lg:col-span-8">
              {/* Mission Brief */}
              <div id="mission-brief" className="scroll-mt-28">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-sky-500" />
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {t("Mission Brief", "Ringkasan Misi")}
                  </h2>
                </div>
                <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.missionBrief}
                </p>
              </div>

              {/* Key Features */}
              <div id="key-features" className="scroll-mt-28">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {t("Key Features", "Fitur Utama")}
                  </h2>
                </div>
                <ul className="mt-5 space-y-3">
                  {project.keyFeatures.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-black/10 bg-zinc-50/70 p-4 dark:border-white/10 dark:bg-[#0c0c10]"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                      />
                      <span className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering Chronicles */}
              <div id="engineering-chronicles" className="scroll-mt-28">
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-amber-500" />
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {t("Engineering Chronicles", "Kronik Rekayasa")}
                  </h2>
                </div>
                <div className="mt-5 space-y-4">
                  {project.challenges.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-black/10 bg-zinc-50/70 p-6 dark:border-white/10 dark:bg-[#0c0c10]"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono-code rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-300">
                          {t("Challenge", "Tantangan")}
                        </span>
                        <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                      <div className="mt-3 border-t border-black/5 pt-3 dark:border-white/10">
                        <span className="font-mono-code text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          {t("Solution", "Solusi")}
                        </span>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Installation Instructions */}
              <div id="installation" className="scroll-mt-28">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-violet-500" />
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {t("Installation Instructions", "Instruksi Instalasi")}
                  </h2>
                </div>
                <div className="mt-5 space-y-4">
                  {project.installation.map((step, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-black/10 bg-zinc-950 text-zinc-100 dark:border-white/10"
                    >
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                        <span className="font-mono-code text-xs text-zinc-400">
                          {String(idx + 1).padStart(2, "0")}. {step.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(step.command, idx)}
                          className="font-mono-code inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          {copiedIdx === idx ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              <span>{t("Copied", "Disalin")}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>{t("Copy", "Salin")}</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="font-mono-code overflow-x-auto p-4 text-xs leading-relaxed text-sky-300">
                        <code>$ {step.command}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                {/* Project Access */}
                <div className="rounded-2xl border border-black/10 bg-zinc-50/80 p-6 dark:border-white/10 dark:bg-[#0c0c10]">
                  <h3 className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    {t("Project Access", "Akses Proyek")}
                  </h3>
                  <div className="mt-4 flex flex-col gap-3">
                    <a
                      href={project.liveUrl || project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-xl bg-zinc-950 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ExternalLink className="h-4 w-4" />
                        {t("Live Demo", "Demo Langsung")}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        {t("Source Code", "Kode Sumber")}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Technologies */}
                <div className="rounded-2xl border border-black/10 bg-zinc-50/80 p-6 dark:border-white/10 dark:bg-[#0c0c10]">
                  <h3 className="font-mono-code flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    <Code2 className="h-3.5 w-3.5" />
                    {t("Technologies", "Teknologi")}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-code rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Table of Contents */}
                <div className="rounded-2xl border border-black/10 bg-zinc-50/80 p-6 dark:border-white/10 dark:bg-[#0c0c10]">
                  <h3 className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    {t("Table of Contents", "Daftar Isi")}
                  </h3>
                  <nav className="mt-4 flex flex-col space-y-2.5">
                    {tocItems.map((item, idx) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="group flex items-center gap-2.5 text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                      >
                        <span className="font-mono-code text-[11px] text-zinc-400 group-hover:text-sky-500">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Bottom "More Projects" Carousel */}
        <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
          <div className="flex items-center justify-between border-t border-black/10 pt-10 dark:border-white/10">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                {t("/ Continue Exploring", "/ Lanjutkan Eksplorasi")}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                {t("More Projects", "Proyek Lainnya")}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel("prev")}
                aria-label="Previous projects"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("next")}
                aria-label="Next projects"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scrollbar-none"
          >
            {moreProjects.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.slug}`}
                className="group flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-black/10 bg-zinc-50/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-black/25 dark:border-white/10 dark:bg-[#0c0c10] dark:hover:border-white/25 sm:w-[340px]"
              >
                <div>
                  <div
                    className={`mb-4 flex h-28 items-end justify-between rounded-xl border border-black/10 bg-gradient-to-br p-3.5 dark:border-white/10 ${item.gradient}`}
                  >
                    <span className="font-mono-code rounded-full border border-white/20 bg-black/40 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white">
                      {item.category}
                    </span>
                    <span className="font-mono-code text-xs text-white/75">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-950 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-zinc-600 dark:text-zinc-400">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3 text-xs font-medium text-zinc-700 dark:border-white/10 dark:text-zinc-300">
                  <span className="font-mono-code">{item.year}</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-sky-500">
                    {t("Inspect", "Lihat")}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
