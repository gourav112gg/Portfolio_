"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Sparkles,
} from "lucide-react";
import { BLOG_POSTS, GALLERY_ITEMS } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";

const TECH_MARQUEE =
  "Next.js • React • Python • PyTorch • Pandas • TypeScript • Node.js • Scikit-Learn • TensorFlow • SQL";

const ROLE_MARQUEE =
  "Software Engineer • AI Engineer • Data Scientist • Data Analyst • Machine Learning Engineer • Backend Developer • Full Stack Engineer • NLP Engineer • Data Engineer • Web Developer";

const CTA_ADJECTIVES = ["Amazing", "Innovative", "Intelligent"] as const;

const THEME_STYLES: Record<
  "crimson" | "yellow" | "teal",
  {
    bg: string;
    circleA: string;
    circleB: string;
    badge: string;
  }
> = {
  crimson: {
    bg: "from-rose-950/90 via-zinc-900 to-black",
    circleA: "bg-rose-500/45 border-rose-400/50",
    circleB: "bg-red-400/30 border-red-300/40",
    badge: "text-rose-300 border-rose-400/30 bg-rose-500/15",
  },
  yellow: {
    bg: "from-amber-950/90 via-zinc-900 to-black",
    circleA: "bg-amber-400/45 border-amber-300/50",
    circleB: "bg-yellow-300/30 border-yellow-200/40",
    badge: "text-amber-300 border-amber-400/30 bg-amber-500/15",
  },
  teal: {
    bg: "from-teal-950/90 via-zinc-900 to-black",
    circleA: "bg-teal-400/45 border-teal-300/50",
    circleB: "bg-cyan-400/30 border-cyan-300/40",
    badge: "text-teal-300 border-teal-400/30 bg-teal-500/15",
  },
};

