"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  Clock,
  FolderGit2,
  Image as ImageIcon,
  Search,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionDisabledNotice from "@/components/SectionDisabledNotice";
import {
  BLOG_POSTS,
  BlogPost,
  GALLERY_ITEMS,
  PROJECTS,
  TELEMETRY_DEFAULTS,
} from "@/data/portfolio";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

type BlogCategory =
  | "All Publications"
  | "Applied AI"
  | "Software Dev"
  | "About Me"
  | "More";

const CATEGORIES: BlogCategory[] = [
  "All Publications",
  "Applied AI",
  "Software Dev",
  "About Me",
  "More",
];

const WEEK_STATS = [
  { day: "MON", height: 42, count: 2 },
  { day: "TUE", height: 68, count: 4 },
  { day: "WED", height: 55, count: 3 },
  { day: "THU", height: 90, count: 6 },
  { day: "FRI", height: 76, count: 5 },
  { day: "SAT", height: 48, count: 2 },
  { day: "SUN", height: 62, count: 3 },
];

const THEME_ACCENTS: Record<
  BlogPost["cardTheme"],
  { badge: string; border: string; glow: string }
> = {
  crimson: {
    badge: "bg-rose-500/15 text-rose-500 border-rose-500/30",
    border: "hover:border-rose-500/40",
    glow: "from-rose-950/50 via-zinc-900 to-zinc-950",
  },
  yellow: {
    badge: "bg-amber-500/15 text-amber-500 border-amber-500/30",
    border: "hover:border-amber-500/40",
    glow: "from-amber-950/40 via-zinc-900 to-zinc-950",
  },
  teal: {
    badge: "bg-teal-500/15 text-teal-400 border-teal-500/30",
    border: "hover:border-teal-500/40",
    glow: "from-teal-950/45 via-zinc-900 to-zinc-950",
  },
};

const POSTS_PER_PAGE = 4;

