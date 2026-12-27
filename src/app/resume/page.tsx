"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  PanelLeft,
  Printer,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CERTIFICATES, EXPERIENCES, PROJECTS } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

const ZOOM_LEVELS = [75, 100, 125] as const;
type ZoomLevel = (typeof ZOOM_LEVELS)[number];

const TECHNICAL_SKILLS = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "C", "SQL", "HTML/CSS"],
  },
  {
    group: "Frontend & Full-Stack",
    items: [
      "React",
      "Next.js",
      "Vite",
      "Leaflet",
      "Expo / React Native",
      "Node.js",
      "Express",
      "REST APIs",
    ],
  },
  {
    group: "AI / ML & Data",
    items: [
      "Vision Transformers",
      "Grad-CAM",
      "Gemini API",
      "Agentic Workflows",
      "NumPy",
      "Pandas",
      "MongoDB",
      "PostgreSQL",
      "Firebase",
      "Supabase",
    ],
  },
];

export default function ResumePage() {
  const { t } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState<1 | 2>(1);
  const [zoom, setZoom] = useState<ZoomLevel>(100);

  const page1Ref = useRef<HTMLDivElement | null>(null);
  const page2Ref = useRef<HTMLDivElement | null>(null);

  const goToPage = (page: 1 | 2) => {
    setActivePage(page);
    const target = page === 1 ? page1Ref.current : page2Ref.current;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleZoomOut = () => {
    const idx = ZOOM_LEVELS.indexOf(zoom);
    if (idx > 0) setZoom(ZOOM_LEVELS[idx - 1]);
  };

  const handleZoomIn = () => {
    const idx = ZOOM_LEVELS.indexOf(zoom);
    if (idx < ZOOM_LEVELS.length - 1) setZoom(ZOOM_LEVELS[idx + 1]);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };
  const { content } = useContent();
  const { profile } = content;

  const workExperiences = EXPERIENCES.filter(
    (exp) => exp.category !== "Education"
  );
  const featuredProjects = PROJECTS.slice(0, 5);
  const featuredCerts = CERTIFICATES.slice(0, 8);

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-950 dark:bg-[#050507] dark:text-white">
      <div className="print:hidden">
        <Navbar />
      </div>

      <main className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 md:px-10 print:p-0">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 font-mono-code text-xs uppercase tracking-wider text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t("Back to Portfolio", "Kembali ke Portofolio")}</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:inline">
              Curriculum Vitae · 2026
            </span>
            <Link
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 font-mono-code text-xs uppercase tracking-wider text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
            >
              <span>{t("Open in New Tab", "Buka di Tab Baru")}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Embedded Interactive Resume/CV Viewer */}
        <div className="overflow-hidden rounded-2xl border border-zinc-300 bg-zinc-200/70 shadow-2xl dark:border-white/10 dark:bg-[#0b0b10] print:border-0 print:bg-white print:shadow-none">
          {/* Top Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-300 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#111117] print:hidden">
            {/* Left controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSidebarOpen((prev) => !prev)}
                title="Toggle Sidebar"
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono-code text-xs transition-colors ${
                  sidebarOpen
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-black"
                    : "border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white/10"
                }`}
              >
                <PanelLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Toggle Sidebar</span>
              </button>

              <div className="ml-2 flex items-center gap-1 rounded-lg border border-zinc-300 bg-zinc-50 px-2 py-1 dark:border-white/15 dark:bg-white/5">
                <button
                  type="button"
                  onClick={() => goToPage(1)}
                  disabled={activePage === 1}
                  aria-label="Previous page"
                  className="rounded p-1 text-zinc-700 transition-colors hover:bg-zinc-200 disabled:opacity-35 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="px-2 font-mono-code text-xs text-zinc-700 dark:text-zinc-300">
                  Page {activePage} of 2
                </span>
                <button
                  type="button"
                  onClick={() => goToPage(2)}
                  disabled={activePage === 2}
                  aria-label="Next page"
                  className="rounded p-1 text-zinc-700 transition-colors hover:bg-zinc-200 disabled:opacity-35 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right controls: Zoom & Print/Download */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-lg border border-zinc-300 bg-zinc-50 p-1 dark:border-white/15 dark:bg-white/5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom === ZOOM_LEVELS[0]}
                  aria-label="Zoom out"
                  className="rounded p-1 text-zinc-700 transition-colors hover:bg-zinc-200 disabled:opacity-35 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>

                <select
                  aria-label="Zoom level"
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value) as ZoomLevel)}
                  className="bg-transparent px-1.5 font-mono-code text-xs text-zinc-800 outline-none dark:text-zinc-200"
                >
                  {ZOOM_LEVELS.map((z) => (
                    <option
                      key={z}
                      value={z}
                      className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white"
                    >
                      {z}%
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom === ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
                  aria-label="Zoom in"
                  className="rounded p-1 text-zinc-700 transition-colors hover:bg-zinc-200 disabled:opacity-35 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-3.5 py-1.5 font-mono-code text-xs text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-black"
              >
                <Printer className="h-3.5 w-3.5" />
                <Download className="h-3.5 w-3.5 sm:hidden" />
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>
            </div>
          </div>

          {/* Viewer Body */}
          <div className="flex min-h-[75vh]">
            {/* Collapsible Left Sidebar */}
            {sidebarOpen && (
              <aside className="hidden w-52 shrink-0 border-r border-zinc-300 bg-zinc-100/90 p-4 dark:border-white/10 dark:bg-[#0e0e14] md:block print:hidden">
                <p className="mb-4 font-mono-code text-[10px] uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                  Thumbnails
                </p>
                <div className="space-y-4">
                  {([1, 2] as const).map((pageNum) => {
                    const isSelected = activePage === pageNum;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => goToPage(pageNum)}
                        className={`group w-full rounded-xl border p-2 text-left transition-all ${
                          isSelected
                            ? "border-zinc-950 bg-white shadow-sm dark:border-white dark:bg-white/10"
                            : "border-zinc-300/80 bg-white/60 hover:border-zinc-500 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/25"
                        }`}
                      >
                        <div className="aspect-[1/1.414] w-full overflow-hidden rounded border border-zinc-200 bg-white p-2.5 dark:border-white/10">
                          <div className="h-2 w-2/3 rounded bg-zinc-900" />
                          <div className="mt-1 h-1 w-1/2 rounded bg-zinc-400" />
                          <div className="mt-3 space-y-1.5">
                            <div className="h-1 w-full rounded bg-zinc-200" />
                            <div className="h-1 w-5/6 rounded bg-zinc-200" />
                            <div className="h-1 w-4/5 rounded bg-zinc-200" />
                          </div>
                          <div className="mt-3 space-y-1.5">
                            <div className="h-1 w-full rounded bg-zinc-200" />
                            <div className="h-1 w-3/4 rounded bg-zinc-200" />
                          </div>
                        </div>
                        <p className="mt-2 text-center font-mono-code text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                          Page {pageNum}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </aside>
            )}

            {/* Central 2-Page Rendered CV Document */}
            <div className="flex-1 overflow-x-auto p-4 sm:p-8 md:p-10 print:overflow-visible print:p-0">
              <div
                className="mx-auto flex flex-col items-center gap-8 transition-transform duration-200 print:gap-0"
                style={{
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: "top center",
                }}
              >
                {/* PAGE 1 */}
                <article
                  ref={page1Ref}
                  onClick={() => setActivePage(1)}
                  className="w-full max-w-[820px] rounded-lg border border-zinc-300 bg-white p-8 text-zinc-900 shadow-lg sm:p-12 print:border-0 print:shadow-none"
                >
                  {/* CV Header */}
                  <header className="border-b-2 border-zinc-900 pb-5">
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                      {profile.name.toUpperCase()}
                    </h1>
                    <p className="mt-1 font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-zinc-600">
                      {profile.roleTitle}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono-code text-[11px] text-zinc-600">
                      <span>{profile.location}</span>
                      <span>·</span>
                      <span>{profile.email}</span>
                      <span>·</span>
                      <span>{profile.githubUrl.replace(/^https?:\/\/(www\.)?/, "")}</span>
                      <span>·</span>
                      <span>{profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "")}</span>
                    </div>
                  </header>

                  {/* Summary */}
                  <section className="mt-6">
                    <h2 className="font-mono-code text-xs font-bold uppercase tracking-[0.2em] text-zinc-900">
                      Profile
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                      B.Tech Computer Science (AI &amp; Data Science) student
                      who ships full-stack and AI products end to end: from PRD
                      and architecture to secured, deployed apps. Built
                      VendorOS (AI-powered operations platform) during an
                      internship at ReadyNest Corp., alongside computer-vision,
                      geospatial-analytics, and offline-first projects.
                    </p>
                  </section>

                  {/* Education */}
                  <section className="mt-6">
                    <h2 className="border-b border-zinc-200 pb-1 font-mono-code text-xs font-bold uppercase tracking-[0.2em] text-zinc-900">
                      Education
                    </h2>
                    <div className="mt-3 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-zinc-950">
                            Chandigarh Engineering College, CGC Jhanjeri —
                            B.Tech in Computer Science (AI &amp; Data Science)
                          </h3>
                          <p className="text-xs text-zinc-600">
                            Mohali, Punjab, India
                          </p>
                        </div>
                        <div className="shrink-0 sm:text-right font-mono-code text-xs text-zinc-700 whitespace-nowrap">
                          <p>Aug 2025 – Jun 2029</p>
                          <p className="font-semibold text-zinc-950">
                            CGPA: 9.0/10
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-zinc-950">
                            Senior Secondary (Class XII — PCM)
                          </h3>
                          <p className="text-xs text-zinc-600">
                            Physics, Chemistry &amp; Mathematics
                          </p>
                        </div>
                        <div className="shrink-0 sm:text-right font-mono-code text-xs text-zinc-700 whitespace-nowrap" />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-zinc-950">
                            DAV Schools Network — Matriculation (Class X)
                          </h3>
                          <p className="text-xs text-zinc-600">
                            Punjab, India
                          </p>
                        </div>
                        <div className="shrink-0 sm:text-right font-mono-code text-xs text-zinc-700 whitespace-nowrap">
                          <p>Apr 2022 – Mar 2023</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Experience */}
                  <section className="mt-6">
                    <h2 className="border-b border-zinc-200 pb-1 font-mono-code text-xs font-bold uppercase tracking-[0.2em] text-zinc-900">
                      Experience
                    </h2>
                    <div className="mt-4 space-y-4">
                      {workExperiences.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-sm font-bold text-zinc-950">
                              {exp.role}{" "}
                              <span className="font-normal text-zinc-600">
                                · {exp.organization}
                              </span>
                            </h3>
                            <span className="font-mono-code text-[11px] text-zinc-500">
                              {exp.period}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                            {exp.description}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded bg-zinc-100 px-2 py-0.5 font-mono-code text-[10px] text-zinc-700"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <footer className="mt-8 flex items-center justify-between border-t border-zinc-200 pt-3 font-mono-code text-[10px] text-zinc-400">
                    <span>GOURAV GARG — CV</span>
                    <span>Page 1 of 2</span>
                  </footer>
                </article>

                {/* PAGE 2 */}
                <article
                  ref={page2Ref}
                  onClick={() => setActivePage(2)}
                  className="w-full max-w-[820px] rounded-lg border border-zinc-300 bg-white p-8 text-zinc-900 shadow-lg sm:p-12 print:mt-8 print:break-before-page print:border-0 print:shadow-none"
                >
                  {/* Featured Projects */}
                  <section>
                    <h2 className="border-b border-zinc-200 pb-1 font-mono-code text-xs font-bold uppercase tracking-[0.2em] text-zinc-900">
                      Featured Projects
                    </h2>
                    <div className="mt-4 space-y-4">
                      {featuredProjects.map((project) => (
                        <div key={project.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-sm font-bold text-zinc-950">
                              {project.title}{" "}
                              <span className="font-normal text-zinc-500">
                                — {project.category}
                              </span>
                            </h3>
                            <span className="font-mono-code text-[11px] text-zinc-500">
                              {project.year}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                            {project.description}
                          </p>
                          <p className="mt-1 font-mono-code text-[10px] text-zinc-500">
                            Stack: {project.techStack.join(" · ")}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Certifications & Awards */}
                  <section className="mt-7">
                    <h2 className="border-b border-zinc-200 pb-1 font-mono-code text-xs font-bold uppercase tracking-[0.2em] text-zinc-900">
                      Certifications &amp; Honors
                    </h2>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {featuredCerts.map((cert) => (
                        <div
                          key={cert.id}
                          className="rounded border border-zinc-200 bg-zinc-50 p-2.5"
                        >
                          <p className="text-xs font-semibold text-zinc-900">
                            {cert.title}
                          </p>
                          <p className="mt-0.5 font-mono-code text-[10px] text-zinc-500">
                            {cert.issuer} · {cert.date}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Technical Skills */}
                  <section className="mt-7">
                    <h2 className="border-b border-zinc-200 pb-1 font-mono-code text-xs font-bold uppercase tracking-[0.2em] text-zinc-900">
                      Technical Skills
                    </h2>
                    <div className="mt-3 space-y-3">
                      {TECHNICAL_SKILLS.map((group) => (
                        <div key={group.group}>
                          <p className="font-mono-code text-[11px] font-semibold text-zinc-800">
                            {group.group}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {group.items.map((skill) => (
                              <span
                                key={skill}
                                className="rounded border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono-code text-[11px] text-zinc-700"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <footer className="mt-10 flex items-center justify-between border-t border-zinc-200 pt-3 font-mono-code text-[10px] text-zinc-400">
                    <span>GOURAV GARG — CV</span>
                    <span>Page 2 of 2</span>
                  </footer>
                </article>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
