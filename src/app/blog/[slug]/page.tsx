"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Link2,
  Quote,
  User,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionDisabledNotice from "@/components/SectionDisabledNotice";
import { BLOG_POSTS, BlogPost } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

const BANNER_THEMES: Record<
  BlogPost["cardTheme"],
  { gradient: string; accent: string; badge: string }
> = {
  crimson: {
    gradient: "from-rose-950 via-zinc-900 to-black",
    accent: "#f43f5e",
    badge: "border-rose-500/35 bg-rose-500/15 text-rose-300",
  },
  yellow: {
    gradient: "from-amber-950 via-zinc-900 to-black",
    accent: "#eab308",
    badge: "border-amber-500/35 bg-amber-500/15 text-amber-300",
  },
  teal: {
    gradient: "from-teal-950 via-zinc-900 to-black",
    accent: "#14b8a6",
    badge: "border-teal-500/35 bg-teal-500/15 text-teal-300",
  },
};

function formatPublishedDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

export default function BlogDetailPage() {
  const params = useParams<{ slug: string }>();
  const { t } = useApp();
  const [copied, setCopied] = useState(false);
  const { content } = useContent();

  if (!content.sectionVisibility.latestStories) {
    return (
      <SectionDisabledNotice
        title="Blog Section Paused"
        description="The blog and stories section is currently turned off in the Admin Panel."
      />
    );
  }

  const post = content.blogPosts.find((item) => item.slug === params?.slug);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar />
        <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 pt-24 text-center">
          <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500">
            404 — Publication Not Found
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {t("Article Not Found", "Artikel Tidak Ditemukan")}
          </h1>
          <Link
            href="/blog"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("Back", "Kembali")}
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const theme = BANNER_THEMES[post.cardTheme];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />

      <main className="pt-28 pb-24">
        <article className="mx-auto max-w-3xl px-6">
          {/* BACK BUTTON */}
          <Link
            href="/blog"
            className="font-mono-code inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-xs font-medium uppercase tracking-wider text-zinc-700 transition-colors hover:border-black/30 hover:text-zinc-950 dark:border-white/15 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-white/30 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t("Back", "Kembali")}
          </Link>

          {/* TITLE & SUBTITLE */}
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-code rounded-full border border-black/10 bg-black/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-300">
                {post.category}
              </span>
              <span className="font-mono-code inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {post.subtitle}
            </p>
          </motion.header>

          {/* HERO GEOMETRIC BANNER */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`relative mt-8 h-56 overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br p-7 dark:border-white/15 sm:h-72 ${theme.gradient}`}
          >
            {/* Geometric Grid & Concentric Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full border border-white/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-8 h-48 w-48 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 right-8 h-20 w-20 rotate-12 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm"
            />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <span
                className={`font-mono-code w-fit rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest ${theme.badge}`}
              >
                {post.category}
              </span>
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/70">
                GOURAV GARG // ENGINEERING DISPATCH
              </p>
            </div>
          </motion.div>

          {/* AUTHOR / SHARE BAR */}
          <div className="mt-8 flex flex-col justify-between gap-4 border-y border-black/10 py-5 dark:border-white/10 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] dark:border-white/15 dark:bg-white/[0.06]">
                  <User className="h-4 w-4 text-zinc-700 dark:text-zinc-200" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                    Written by Gourav Garg
                  </p>
                  <p className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-400">
                    AI &amp; Software Engineer
                  </p>
                </div>
              </div>

              <div className="hidden h-6 w-px bg-black/10 dark:bg-white/10 sm:block" />

              <div className="font-mono-code inline-flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                <Calendar className="h-3.5 w-3.5" />
                Published on {formatPublishedDate(post.date)}
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="font-mono-code inline-flex items-center gap-2 self-start rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-black/30 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/30 sm:self-auto"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{t("Copied!", "Tersalin!")}</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span>{t("Copy link", "Salin tautan")}</span>
                </>
              )}
            </button>
          </div>

          {/* STRUCTURED PROSE SECTIONS */}
          <div className="mt-10 space-y-10">
            {post.content.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {section.heading}
                </h2>
                <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {section.body}
                </p>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-3 rounded-2xl border border-black/10 bg-black/[0.02] p-5 dark:border-white/10 dark:bg-white/[0.02]">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet.label}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: theme.accent }}
                        />
                        <span>
                          <strong className="font-semibold text-zinc-950 dark:text-white">
                            {bullet.label}:
                          </strong>{" "}
                          {bullet.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* STYLED BLOCKQUOTE */}
          <blockquote className="relative mt-12 overflow-hidden rounded-3xl border border-black/10 bg-zinc-50 p-8 dark:border-white/15 dark:bg-zinc-900/70">
            <Quote
              className="h-7 w-7 opacity-40"
              style={{ color: theme.accent }}
            />
            <p className="font-editorial mt-4 text-xl italic leading-relaxed text-zinc-900 dark:text-zinc-100 sm:text-2xl">
              &ldquo;{post.quote}&rdquo;
            </p>
            <footer className="font-mono-code mt-5 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              — Gourav Garg / AI Engineer
            </footer>
          </blockquote>
        </article>
      </main>

      <Footer />
    </div>
  );
}
