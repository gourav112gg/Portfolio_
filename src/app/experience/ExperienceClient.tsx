"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  GraduationCap,
  Paperclip,
  Quote,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EXPERIENCES, ExperienceItem } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";

type ExperienceTab = "Education" | "Journey" | "Experience";

const TABS: ExperienceTab[] = ["Education", "Journey", "Experience"];
const TIMELINE_YEARS = ["2026", "2025", "2024", "2023"] as const;

const PARTNER_LOGOS_ROW_1 = [
  { name: "Telkom University", tag: "Academic" },
  { name: "HUMIC Engineering", tag: "Research Center" },
  { name: "CPS Laboratory", tag: "Cyber-Physical" },
  { name: "FlyRank AI", tag: "Machine Learning" },
];

const PARTNER_LOGOS_ROW_2 = [
  { name: "Digistar Club", tag: "Telkom Indonesia" },
  { name: "BiruLangit", tag: "Data Engineering" },
  { name: "Informatics Lab", tag: "Practicum" },
  { name: "Bandung City Gov", tag: "Food & Agriculture" },
];

function PartnerBadge({ name, tag }: { name: string; tag: string }) {
  return (
    <div className="flex w-[240px] shrink-0 items-center justify-between gap-3 rounded-xl border border-black/10 bg-zinc-50/80 px-4 py-3 backdrop-blur-sm dark:border-white/10 dark:bg-[#0c0c10]/90 sm:w-[270px]">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white dark:border-white/10 dark:bg-white/5">
          <Building2 className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
        </span>
        <span className="truncate text-sm font-medium text-zinc-900 dark:text-white">
          {name}
        </span>
      </div>
      <span className="font-mono-code shrink-0 text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {tag}
      </span>
    </div>
  );
}

