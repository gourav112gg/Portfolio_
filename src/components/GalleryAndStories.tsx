"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Mail,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

const TECH_RIBBON =
  "Next.js • React • Python • PyTorch • Pandas • TypeScript • Node.js • Scikit-Learn • TensorFlow • SQL";
const ROLES_RIBBON =
  "Software Engineer • AI Engineer • Data Scientist • Data Analyst • Machine Learning Engineer • Backend Developer • Full Stack Engineer • NLP Engineer • Data Engineer • Web Developer";

const CARD_THEMES: Record<
  "crimson" | "yellow" | "teal",
  { bg: string; circleA: string; circleB: string; text: string; sub: string }
> = {
  crimson: {
    bg: "bg-[#120709] border-rose-900/40",
    circleA: "bg-rose-600/35",
    circleB: "bg-red-500/25",
    text: "text-white",
    sub: "text-rose-200/75",
  },
  yellow: {
    bg: "bg-[#eab308] border-amber-400/50",
    circleA: "bg-black/15",
    circleB: "bg-white/25",
    text: "text-zinc-950",
    sub: "text-zinc-900/80",
  },
  teal: {
    bg: "bg-[#071316] border-teal-800/40",
    circleA: "bg-teal-500/30",
    circleB: "bg-cyan-400/20",
    text: "text-white",
    sub: "text-teal-200/75",
  },
};

// 7-photo ZoomParallax collage positions
const COLLAGE_LAYOUT = [
  "col-start-2 col-span-2 row-start-2 row-span-2 z-20", // Center: Hygiene Team 2
  "col-start-1 col-span-1 row-start-1 row-span-2",
  "col-start-2 col-span-2 row-start-1 row-span-1",
  "col-start-4 col-span-1 row-start-1 row-span-2",
  "col-start-1 col-span-1 row-start-3 row-span-2",
  "col-start-4 col-span-1 row-start-3 row-span-2",
  "col-start-2 col-span-2 row-start-4 row-span-1",
];

export interface GalleryAndStoriesProps {
  showGallery?: boolean;
  showLatestStories?: boolean;
  showCta?: boolean;
}