export default function GalleryAndStories() {
  const { t } = useApp();
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });

  const yCol1 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yCol2 = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const yCol3 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yCol4 = useTransform(scrollYProgress, [0, 1], [-15, 35]);

  const colOffsets = [yCol1, yCol2, yCol3, yCol4];

  // Stories carousel state
  const featuredStories = BLOG_POSTS.slice(0, 3);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  // Rotating CTA adjective
  const [adjIndex, setAdjIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setAdjIndex((prev) => (prev + 1) % CTA_ADJECTIVES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const handlePrevStory = () => {
    setActiveStoryIndex(
      (prev) => (prev - 1 + featuredStories.length) % featuredStories.length
    );
  };

  const handleNextStory = () => {
    setActiveStoryIndex((prev) => (prev + 1) % featuredStories.length);
  };

  return (
    <section className="relative w-full overflow-hidden">
      {/* 1. Journal & Insights / Visual Gallery */}
      <div
        ref={galleryRef}
        className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-20 md:py-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {t("Journal & Insights", "Jurnal & Wawasan")}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {t(
              "A curated collection of technical articles, engineering blueprints, and reflections on building intelligent systems.",
              "Koleksi terkurasi artikel teknis, cetak biru rekayasa, dan refleksi membangun sistem cerdas."
            )}
          </p>
        </motion.div>

        {/* Staggered Parallax Photo Grid */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-start">
          {[0, 1, 2, 3].map((colIdx) => {
            const colItems = GALLERY_ITEMS.filter((_, idx) => idx % 4 === colIdx);
            return (
              <motion.div
                key={colIdx}
                style={{ y: colOffsets[colIdx] }}
                className={`space-y-4 sm:space-y-6 ${
                  colIdx % 2 === 1 ? "mt-8 md:mt-14" : ""
                }`}
              >
                {colItems.map((item) => (
                  <Link
                    key={item.id}
                    href="/gallery"
                    className={`group relative block w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-gradient-to-br ${item.gradient} ${item.aspect}`}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute inset-0 flex flex-col justify-between p-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/45 backdrop-blur-md px-2.5 py-1 font-mono-code text-[10px] uppercase tracking-wider text-zinc-200 border border-white/10">
                          {item.type === "video" ? (
                            <Film className="w-3 h-3" />
                          ) : (
                            <Camera className="w-3 h-3" />
                          )}
                          {item.tag}
                        </span>
                        <span className="font-mono-code text-[10px] text-zinc-400">
                          {item.year}
                        </span>
                      </div>

                      <div>
                        <p className="text-sm sm:text-base font-semibold text-white tracking-tight group-hover:translate-x-0.5 transition-transform">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/20 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 px-7 py-3 text-sm font-medium transition-transform duration-300 hover:scale-[1.03]"
          >
            {t("View Gallery", "Lihat Galeri")}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 2. Latest Stories */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-20 border-t border-zinc-200 dark:border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono-code text-[11px] tracking-[0.22em] uppercase text-zinc-500 dark:text-zinc-400">
              ARTICLES • INSIGHTS • TECHNICAL DEEP DIVES
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {t("Latest Stories", "Cerita Terbaru")}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevStory}
                aria-label="Previous story"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-white/5 text-zinc-700 dark:text-white hover:bg-zinc-200 dark:hover:bg-white/15 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextStory}
                aria-label="Next story"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-white/5 text-zinc-700 dark:text-white hover:bg-zinc-200 dark:hover:bg-white/15 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-mono-code text-xs tracking-[0.18em] uppercase text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              {t("BROWSE FULL ARCHIVE", "JELAJAHI ARSIP LENGKAP")} ↗
            </Link>
          </div>
        </div>

        {/* 3-Card Carousel */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredStories.map((_, offset) => {
            const post =
              featuredStories[(activeStoryIndex + offset) % featuredStories.length];
            const palette = THEME_STYLES[post.cardTheme];

            return (
              <Link
                key={`${post.slug}-${offset}`}
                href={`/blog/${post.slug}`}
                className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0b0b0f] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-400 dark:hover:border-white/25 ${
                  offset === 0 ? "ring-1 ring-zinc-900/10 dark:ring-white/15" : ""
                }`}
              >
                {/* Minimalist Geometric Overlapping-Circle Artwork */}
                <div
                  className={`relative h-48 w-full overflow-hidden bg-gradient-to-br ${palette.bg} p-5 flex items-start justify-between`}
                >
                  <div className="relative z-10 flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] uppercase tracking-wider ${palette.badge}`}
                    >
                      {post.category}
                    </span>
                  </div>
                  <span className="relative z-10 font-mono-code text-[11px] text-zinc-400">
                    {post.readTime}
                  </span>

                  {/* Overlapping Circles */}
                  <div
                    className={`absolute -bottom-8 -right-4 h-36 w-36 rounded-full border backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 ${palette.circleA}`}
                  />
                  <div
                    className={`absolute -bottom-12 right-14 h-32 w-32 rounded-full border backdrop-blur-sm transition-transform duration-500 group-hover:-translate-x-2 ${palette.circleB}`}
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-400">
                      {post.date}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white group-hover:underline decoration-zinc-400 underline-offset-4">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {post.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-white/10">
                    <span className="font-mono-code text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                      {t("Read Article", "Baca Artikel")}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3. Dual Crossed Diagonal Ticker Marquees */}
      <div className="relative py-20 sm:py-28 overflow-hidden select-none">
        {/* Ribbon 1 (-rotate-2) */}
        <div className="relative -mx-8 -rotate-2 border-y border-zinc-300 dark:border-white/15 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 py-3.5 shadow-lg">
          <div className="animate-marquee-left">
            {[0, 1].map((dup) => (
              <span
                key={dup}
                className="font-mono-code text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] whitespace-nowrap pr-8"
              >
                {TECH_MARQUEE} • {TECH_MARQUEE} •
              </span>
            ))}
          </div>
        </div>

        {/* Ribbon 2 (rotate-2) */}
        <div className="relative -mx-8 mt-3 rotate-2 border-y border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-[#0e0e14] text-zinc-900 dark:text-zinc-100 py-3.5 shadow-lg">
          <div className="animate-marquee-right">
            {[0, 1].map((dup) => (
              <span
                key={dup}
                className="font-mono-code text-xs sm:text-sm font-medium uppercase tracking-[0.22em] whitespace-nowrap pr-8"
              >
                {ROLE_MARQUEE} • {ROLE_MARQUEE} •
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Final Call-To-Action (CTA) */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-36 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5 px-4 py-1.5 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-300">
              {t("Available for Strategic Collaborations", "Tersedia untuk Kolaborasi Strategis")}
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.08]">
            {t("Let's Build Something", "Mari Bangun Sesuatu yang")}{" "}
            <span className="inline-block min-w-[220px] sm:min-w-[320px] font-editorial italic font-normal text-emerald-600 dark:text-emerald-400">
              <AnimatePresence mode="wait">
                <motion.span
                  key={CTA_ADJECTIVES[adjIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="inline-block"
                >
                  {CTA_ADJECTIVES[adjIndex]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            {t("Together", "Bersama")}
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {t(
              "Open to strategic collaborations in AI driven systems and scalable full Stack Engineering. Let’s transform ambitious ideas into production ready solutions.",
              "Terbuka untuk kolaborasi strategis di bidang sistem berbasis AI dan Full Stack Engineering yang skalabel. Mari wujudkan ide ambisius menjadi solusi siap produksi."
            )}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 px-8 py-3.5 text-sm font-semibold transition-transform duration-300 hover:scale-[1.03]"
            >
              {t("Hire Me", "Rekrut Saya")}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/20 bg-white dark:bg-white/5 text-zinc-900 dark:text-white px-8 py-3.5 text-sm font-semibold transition-colors hover:bg-zinc-100 dark:hover:bg-white/10"
            >
              {t("View My Resume", "Lihat Resume Saya")}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
