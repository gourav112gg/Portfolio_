"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Grid3X3,
  Infinity as InfinityIcon,
  Plus,
  Rows3,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_POSTS, GALLERY_ITEMS } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";

type MediaFilter = "All" | "Photos" | "Videos";
type ViewMode = "Rows View" | "Grid View" | "Infinite Preview";
type GalleryItem = (typeof GALLERY_ITEMS)[number];

export default function GalleryPage() {
  const { t } = useApp();
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("Grid View");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [openProcessIndex, setOpenProcessIndex] = useState<number | null>(0);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (mediaFilter === "Photos") return item.type === "photo";
    if (mediaFilter === "Videos") return item.type === "video";
    return true;
  });

  const processPosts = BLOG_POSTS.slice(0, 5);

  const scrollToExhibition = () => {
    const el = document.getElementById("exhibition-space");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      } else if (e.key === "ArrowRight") {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx !== -1 && filteredItems.length > 0) {
          setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx !== -1 && filteredItems.length > 0) {
          setLightboxItem(
            filteredItems[
              (idx - 1 + filteredItems.length) % filteredItems.length
            ]
          );
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxItem, filteredItems]);

  const navigateLightbox = (direction: 1 | -1) => {
    if (!lightboxItem || filteredItems.length === 0) return;
    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx =
      (idx + direction + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-[#050507] dark:text-white">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden border-b border-zinc-200 px-6 pt-32 pb-14 dark:border-white/10 md:px-12">
          <div className="pointer-events-none absolute inset-0 hero-spotlight" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center py-12">
            <div className="mb-8 flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-zinc-900 dark:bg-white" />
              <span className="font-mono-code text-[11px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
                {t("Visual Archive", "Arsip Visual")}
              </span>
            </div>

            <div className="space-y-3 md:space-y-5">
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl font-bold tracking-tighter text-zinc-950 sm:text-7xl md:text-8xl lg:text-[7rem] lg:leading-[0.95] dark:text-white"
              >
                The Code
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-editorial text-2xl italic tracking-tight text-zinc-500 sm:text-4xl md:text-5xl dark:text-zinc-400"
              >
                Is merely a vessel for
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-5xl font-bold tracking-tighter text-zinc-950 sm:text-7xl md:text-8xl lg:text-[7rem] lg:leading-[0.95] dark:text-white"
              >
                Human Emotion.
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 flex flex-col items-start justify-between gap-8 border-t border-zinc-200 pt-8 dark:border-white/10 md:flex-row md:items-end"
            >
              <blockquote className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-lg">
                &ldquo;We build systems not just to process data, but to feel
                something. This archive is a collection of moments where logic
                met beauty.&rdquo;
              </blockquote>

              <button
                type="button"
                onClick={scrollToExhibition}
                className="group inline-flex items-center gap-3 rounded-full border border-zinc-300 bg-zinc-100 px-6 py-3 font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-900 transition-all hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
              >
                <span>{t("See More", "Lihat Lainnya")}</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* Exhibition Space */}
        <section
          id="exhibition-space"
          className="border-b border-zinc-200 px-6 py-24 dark:border-white/10 md:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                  {t("Exhibition Space", "Ruang Pameran")}
                </p>
                <h2 className="mt-3 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white md:text-5xl">
                  {t("Selected Works", "Karya Pilihan")}
                </h2>
              </div>

              {/* Filter & View Controls */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Media Filters */}
                <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-1 dark:border-white/10 dark:bg-white/[0.03]">
                  {(["All", "Photos", "Videos"] as MediaFilter[]).map(
                    (filter) => {
                      const active = mediaFilter === filter;
                      return (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setMediaFilter(filter)}
                          className={`rounded-full px-4 py-1.5 font-mono-code text-xs transition-all ${
                            active
                              ? "bg-zinc-950 text-white dark:bg-white dark:text-black"
                              : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                          }`}
                        >
                          {filter}
                        </button>
                      );
                    }
                  )}
                </div>

                {/* View Mode Switchers */}
                <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-1 dark:border-white/10 dark:bg-white/[0.03]">
                  {(
                    [
                      { label: "Rows View", icon: Rows3 },
                      { label: "Grid View", icon: Grid3X3 },
                      { label: "Infinite Preview", icon: InfinityIcon },
                    ] as const
                  ).map(({ label, icon: Icon }) => {
                    const active = viewMode === label;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setViewMode(label)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-code text-xs transition-all ${
                          active
                            ? "bg-zinc-950 text-white dark:bg-white dark:text-black"
                            : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Gallery Views */}
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 py-20 text-center font-mono-code text-sm text-zinc-500 dark:border-white/15 dark:text-zinc-400">
                No items match this media filter.
              </div>
            ) : viewMode === "Grid View" ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filteredItems.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    onClick={() => setLightboxItem(item)}
                    className={`group relative overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br text-left transition-all hover:-translate-y-1 hover:border-zinc-400 dark:border-white/10 dark:hover:border-white/30 ${item.gradient} ${item.aspect}`}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)",
                        backgroundSize: "18px 18px",
                      }}
                    />
                    <div className="relative flex h-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono-code text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
                          {item.type === "video" ? (
                            <Film className="h-3 w-3" />
                          ) : (
                            <Camera className="h-3 w-3" />
                          )}
                          {item.type}
                        </span>
                        <span className="font-mono-code text-[10px] text-zinc-300">
                          {item.year}
                        </span>
                      </div>

                      <div>
                        <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                          {item.tag}
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <h3 className="text-lg font-semibold tracking-tight text-white">
                            {item.title}
                          </h3>
                          <ArrowUpRight className="h-4 w-4 text-zinc-300 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : viewMode === "Rows View" ? (
              <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-white/10 dark:border-white/10">
                {filteredItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group flex w-full flex-col items-start justify-between gap-6 py-6 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-4"
                  >
                    <div className="flex items-center gap-6">
                      <span className="font-mono-code text-xs text-zinc-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div
                        className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br dark:border-white/10 ${item.gradient}`}
                      />
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-zinc-950 transition-transform group-hover:translate-x-1 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-mono-code text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          {item.tag}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-600 dark:border-white/15 dark:text-zinc-300">
                        {item.type === "video" ? (
                          <Film className="h-3 w-3" />
                        ) : (
                          <Camera className="h-3 w-3" />
                        )}
                        {item.type}
                      </span>
                      <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
                        {item.year}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:group-hover:text-white" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              /* Infinite Preview */
              <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 py-10 dark:border-white/10 dark:bg-[#09090d]">
                <div className="animate-marquee-left hover:[animation-play-state:paused]">
                  {[...filteredItems, ...filteredItems].map((item, idx) => (
                    <button
                      key={`${item.id}-${idx}`}
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className={`group relative mx-3 h-80 w-64 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br text-left transition-transform hover:scale-[1.02] ${item.gradient}`}
                    >
                      <div className="flex h-full flex-col justify-between p-5">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono-code text-[10px] uppercase tracking-wider text-zinc-200">
                            {item.type}
                          </span>
                          <span className="font-mono-code text-[10px] text-zinc-300">
                            {item.year}
                          </span>
                        </div>
                        <div>
                          <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                            {item.tag}
                          </p>
                          <h3 className="mt-1 text-lg font-semibold text-white">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Knowledge Base Section */}
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto max-w-5xl">
            <div className="mb-14">
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                {t("Knowledge Base", "Basis Pengetahuan")}
              </p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white md:text-5xl">
                {t("The Engineering Process.", "Proses Rekayasa.")}
              </h2>
            </div>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-white/10 dark:border-white/10">
              {processPosts.map((post, idx) => {
                const isOpen = openProcessIndex === idx;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <div key={post.slug} className="py-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenProcessIndex(isOpen ? null : idx)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
                    >
                      <div className="flex items-baseline gap-6">
                        <span className="font-mono-code text-xs tracking-widest text-zinc-400">
                          {num}
                        </span>
                        <span className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white md:text-2xl">
                          {post.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="hidden rounded-full border border-zinc-200 px-3 py-1 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:border-white/10 dark:text-zinc-400 sm:inline-block">
                          {post.category}
                        </span>
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 transition-transform duration-300 dark:border-white/15 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pl-10 pr-4 md:pl-12">
                            <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-base">
                              {post.subtitle}
                            </p>
                            <p className="mt-3 font-editorial text-sm italic text-zinc-500 dark:text-zinc-400">
                              &ldquo;{post.quote}&rdquo;
                            </p>
                            <div className="mt-5 flex flex-wrap items-center gap-4">
                              <Link
                                href={`/blog/${post.slug}`}
                                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 font-mono-code text-xs uppercase tracking-wider text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-black"
                              >
                                <span>{t("Read Article", "Baca Artikel")}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                              <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
                                {post.readTime} · {post.date}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 flex justify-center">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-3 rounded-full border border-zinc-300 bg-zinc-100 px-7 py-3.5 font-mono-code text-xs uppercase tracking-[0.18em] text-zinc-950 transition-all hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
              >
                <span>
                  {t(
                    "Access the Complete Knowledge Base",
                    "Akses Basis Pengetahuan Lengkap"
                  )}
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>

              <div
                className={`relative flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br p-8 ${lightboxItem.gradient}`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.22) 1px, transparent 0)",
                    backgroundSize: "20px 20px",
                  }}
                />

                <div className="relative flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1 font-mono-code text-xs uppercase tracking-wider text-white">
                    {lightboxItem.type === "video" ? (
                      <Film className="h-3.5 w-3.5" />
                    ) : (
                      <Camera className="h-3.5 w-3.5" />
                    )}
                    {lightboxItem.type}
                  </span>
                  <span className="font-mono-code text-xs text-zinc-300">
                    {lightboxItem.year}
                  </span>
                </div>

                <div className="relative">
                  <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-300">
                    {lightboxItem.tag}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
                    {lightboxItem.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <span className="font-mono-code text-xs text-zinc-400">
                  {filteredItems.findIndex((i) => i.id === lightboxItem.id) +
                    1}{" "}
                  / {filteredItems.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Previous item"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    aria-label="Next item"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