export default function GalleryAndStories({
  showGallery = true,
  showLatestStories = true,
  showCta = true,
}: GalleryAndStoriesProps = {}) {
  const { t } = useApp();
  const { content } = useContent();
  const zoomRef = useRef<HTMLDivElement>(null);
  const [storyOffset, setStoryOffset] = useState(0);

  const { scrollYProgress } = useScroll({
    target: zoomRef,
    offset: ["start start", "end end"],
  });

  const collageScale = useTransform(scrollYProgress, [0, 1], [1, 3.6]);

  if (!showGallery && !showLatestStories && !showCta) {
    return null;
  }

  const featuredStories = content.blogPosts.slice(0, 3);
  const rotatedStories =
    featuredStories.length > 0
      ? featuredStories.map(
          (_, idx) => featuredStories[(idx + storyOffset) % featuredStories.length]
        )
      : [];

  const gallery = content.galleryItems;
  // Center Hygiene Team 2 (or last item) first in the 7-photo collage
  const orderedIndices = [7, 0, 1, 2, 3, 4, 6];
  const collageItems = orderedIndices
    .map((idx) => gallery[idx] ?? gallery[idx % Math.max(gallery.length, 1)])
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="relative w-full">
      {/* SECTION 3: JOURNAL & INSIGHTS — 300vh ZOOM PARALLAX COLLAGE */}
      {showGallery ? (
      <section className="relative z-10 bg-white dark:bg-[#050507] pt-24">
        <div className="max-w-3xl mx-auto text-center px-5 mb-12">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {t("Journal & Insights", "Jurnal & Wawasan")}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {t(
              "A curated collection of technical articles, engineering blueprints, and reflections on building intelligent systems.",
              "Kumpulan artikel teknis, cetak biru rekayasa, dan refleksi dalam membangun sistem cerdas."
            )}
          </p>
        </div>

        <div ref={zoomRef} className="relative h-[300vh] w-full">
          <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-4">
            <motion.div
              style={{ scale: collageScale }}
              className="grid grid-cols-4 grid-rows-4 gap-3 sm:gap-4 w-full max-w-5xl h-[75vh] origin-center"
            >
              {collageItems.map((item, idx) => {
                const isCenter = idx === 0;
                return (
                  <div
                    key={item.id}
                    className={`${COLLAGE_LAYOUT[idx]} relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/15 bg-gradient-to-br ${item.gradient} p-4 flex flex-col justify-between shadow-xl`}
                  >
                    <div className="flex items-center justify-between font-mono-code text-[10px] uppercase tracking-wider text-white/70">
                      <span>{item.tag}</span>
                      <span>{item.year}</span>
                    </div>

                    {isCenter && (
                      <div className="my-auto flex justify-center">
                        <Link
                          href="/gallery"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2 font-mono-code text-[11px] font-semibold uppercase tracking-wider shadow-2xl hover:scale-105 transition-transform"
                        >
                          <span>VIEW GALLERY</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}

                    <p className="text-xs sm:text-sm font-semibold text-white">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>
      ) : (
        <div ref={zoomRef} className="h-0 overflow-hidden" aria-hidden="true" />
      )}

      {/* SECTION 4: STICKY Z-0 LATEST STORIES + Z-20 X-CROSSED MARQUEES & CTA CURTAIN */}
      {(showLatestStories || showCta) && (
      <div className="relative">
        {/* Sticky Z-0 Underlay: Latest Stories */}
        {showLatestStories && (
        <section className="sticky top-0 z-0 overflow-hidden bg-white dark:bg-[#050507] py-24 px-5 sm:px-8 md:px-14">
          <div className="max-w-7xl mx-auto relative">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {t("Latest Stories", "Cerita Terbaru")}
                </h3>
                <p className="mt-2 font-mono-code text-[11px] uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                  ARTICLES • INSIGHTS • TECHNICAL DEEP DIVES
                </p>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 hover:underline underline-offset-4"
              >
                <span>BROWSE FULL ARCHIVE</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Side-Positioned Circular < > Arrows */}
            <button
              type="button"
              aria-label="Previous story"
              onClick={() =>
                setStoryOffset(
                  (prev) => (prev - 1 + featuredStories.length) % featuredStories.length
                )
              }
              className="hidden md:flex absolute -left-5 top-[56%] -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-zinc-300 dark:border-white/20 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-white shadow-lg hover:scale-105 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next story"
              onClick={() =>
                setStoryOffset((prev) => (prev + 1) % featuredStories.length)
              }
              className="hidden md:flex absolute -right-5 top-[56%] -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-zinc-300 dark:border-white/20 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-white shadow-lg hover:scale-105 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {rotatedStories.map((post) => {
                const style = CARD_THEMES[post.cardTheme];
                return (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 min-h-[340px] transition-transform duration-300 hover:-translate-y-1.5 ${style.bg}`}
                  >
                    <div
                      className={`pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full transition-transform duration-500 group-hover:scale-110 ${style.circleA}`}
                    />
                    <div
                      className={`pointer-events-none absolute right-10 top-8 h-28 w-28 rounded-full transition-transform duration-500 group-hover:scale-125 ${style.circleB}`}
                    />
                    <div className="relative z-10 flex items-center justify-between font-mono-code text-[11px] uppercase tracking-wider">
                      <span className={style.sub}>{post.category}</span>
                      <span className={style.sub}>{post.readTime}</span>
                    </div>
                    <div className="relative z-10 mt-14">
                      <h4 className={`text-xl sm:text-2xl font-bold leading-snug ${style.text}`}>
                        {post.title}
                      </h4>
                      <p className={`mt-2.5 text-sm leading-relaxed line-clamp-2 ${style.sub}`}>
                        {post.subtitle}
                      </p>
                    </div>
                    <div className={`relative z-10 mt-6 inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-wider ${style.text}`}>
                      <span>{t("Read Article", "Baca Artikel")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        )}

        {/* Z-20 Curtain: X-Crossed Diagonal Marquees + Final CTA */}
        {showCta && (
        <section className="relative z-20 bg-white dark:bg-[#050507] shadow-[0_-25px_70px_rgba(0,0,0,0.65)] pt-20 pb-28 overflow-hidden">
          {/* True Centered X-Crossed Diagonal Marquees */}
          <div className="relative h-48 sm:h-56 flex items-center justify-center overflow-hidden my-6">
            <div className="absolute w-[130%] -rotate-6 border-y border-white/15 bg-zinc-950 text-white py-3.5 shadow-xl">
              <div className="animate-marquee-left whitespace-nowrap">
                {[0, 1].map((dup) => (
                  <span
                    key={dup}
                    className="mx-6 font-mono-code text-xs sm:text-sm font-semibold uppercase tracking-[0.24em]"
                  >
                    {ROLES_RIBBON} •
                  </span>
                ))}
              </div>
            </div>

            <div className="absolute w-[130%] rotate-6 border-y border-white/15 bg-zinc-900 text-zinc-100 py-3.5 shadow-2xl">
              <div className="animate-marquee-right whitespace-nowrap">
                {[0, 1].map((dup) => (
                  <span
                    key={dup}
                    className="mx-6 font-mono-code text-xs sm:text-sm font-semibold uppercase tracking-[0.24em]"
                  >
                    {TECH_RIBBON} •
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Final Call-To-Action */}
          <div className="max-w-4xl mx-auto px-5 pt-16 text-center">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.08]">
              Let&apos;s Build Something{" "}
              <span className="text-zinc-400 dark:text-zinc-500">
                Innovative
              </span>{" "}
              Together
            </h2>

            <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t(
                "Open to strategic collaborations in AI driven systems and scalable full Stack Engineering. Let’s transform ambitious ideas into production ready solutions.",
                "Terbuka untuk kolaborasi strategis pada sistem berbasis AI dan Full-Stack Engineering yang skalabel. Mari wujudkan ide ambisius menjadi solusi siap produksi."
              )}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-7 py-3.5 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.03]"
              >
                <Mail className="w-4 h-4" />
                <span>{t("Hire Me", "Rekrut Saya")}</span>
              </Link>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2.5 rounded-full border border-zinc-300 dark:border-white/20 bg-transparent px-7 py-3.5 text-sm font-semibold text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
              >
                <Layers className="w-4 h-4" />
                <span>{t("View My Resume", "Lihat Resume Saya")}</span>
              </Link>
            </div>
          </div>
        </section>
        )}
      </div>
      )}
    </div>
  );
}