function TimelineCard({ item }: { item: ExperienceItem }) {
  const { t } = useApp();
  const [attachmentOpen, setAttachmentOpen] = useState(false);

  return (
    <div className="relative rounded-2xl border border-black/10 bg-white/80 p-6 backdrop-blur-sm transition-colors hover:border-black/20 dark:border-white/10 dark:bg-[#0c0c10]/90 dark:hover:border-white/20">
      {/* Top Row: Organization + Period */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-sky-600 dark:text-sky-400">
          {item.category === "Education" ? (
            <GraduationCap className="h-3.5 w-3.5" />
          ) : (
            <Briefcase className="h-3.5 w-3.5" />
          )}
          {item.organization}
        </span>
        <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-zinc-100/80 px-3 py-1 text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
          <Calendar className="h-3 w-3" />
          {item.period}
        </span>
      </div>

      {/* Role */}
      <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
        {item.role}
      </h3>

      {/* Description */}
      <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        {item.description}
      </p>

      {/* Bulleted Highlights */}
      {item.highlights.length > 0 && (
        <ul className="mt-4 space-y-2">
          {item.highlights.map((highlight, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Tags & Expandable Attachment Toggle */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/5 pt-4 dark:border-white/10">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-code rounded-md border border-black/10 bg-zinc-100/80 px-2.5 py-1 text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setAttachmentOpen((prev) => !prev)}
          aria-expanded={attachmentOpen}
          className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-zinc-100/80 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-700 transition-colors hover:bg-zinc-200/80 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
        >
          <Paperclip className="h-3 w-3" />
          <span>
            {attachmentOpen
              ? t("Hide Attachment", "Tutup Lampiran")
              : t("View Attachment", "Lihat Lampiran")}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              attachmentOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Expandable Attachment Preview */}
      <AnimatePresence initial={false}>
        {attachmentOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className={`relative mt-4 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-br p-5 dark:border-white/10 ${item.imageGradient}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
                  backgroundSize: "16px 16px",
                }}
              />
              <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" />
                    {t("Verified Milestone", "Pencapaian Terverifikasi")}
                  </span>
                  <p className="mt-2.5 text-sm font-semibold text-white">
                    {item.role} — {item.organization}
                  </p>
                  <p className="font-mono-code mt-1 text-xs text-white/75">
                    {item.period} • {item.category}
                  </p>
                </div>

                <div className="font-mono-code rounded-lg border border-white/15 bg-black/35 px-3 py-2 text-[11px] text-white/85 backdrop-blur-sm">
                  REF: {item.id.toUpperCase()}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ExperienceClient() {
  const { t } = useApp();
  const [activeTab, setActiveTab] = useState<ExperienceTab>("Journey");

  const row1 = useMemo(
    () => [...PARTNER_LOGOS_ROW_1, ...PARTNER_LOGOS_ROW_1],
    []
  );
  const row2 = useMemo(
    () => [...PARTNER_LOGOS_ROW_2, ...PARTNER_LOGOS_ROW_2],
    []
  );

  const groupedByYear = useMemo(() => {
    const filtered = EXPERIENCES.filter((e) => e.category === activeTab);
    return TIMELINE_YEARS.map((year) => ({
      year,
      items: filtered.filter((item) => item.year === year),
    })).filter((group) => group.items.length > 0);
  }, [activeTab]);

  return (
    <div className="relative min-h-screen bg-white text-zinc-950 dark:bg-[#050507] dark:text-white">
      <Navbar />

      <main className="relative overflow-hidden pb-32 pt-28 sm:pt-36">
        <div
          aria-hidden="true"
          className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-[500px]"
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
              <Briefcase className="h-3.5 w-3.5 text-sky-500" />
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-300">
                {t("/ Career & Academics", "/ Karier & Akademik")}
              </span>
            </div>

            <h1 className="text-5xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-7xl">
              {t("EXPERIENCE", "PENGALAMAN")}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {t(
                "Merging technical precision with creative vision. A curated timeline of my professional journey, from foundational code to AI solutions.",
                "Menggabungkan presisi teknis dengan visi kreatif. Linimasa terkurasi dari perjalanan profesional saya, dari kode dasar hingga solusi AI."
              )}
            </p>
          </motion.div>
        </section>

        {/* Multi-row Partner Logo Marquee */}
        <section className="relative mt-14 space-y-4 overflow-hidden py-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent dark:from-[#050507] sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent dark:from-[#050507] sm:w-28"
          />

          <div className="animate-marquee-left gap-4">
            {row1.map((partner, idx) => (
              <PartnerBadge
                key={`p1-${partner.name}-${idx}`}
                name={partner.name}
                tag={partner.tag}
              />
            ))}
          </div>

          <div className="animate-marquee-right gap-4">
            {row2.map((partner, idx) => (
              <PartnerBadge
                key={`p2-${partner.name}-${idx}`}
                name={partner.name}
                tag={partner.tag}
              />
            ))}
          </div>
        </section>

        {/* Quote Block */}
        <section className="mx-auto mt-12 max-w-6xl px-5 sm:px-8">
          <blockquote className="flex items-start gap-3.5 rounded-2xl border border-black/10 bg-zinc-50/70 p-6 dark:border-white/10 dark:bg-[#0c0c10]/80">
            <Quote className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" />
            <p className="font-editorial text-lg italic leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-xl">
              &ldquo;
              {t(
                "A timeline of roles, responsibilities, and professional growth across various organizations.",
                "Linimasa peran, tanggung jawab, dan pertumbuhan profesional di berbagai organisasi."
              )}
              &rdquo;
            </p>
          </blockquote>
        </section>

        {/* Category Tabs */}
        <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-black/10 pb-5 dark:border-white/10">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              const count = EXPERIENCES.filter(
                (item) => item.category === tab
              ).length;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                      : "border-black/10 bg-transparent text-zinc-600 hover:border-black/25 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`font-mono-code rounded-full px-2 py-0.5 text-[10px] ${
                      isActive
                        ? "bg-white/20 text-white dark:bg-black/15 dark:text-zinc-950"
                        : "bg-zinc-100 text-zinc-600 dark:bg-white/10 dark:text-zinc-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Year-grouped Vertical Timeline */}
          <div className="mt-12 space-y-14">
            {groupedByYear.map((group) => (
              <div
                key={group.year}
                className="grid grid-cols-1 gap-6 md:grid-cols-12"
              >
                {/* Year Column */}
                <div className="md:col-span-3">
                  <div className="md:sticky md:top-28">
                    <span className="font-mono-code text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
                      {group.year}
                    </span>
                    <p className="font-mono-code mt-1 text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                      {group.items.length}{" "}
                      {group.items.length === 1
                        ? t("Milestone", "Pencapaian")
                        : t("Milestones", "Pencapaian")}
                    </p>
                  </div>
                </div>

                {/* Vertical Timeline Items */}
                <div className="relative space-y-6 border-l border-black/10 pl-6 dark:border-white/10 md:col-span-9 md:pl-8">
                  {group.items.map((item) => (
                    <div key={item.id} className="relative">
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-white bg-sky-500 dark:border-[#050507] md:-left-[39px]"
                      />
                      <TimelineCard item={item} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
