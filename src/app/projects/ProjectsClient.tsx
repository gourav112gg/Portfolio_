"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  FolderGit2,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

type RealmFilter =
  | "All Realms"
  | "Artificial Intelligence"
  | "Software Architecture"
  | "More";
type StatusFilter = "All" | "Ongoing" | "Completed";
type ViewMode = "list" | "grid";

const REALM_FILTERS: RealmFilter[] = [
  "All Realms",
  "Artificial Intelligence",
  "Software Architecture",
  "More",
];

const STATUS_FILTERS: StatusFilter[] = ["All", "Ongoing", "Completed"];

function MarqueeProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-black/25 dark:border-white/10 dark:bg-[#0c0c10]/85 dark:hover:border-white/25 sm:w-[360px]"
    >
      {/* Subtle gradient header strip */}
      <div
        className={`relative mb-4 flex h-28 items-end justify-between overflow-hidden rounded-xl border border-black/10 bg-gradient-to-br p-3.5 dark:border-white/10 ${project.gradient}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)",
            backgroundSize: "16px 16px",
          }}
        />
        <span className="font-mono-code relative z-10 rounded-full border border-white/20 bg-black/40 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
          {project.category}
        </span>
        <span className="font-mono-code relative z-10 text-xs text-white/75">
          {project.index}
        </span>
      </div>

      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
            {project.title}
          </h3>
          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:group-hover:text-white" />
        </div>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.shortDescription}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-black/5 pt-3 dark:border-white/10">
        {project.techStack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="font-mono-code rounded-md border border-black/10 bg-zinc-100/80 px-2 py-0.5 text-[10px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default function ProjectsClient() {
  const { t } = useApp();
  const { content } = useContent();

  const [searchQuery, setSearchQuery] = useState("");
  const [realmFilter, setRealmFilter] = useState<RealmFilter>("All Realms");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  const row1 = useMemo(() => {
    const slice = PROJECTS.slice(0, 5);
    return [...slice, ...slice];
  }, []);

  const row2 = useMemo(() => {
    const slice = PROJECTS.slice(5, 10);
    return [...slice, ...slice];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesRealm =
        realmFilter === "All Realms" || project.realm === realmFilter;

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Ongoing" && project.status === "ongoing") ||
        (statusFilter === "Completed" && project.status === "done");

      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q));

      return matchesRealm && matchesStatus && matchesSearch;
    });
  }, [searchQuery, realmFilter, statusFilter]);

  const stats = [
    {
      value: content.stats?.projectsCount || "15+",
      label: t("Projects Built", "Proyek Dibangun"),
    },
    {
      value: content.stats?.yearsExperience || "1+",
      label: t("Years Experience", "Tahun Pengalaman"),
    },
    {
      value: content.stats?.toolsCount || "40+",
      label: t("Tech Stack", "Teknologi"),
    },
    {
      value: content.stats?.activeDeployments || "4+",
      label: t("Active Deployments", "Deployment Aktif"),
    },
  ];

  const resetFilters = () => {
    setSearchQuery("");
    setRealmFilter("All Realms");
    setStatusFilter("All");
  };

  return (
    <div className="relative min-h-screen bg-white text-zinc-950 dark:bg-[#050507] dark:text-white">
      <Navbar />

      <main className="relative overflow-hidden pb-32 pt-28 sm:pt-36">
        {/* Background spotlight */}
        <div
          aria-hidden="true"
          className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        />

        {/* Hero Section */}
        <section className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-zinc-100/80 px-3.5 py-1.5 dark:border-white/10 dark:bg-white/5">
              <FolderGit2 className="h-3.5 w-3.5 text-sky-500" />
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-300">
                {t("/ Selected Works", "/ Karya Pilihan")}
              </span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-6xl lg:text-7xl">
              {t("Architecting Digital Reality", "Merancang Realitas Digital")}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {t(
                "A curated showcase of technical innovation and creative engineering. Exploring the frontiers of Artificial Intelligence, Blockchain, Data, and Immersive Web experiences.",
                "Etalase terkurasi dari inovasi teknis dan rekayasa kreatif. Menjelajahi batas Kecerdasan Buatan, Blockchain, Data, dan pengalaman Web Imersif."
              )}
            </p>

            <a
              href="#archive"
              className="group mt-10 inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              <span className="font-mono-code">{t("Scroll", "Gulir")}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-black/15 transition-transform duration-300 group-hover:translate-y-0.5 dark:border-white/15">
                <ArrowDown className="h-3.5 w-3.5" />
              </span>
            </a>
          </motion.div>
        </section>

        {/* Featured Marquee (2 horizontal rows) */}
        <section className="relative mt-16 space-y-5 overflow-hidden py-4">
          {/* Edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent dark:from-[#050507] sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent dark:from-[#050507] sm:w-28"
          />

          <div className="animate-marquee-left gap-5 hover:[animation-play-state:paused]">
            {row1.map((project, idx) => (
              <MarqueeProjectCard
                key={`row1-${project.id}-${idx}`}
                project={project}
              />
            ))}
          </div>

          <div className="animate-marquee-right gap-5 hover:[animation-play-state:paused]">
            {row2.map((project, idx) => (
              <MarqueeProjectCard
                key={`row2-${project.id}-${idx}`}
                project={project}
              />
            ))}
          </div>
        </section>

        {/* 4-column Stats Row */}
        <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-black/10 bg-zinc-50/70 p-6 backdrop-blur-sm dark:border-white/10 dark:bg-[#0c0c10]/80"
              >
                <p className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="font-mono-code mt-2 text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Archive */}
        <section
          id="archive"
          className="mx-auto mt-24 max-w-6xl scroll-mt-24 px-5 sm:px-8"
        >
          {/* Header + Live Count Badge */}
          <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 dark:border-white/10 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                {t("Projects Archive", "Arsip Proyek")}
              </h2>
              <span className="font-mono-code inline-flex items-center rounded-full border border-black/10 bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-white/15 dark:bg-white/10 dark:text-zinc-200">
                {filteredProjects.length}
              </span>
            </div>

            {/* View Mode Toggle */}
            <div className="inline-flex w-fit items-center rounded-full border border-black/10 bg-zinc-100/80 p-1 dark:border-white/10 dark:bg-white/5">
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  viewMode === "list"
                    ? "bg-white text-zinc-950 shadow-sm dark:bg-white/15 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span className="font-mono-code uppercase tracking-wider">
                  {t("List", "Daftar")}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  viewMode === "grid"
                    ? "bg-white text-zinc-950 shadow-sm dark:bg-white/15 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="font-mono-code uppercase tracking-wider">
                  {t("Grid", "Kisi")}
                </span>
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mt-6 space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("Search projects...", "Cari proyek...")}
                className="w-full rounded-xl border border-black/10 bg-zinc-50/70 py-3 pl-11 pr-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-white/10 dark:bg-[#0c0c10] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Filter Pills Row */}
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              {/* Realm Filters */}
              <div className="flex flex-wrap items-center gap-2">
                {REALM_FILTERS.map((realm) => {
                  const active = realmFilter === realm;
                  return (
                    <button
                      key={realm}
                      type="button"
                      onClick={() => setRealmFilter(realm)}
                      className={`font-mono-code rounded-full border px-3.5 py-1.5 text-xs transition-all ${
                        active
                          ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                          : "border-black/10 bg-transparent text-zinc-600 hover:border-black/25 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
                      }`}
                    >
                      {realm}
                    </button>
                  );
                })}
              </div>

              {/* Status Filters */}
              <div className="flex flex-wrap items-center gap-2">
                {STATUS_FILTERS.map((status) => {
                  const active = statusFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`font-mono-code rounded-full border px-3 py-1.5 text-xs transition-all ${
                        active
                          ? "border-sky-500/40 bg-sky-500/15 text-sky-700 dark:text-sky-300"
                          : "border-black/10 bg-transparent text-zinc-600 hover:border-black/25 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25"
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredProjects.length === 0 ? (
            <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 py-16 text-center dark:border-white/15">
              <p className="text-base font-medium text-zinc-800 dark:text-zinc-200">
                {t(
                  "No projects match your current filters.",
                  "Tidak ada proyek yang cocok dengan filter saat ini."
                )}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="font-mono-code mt-4 rounded-full border border-black/15 px-4 py-2 text-xs uppercase tracking-wider text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white/10"
              >
                {t("Reset Filters", "Reset Filter")}
              </button>
            </div>
          ) : viewMode === "list" ? (
            <div className="mt-8 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
              {filteredProjects.map((project, idx) => {
                const displayNumber = String(idx + 1).padStart(2, "0");
                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col justify-between gap-4 py-5 transition-colors hover:bg-zinc-50/80 dark:hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-3"
                  >
                    <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                      <span className="font-mono-code pt-1 text-xs text-zinc-400 dark:text-zinc-500 sm:pt-0">
                        {displayNumber}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-base font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400 sm:text-lg">
                            {project.title}
                          </h3>
                          <span
                            className={`font-mono-code inline-flex items-center rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                              project.status === "ongoing"
                                ? "border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300"
                                : "border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                            }`}
                          >
                            {project.status === "ongoing"
                              ? t("Ongoing", "Berjalan")
                              : t("Completed", "Selesai")}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                          {project.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 pl-8 sm:justify-end sm:pl-0">
                      <div className="hidden flex-wrap justify-end gap-1.5 md:flex">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-code rounded-md border border-black/10 bg-zinc-100/70 px-2 py-0.5 text-[10px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
                        {project.year}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:group-hover:text-white" />
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, idx) => {
                const displayNumber = String(idx + 1).padStart(2, "0");
                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-black/25 dark:border-white/10 dark:bg-[#0c0c10] dark:hover:border-white/25"
                  >
                    <div>
                      <div
                        className={`relative mb-4 flex h-36 flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-gradient-to-br p-4 dark:border-white/10 ${project.gradient}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-code rounded-full border border-white/20 bg-black/40 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white">
                            {project.category}
                          </span>
                          <span className="font-mono-code text-xs text-white/75">
                            {displayNumber}
                          </span>
                        </div>
                        <span
                          className={`font-mono-code w-fit rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${
                            project.status === "ongoing"
                              ? "border border-amber-400/40 bg-amber-500/20 text-amber-200"
                              : "border border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                          }`}
                        >
                          {project.status === "ongoing"
                            ? t("Ongoing", "Berjalan")
                            : t("Completed", "Selesai")}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:group-hover:text-white" />
                      </div>

                      <p className="mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-black/5 pt-3 dark:border-white/10">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-code rounded-md border border-black/10 bg-zinc-100/80 px-2 py-0.5 text-[10px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-zinc-50/80 p-8 dark:border-white/10 dark:bg-[#0c0c10] sm:p-12">
            <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                  <Sparkles className="h-3.5 w-3.5 text-sky-500" />
                  {t("/ Let's Connect", "/ Mari Terhubung")}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                  {t(
                    "Ready to build the extraordinary?",
                    "Siap membangun sesuatu yang luar biasa?"
                  )}
                </h2>
              </div>

              <Link
                href="/contact"
                className="inline-flex w-fit items-center gap-2.5 rounded-full bg-zinc-950 px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span>{t("Send Message", "Kirim Pesan")}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
