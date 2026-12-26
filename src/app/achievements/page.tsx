"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpDown,
  Award,
  CheckCircle2,
  Expand,
  ExternalLink,
  LayoutGrid,
  List,
  Search,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CertificateItem } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

type CategoryFilter = "all" | "certification" | "award" | "competition";
type ViewMode = "grid" | "list";
type SortOrder = "newest" | "oldest";

const FLOATING_POSITIONS = [
  "lg:top-10 lg:left-6 -rotate-6",
  "lg:top-16 lg:right-8 rotate-6",
  "lg:top-1/2 lg:-translate-y-1/2 lg:left-2 rotate-3",
  "lg:top-1/2 lg:-translate-y-1/2 lg:right-2 -rotate-3",
  "lg:bottom-10 lg:left-12 rotate-6",
  "lg:bottom-8 lg:right-12 -rotate-6",
];

function parseCertDate(dateStr: string): number {
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export default function AchievementsPage() {
  const { t } = useApp();
  const { content } = useContent();
  const CERTIFICATES = content.certificates;

  const [category, setCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );

  // Close lightbox on Escape
  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  const counts = useMemo(() => {
    return {
      all: CERTIFICATES.length,
      certification: CERTIFICATES.filter((c) => c.type === "certification")
        .length,
      award: CERTIFICATES.filter((c) => c.type === "award").length,
      competition: CERTIFICATES.filter((c) => c.type === "competition").length,
    };
  }, []);

  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CERTIFICATES.filter((item) => {
      const matchesCat = category === "all" || item.type === category;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q) ||
        item.credentialId.toLowerCase().includes(q) ||
        item.date.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    return [...list].sort((a, b) => {
      const diff = parseCertDate(b.date) - parseCertDate(a.date);
      return sortOrder === "newest" ? diff : -diff;
    });
  }, [category, searchQuery, sortOrder]);

  const scrollToArchive = () => {
    const el = document.getElementById("archive");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const floatingCards = CERTIFICATES.slice(0, 6);

  const tabs: { key: CategoryFilter; labelEn: string; labelId: string; count: number }[] = [
    { key: "all", labelEn: "All Entries", labelId: "Semua Entri", count: counts.all },
    {
      key: "certification",
      labelEn: "Certifications",
      labelId: "Sertifikasi",
      count: counts.certification,
    },
    { key: "award", labelEn: "Awards", labelId: "Penghargaan", count: counts.award },
    {
      key: "competition",
      labelEn: "Competitions",
      labelId: "Kompetisi",
      count: counts.competition,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />

      <main className="pt-20">
        {/* HERO SECTION */}
        <section className="hero-spotlight relative overflow-hidden border-b border-black/10 px-6 py-24 dark:border-white/10 md:py-32">
          <div className="relative mx-auto flex min-h-[520px] max-w-6xl items-center justify-center">
            {/* 6 Tilted Floating Certificate Preview Cards (Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden lg:block"
            >
              {floatingCards.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: 0.9,
                    scale: 1,
                    y: [0, idx % 2 === 0 ? -8 : 8, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: idx * 0.08 },
                    scale: { duration: 0.5, delay: idx * 0.08 },
                    y: {
                      duration: 5 + (idx % 3),
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className={`absolute w-56 rounded-2xl border border-black/10 bg-white/85 p-4 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-zinc-900/85 ${FLOATING_POSITIONS[idx]}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-code rounded-full px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider"
                      style={{
                        backgroundColor: `${cert.accent}20`,
                        color: cert.accent,
                      }}
                    >
                      {cert.issuer}
                    </span>
                    <span className="font-mono-code text-[9px] text-zinc-500 dark:text-zinc-400">
                      {cert.date}
                    </span>
                  </div>
                  <p className="mt-2.5 line-clamp-2 text-xs font-semibold text-zinc-900 dark:text-white">
                    {cert.title}
                  </p>
                  <p className="font-mono-code mt-2 text-[9px] text-zinc-500 dark:text-zinc-400">
                    {cert.credentialId}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Center Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 max-w-xl text-center"
            >
              <span className="font-mono-code inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.04] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-zinc-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-300">
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                {t("Professional Milestones", "Pencapaian Profesional")}
              </span>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-6xl">
                {t("Certificates & Awards", "Sertifikat & Penghargaan")}
              </h1>

              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                {t(
                  "A visual journey through certifications and achievements.",
                  "Perjalanan visual melalui sertifikasi dan pencapaian."
                )}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={scrollToArchive}
                  className="inline-flex items-center gap-2.5 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] dark:bg-white dark:text-zinc-950"
                >
                  {t("Scroll to Explore", "Gulir untuk Jelajahi")}
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile / Tablet Compact Strip of 6 Tilted Previews */}
              <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
                {floatingCards.map((cert, idx) => (
                  <div
                    key={cert.id}
                    className={`rounded-xl border border-black/10 bg-white/80 p-3 text-left shadow-sm dark:border-white/10 dark:bg-zinc-900/70 ${
                      idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                    }`}
                  >
                    <p
                      className="font-mono-code truncate text-[9px] uppercase tracking-wider"
                      style={{ color: cert.accent }}
                    >
                      {cert.issuer}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] font-semibold text-zinc-900 dark:text-white">
                      {cert.title}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ARCHIVE SECTION */}
        <section id="archive" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="flex flex-col gap-6 border-b border-black/10 pb-8 dark:border-white/10 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                {t("Verified Credentials", "Kredensial Terverifikasi")}
              </span>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                {t("The Archive", "Arsip Pencapaian")}
              </h1>
            </div>

            {/* Search, Sort & View Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-64 sm:flex-none">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("Search credentials...", "Cari kredensial...")}
                  className="w-full rounded-full border border-black/10 bg-white py-2 pr-4 pl-10 text-xs text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-black/30 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:focus:border-white/30"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setSortOrder((prev) =>
                    prev === "newest" ? "oldest" : "newest"
                  )
                }
                className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-2 text-[11px] uppercase tracking-wider text-zinc-700 transition-colors hover:border-black/25 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-white/25"
                title={t("Toggle sort order", "Ubah urutan")}
              >
                <ArrowUpDown className="h-3.5 w-3.5" />
                {sortOrder === "newest"
                  ? t("Newest", "Terbaru")
                  : t("Oldest", "Terlama")}
              </button>

              <div className="inline-flex rounded-full border border-black/10 bg-white p-1 dark:border-white/10 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`rounded-full p-1.5 transition-colors ${
                    viewMode === "grid"
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`rounded-full p-1.5 transition-colors ${
                    viewMode === "list"
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Category Tabs with Counts */}
          <div className="mt-6 flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                      : "border-black/10 bg-white/70 text-zinc-700 hover:border-black/25 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-white/25"
                  }`}
                >
                  <span>{t(tab.labelEn, tab.labelId)}</span>
                  <span
                    className={`font-mono-code rounded-full px-2 py-0.5 text-[10px] ${
                      active
                        ? "bg-white/20 text-white dark:bg-black/15 dark:text-zinc-950"
                        : "bg-black/5 text-zinc-500 dark:bg-white/10 dark:text-zinc-400"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Results */}
          {filteredCerts.length === 0 ? (
            <div className="mt-14 rounded-2xl border border-dashed border-black/15 py-16 text-center dark:border-white/15">
              <Award className="mx-auto h-8 w-8 text-zinc-400" />
              <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {t(
                  "No matching credentials found.",
                  "Tidak ada kredensial yang cocok."
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setSearchQuery("");
                }}
                className="font-mono-code mt-4 text-xs uppercase tracking-wider text-zinc-500 underline hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                {t("Reset Filters", "Reset Filter")}
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCerts.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/25 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-white/25"
                >
                  <div>
                    {cert.image && (
                      <div
                        onClick={() => setSelectedCert(cert)}
                        className="mb-4 h-40 w-full cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-white dark:border-white/10"
                      >
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono-code inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider"
                        style={{
                          borderColor: `${cert.accent}40`,
                          backgroundColor: `${cert.accent}15`,
                          color: cert.accent,
                        }}
                      >
                        <ShieldCheck className="h-3 w-3" />
                        {cert.issuer}
                      </span>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-zinc-950 dark:text-white">
                      {cert.title}
                    </h3>

                    <p className="font-mono-code mt-2 text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {cert.type} • ID: {cert.credentialId}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 dark:border-white/10">
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {t("Verified", "Terverifikasi")}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.03] px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-800 transition-colors hover:bg-zinc-950 hover:text-white dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white dark:hover:text-zinc-950"
                    >
                      <Expand className="h-3 w-3" />
                      {t("Expand Archive", "Buka Detail")}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="mt-10 space-y-3">
              {filteredCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-black/10 bg-white/80 p-5 transition-colors hover:border-black/25 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-white/25 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="font-mono-code rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider"
                        style={{
                          backgroundColor: `${cert.accent}18`,
                          color: cert.accent,
                        }}
                      >
                        {cert.issuer}
                      </span>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {cert.date}
                      </span>
                      <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                        • {cert.credentialId}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-white">
                      {cert.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="font-mono-code inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-[10px] font-medium uppercase tracking-wider text-zinc-800 transition-colors hover:bg-zinc-950 hover:text-white dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white dark:hover:text-zinc-950 sm:self-center"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    {t("Expand Archive", "Buka Detail")}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 bg-zinc-950 p-6 text-white shadow-2xl md:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-code text-[11px] uppercase tracking-wider"
                style={{
                  borderColor: `${selectedCert.accent}50`,
                  backgroundColor: `${selectedCert.accent}20`,
                  color: selectedCert.accent,
                }}
              >
                <Award className="h-3.5 w-3.5" />
                {selectedCert.type}
              </div>

              <h2 className="mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl">
                {selectedCert.title}
              </h2>

              {/* Original Document Proof Preview */}
              {selectedCert.image && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/15 bg-white">
                  <img
                    src={selectedCert.image}
                    alt={`${selectedCert.title} — Original Document`}
                    className="w-full max-h-[52vh] object-contain"
                  />
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                    {t("Issuing Organization", "Penerbit")}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedCert.issuer}
                  </p>
                </div>
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                    {t("Issue Date", "Tanggal Terbit")}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedCert.date}
                  </p>
                </div>
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                    {t("Credential ID", "ID Kredensial")}
                  </p>
                  <p className="font-mono-code mt-1 text-xs text-zinc-200">
                    {selectedCert.credentialId}
                  </p>
                </div>
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                    {t("Verification", "Verifikasi")}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t("Verified Record", "Catatan Terverifikasi")}
                  </p>
                </div>
              </div>

              {(selectedCert.image || selectedCert.verifyUrl) && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {selectedCert.image && (
                    <a
                      href={selectedCert.image}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-zinc-950 transition-transform hover:scale-[1.02]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Original Doc</span>
                    </a>
                  )}
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Verify Credential</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