export default function BlogPage() {
  const { t } = useApp();

  const [activeCategory, setActiveCategory] =
    useState<BlogCategory>("All Publications");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const featuredPost =
    BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        activeCategory === "All Publications" ||
        post.category === activeCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(
    2,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat: BlogCategory) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const { content } = useContent();
  if (!content.sectionVisibility.latestStories) {
    return (
      <SectionDisabledNotice
        title="Blog Section Paused"
        description="The blog and stories section is currently turned off in the Admin Panel."
      />
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-6">
          {/* PAGE HEADER */}
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="border-b border-black/10 pb-10 dark:border-white/10"
          >
            <span className="font-mono-code inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-zinc-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-400">
              <BookOpen className="h-3.5 w-3.5" />
              {t("Editorial & Engineering", "Editorial & Rekayasa")}
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-6xl">
              FEATURE &amp; DOCS
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {t(
                "Technical writings, applied AI research notes, and software architecture dispatches from the engineering frontier.",
                "Tulisan teknis, catatan riset AI terapan, dan dokumentasi arsitektur perangkat lunak."
              )}
            </p>
          </motion.header>

          {/* BENTO DASHBOARD GRID */}
          <section
            aria-label="Editorial Dashboard"
            className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12"
          >
            {/* 1. Featured Publication */}
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-zinc-950 p-7 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-500/40 dark:border-white/15 md:col-span-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-rose-950/60 via-zinc-950 to-black opacity-90"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/15 px-3 py-1 text-[10px] uppercase tracking-wider text-rose-300">
                  <Sparkles className="h-3 w-3" />
                  {t("Featured Publication", "Publikasi Unggulan")}
                </span>
                <ArrowUpRight className="h-5 w-5 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>

              <div className="relative z-10 mt-10">
                <div className="font-mono-code flex items-center gap-3 text-[11px] uppercase tracking-wider text-zinc-400">
                  <span>{featuredPost.category}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {featuredPost.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-zinc-300">
                  {featuredPost.subtitle}
                </p>
              </div>
            </Link>

            {/* 2. The Gallery */}
            <Link
              href="/gallery"
              className="group flex flex-col justify-between rounded-3xl border border-black/10 bg-white/80 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-black/25 dark:border-white/10 dark:bg-zinc-900/70 dark:hover:border-white/25 md:col-span-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
                  <ImageIcon className="h-4 w-4" />
                  {t("The Gallery", "Galeri Visual")}
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:group-hover:text-white" />
              </div>

              <div className="mt-5 grid grid-cols-4 gap-2">
                {GALLERY_ITEMS.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className={`aspect-square overflow-hidden rounded-xl border border-black/10 bg-gradient-to-br p-2 dark:border-white/10 ${item.gradient}`}
                  >
                    <p className="font-mono-code line-clamp-2 text-[9px] text-white/80">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                {t(
                  "Snapshots from labs, workshops, and engineering sprints.",
                  "Dokumentasi visual dari laboratorium, lokakarya, dan sprint rekayasa."
                )}
              </p>
            </Link>

            {/* 3. Publication Stats (MON - SUN bars) */}
            <div className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white/80 p-6 dark:border-white/10 dark:bg-zinc-900/70 md:col-span-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
                  <BarChart3 className="h-4 w-4 text-sky-500" />
                  {t("Publication Stats", "Statistik Publikasi")}
                </span>
                <span className="font-mono-code text-[10px] text-zinc-500 dark:text-zinc-400">
                  {BLOG_POSTS.length} DOCS
                </span>
              </div>

              <div className="mt-6 flex h-32 items-end justify-between gap-2 pt-2">
                {WEEK_STATS.map((bar) => (
                  <div
                    key={bar.day}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <div className="flex h-24 w-full items-end justify-center rounded-lg bg-black/[0.04] p-1 dark:bg-white/[0.04]">
                      <div
                        className="w-full rounded-md bg-zinc-900 transition-all duration-300 hover:bg-sky-500 dark:bg-white dark:hover:bg-sky-400"
                        style={{ height: `${bar.height}%` }}
                        title={`${bar.day}: ${bar.count} updates`}
                      />
                    </div>
                    <span className="font-mono-code text-[9px] tracking-wider text-zinc-500 dark:text-zinc-400">
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Activity Feed */}
            <div className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white/80 p-6 dark:border-white/10 dark:bg-zinc-900/70 md:col-span-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
                  <Activity className="h-4 w-4 text-emerald-500" />
                  {t("Activity Feed", "Aktivitas Terbaru")}
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>

              <div className="mt-4 space-y-3">
                {TELEMETRY_DEFAULTS.github.commits.slice(0, 3).map((c, i) => (
                  <div
                    key={`${c.repo}-${i}`}
                    className="rounded-xl border border-black/5 bg-black/[0.02] p-3 dark:border-white/5 dark:bg-white/[0.03]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code truncate text-[10px] font-semibold text-zinc-800 dark:text-zinc-200">
                        {c.repo}
                      </span>
                      <span className="font-mono-code shrink-0 text-[9px] text-zinc-400">
                        {c.ago}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-zinc-600 dark:text-zinc-400">
                      {c.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Featured Projects */}
            <div className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white/80 p-6 dark:border-white/10 dark:bg-zinc-900/70 md:col-span-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
                  <FolderGit2 className="h-4 w-4 text-purple-500" />
                  {t("Featured Projects", "Proyek Unggulan")}
                </span>
                <Link
                  href="/projects"
                  className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                >
                  {t("All", "Semua")} →
                </Link>
              </div>

              <div className="mt-4 space-y-2.5">
                {PROJECTS.slice(0, 3).map((proj) => (
                  <Link
                    key={proj.id}
                    href={`/projects/${proj.slug}`}
                    className="flex items-center justify-between rounded-xl border border-black/5 bg-black/[0.02] px-3.5 py-2.5 transition-colors hover:border-black/20 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-white/20"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-zinc-900 dark:text-white">
                        {proj.title}
                      </p>
                      <p className="font-mono-code truncate text-[10px] text-zinc-500 dark:text-zinc-400">
                        {proj.category}
                      </p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* CREATIVE COMMONS NOTICE */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/10 bg-black/[0.02] px-5 py-3 text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-400">
            <span className="font-mono-code">
              © 2026 Gourav Garg.{" "}
              {t(
                "Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0).",
                "Dilisensikan di bawah Creative Commons Attribution 4.0 International (CC BY 4.0)."
              )}
            </span>
            <span className="font-mono-code text-[10px] uppercase tracking-widest">
              OPEN KNOWLEDGE ARCHIVE
            </span>
          </div>

          {/* FILTER BAR: CATEGORY TABS + SEARCH ARCHIVE */}
          <section className="mt-14">
            <div className="flex flex-col gap-4 border-b border-black/10 pb-6 dark:border-white/10 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                        active
                          ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                          : "border-black/10 bg-white/70 text-zinc-700 hover:border-black/25 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-white/25"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="SEARCH ARCHIVE"
                  className="font-mono-code w-full rounded-full border border-black/10 bg-white py-2.5 pr-4 pl-10 text-xs tracking-wider text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-black/30 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:focus:border-white/30"
                />
              </div>
            </div>

            {/* ARTICLE CARDS */}
            {paginatedPosts.length === 0 ? (
              <div className="mt-12 rounded-2xl border border-dashed border-black/15 py-16 text-center dark:border-white/15">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {t(
                    "No publications match your search.",
                    "Tidak ada publikasi yang sesuai."
                  )}
                </p>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {paginatedPosts.map((post, idx) => {
                  const style = THEME_ACCENTS[post.cardTheme];
                  return (
                    <motion.article
                      key={post.slug}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className={`group flex h-full flex-col justify-between rounded-3xl border border-black/10 bg-white/80 p-7 transition-all duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-zinc-900/60 ${style.border}`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono-code rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-wider ${style.badge}`}
                            >
                              {post.category}
                            </span>
                            <span className="font-mono-code inline-flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                              <Clock className="h-3 w-3" />
                              {post.readTime}
                            </span>
                          </div>

                          <h3 className="mt-5 text-xl font-bold leading-snug text-zinc-950 transition-colors group-hover:text-zinc-700 dark:text-white dark:group-hover:text-zinc-200 sm:text-2xl">
                            {post.title}
                          </h3>

                          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {post.subtitle}
                          </p>
                        </div>

                        <div className="mt-7 flex items-center justify-between border-t border-black/10 pt-4 dark:border-white/10">
                          <span className="font-mono-code inline-flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                            <Calendar className="h-3.5 w-3.5" />
                            {post.date}
                          </span>
                          <span className="font-mono-code inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                            {t("Read Article", "Baca Artikel")}
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </div>
            )}

            {/* PAGINATION (01, 02) */}
            <div className="mt-12 flex items-center justify-center gap-3">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => {
                  const formatted = String(pageNum).padStart(2, "0");
                  const isActive = safePage === pageNum;
                  return (
                    <button
                      key={formatted}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`font-mono-code flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold transition-all ${
                        isActive
                          ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                          : "border-black/10 bg-white text-zinc-600 hover:border-black/30 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-white/30"
                      }`}
                    >
                      {formatted}
                    </button>
                  );
                }
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
