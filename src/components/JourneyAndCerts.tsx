"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import { CertificateItem, ExperienceItem } from "@/data/portfolio";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";

function CertMasonryCard({
  cert,
}: {
  cert: CertificateItem;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0d0d12] p-5 space-y-4 shadow-sm">
      <div
        className="h-32 rounded-xl border border-black/10 dark:border-white/10 p-4 flex flex-col justify-between relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${cert.accent}22, transparent 70%)`,
        }}
      >
        <div className="flex items-center justify-between">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-black"
            style={{ backgroundColor: cert.accent }}
          >
            <ShieldCheck className="w-3 h-3" />
            Verified
          </span>
          <span className="font-mono-code text-[10px] text-zinc-500 dark:text-zinc-400">
            {cert.date}
          </span>
        </div>
        <p className="font-mono-code text-[11px] uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
          {cert.issuer}
        </p>
      </div>

      <div className="space-y-1.5">
        <h4 className="font-semibold text-base text-zinc-950 dark:text-white leading-snug">
          {cert.title}
        </h4>
        <div className="flex items-center justify-between font-mono-code text-[10px] text-zinc-500 dark:text-zinc-400 pt-1">
          <span>ID: {cert.credentialId}</span>
          <Award className="w-3.5 h-3.5" style={{ color: cert.accent }} />
        </div>
      </div>
    </div>
  );
}

function JourneyTimeline({ journeyItems }: { journeyItems: ExperienceItem[] }) {
  const { t } = useApp();
  const journeyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  // Scrub horizontal timeline across viewport
  const timelineX = useTransform(scrollYProgress, [0.05, 0.92], ["8vw", "-180vw"]);
  const lineWidth = useTransform(scrollYProgress, [0.05, 0.92], ["8%", "100%"]);

  return (
    <div ref={journeyRef} className="relative h-[400vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20 px-6 md:px-14">
        {/* Header */}
        <div className="max-w-[1600px] w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              {t("CAREER TIMELINE", "LINI MASA KARIER")}
            </span>
            <h2 className="mt-2 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-zinc-950 to-zinc-500 dark:from-white dark:to-neutral-500 bg-clip-text text-transparent">
              {t("Professional Journey", "Perjalanan Profesional")}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-md">
            {t(
              "A timeline of roles, responsibilities, and professional growth across various organizations.",
              "Linimasa peran, tanggung jawab, dan pertumbuhan profesional di berbagai organisasi."
            )}
          </p>
        </div>

        {/* Center Horizontal Track + Progress Line */}
        <div className="relative w-full my-auto py-8">
          {/* Base hairline + Gradient Progress Bar */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-zinc-200 dark:bg-white/10">
            <motion.div
              style={{ width: lineWidth }}
              className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"
            />
          </div>

          <motion.div
            style={{ x: timelineX }}
            className="relative flex items-center gap-10 md:gap-14 w-max px-6"
          >
            {journeyItems.map((item, idx) => (
              <div
                key={item.id}
                className="relative w-[320px] sm:w-[400px] shrink-0 rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/95 dark:bg-[#0c0c12]/95 backdrop-blur-md p-6 sm:p-7 shadow-xl"
              >
                {/* Node Index & Period */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black font-mono-code text-xs font-bold">
                    0{idx + 1}
                  </span>
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white leading-snug">
                  {item.role}
                </h3>
                <p className="font-mono-code text-xs text-sky-600 dark:text-sky-400 mt-1 mb-3">
                  {item.organization}
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-4">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-zinc-200 dark:border-white/10">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-200/70 dark:bg-white/10 px-2.5 py-0.5 font-mono-code text-[10px] text-zinc-700 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* End Card CTA */}
            <Link
              href="/experience"
              className="w-[260px] h-[240px] shrink-0 rounded-3xl border border-dashed border-zinc-300 dark:border-white/20 flex flex-col items-center justify-center gap-3 text-center p-6 hover:border-zinc-950 dark:hover:border-white transition-colors group"
            >
              <span className="w-12 h-12 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                <ArrowRight className="w-5 h-5" />
              </span>
              <span className="font-mono-code text-xs uppercase tracking-widest text-zinc-700 dark:text-zinc-300">
                {t("View Full Experience", "Lihat Pengalaman Lengkap")}
              </span>
            </Link>
          </motion.div>
        </div>

        <div className="max-w-[1600px] w-full mx-auto flex justify-between items-center font-mono-code text-xs text-zinc-500">
          <span>01 — 0{journeyItems.length}</span>
          <span>{t("SCROLL TO SCRUB TIMELINE", "GULIR UNTUK MENJELAJAHI")}</span>
        </div>
      </div>
    </div>
  );
}

export interface JourneyAndCertsProps {
  showJourney?: boolean;
  showCertifications?: boolean;
}

export default function JourneyAndCerts({
  showJourney = true,
  showCertifications = true,
}: JourneyAndCertsProps = {}) {
  const { t } = useApp();
  const { content } = useContent();

  if (!showJourney && !showCertifications) {
    return null;
  }

  const journeyItems = content.experiences.filter((e) => e.category === "Journey");
  const certItems = content.certificates.filter((c) => c.type === "certification");

  const col1 = certItems.slice(0, 4);
  const col2 = certItems.length > 3 ? certItems.slice(3, 7) : certItems;
  const col3 = certItems.length > 6 ? certItems.slice(6, 10) : certItems;

  return (
    <div
      id="journey-and-certs"
      className="-mt-[40vh] relative z-20 bg-white dark:bg-[#050507] rounded-t-[40px] md:rounded-t-[64px] pt-24 md:pt-32 shadow-[0_-30px_80px_rgba(0,0,0,0.65)]"
    >
      {/* PART A: 400vh STICKY HORIZONTAL SCROLL-SCRUBBED TIMELINE */}
      {showJourney && <JourneyTimeline journeyItems={journeyItems} />}

      {/* PART B: CERTIFICATIONS & ACHIEVEMENTS (3-COLUMN VERTICAL MASONRY) */}
      {showCertifications && (
      <div className="max-w-7xl mx-auto px-6 md:px-14 pt-24 pb-20 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            {t("CERTIFICATIONS & ACHIEVEMENTS", "SERTIFIKASI & PENCAPAIAN")}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight">
            {t("Validating", "Memvalidasi")}{" "}
            <span className="bg-gradient-to-r from-zinc-950 via-zinc-500 to-zinc-800 dark:from-white dark:via-zinc-300 dark:to-zinc-500 bg-clip-text text-transparent font-editorial italic font-normal">
              {t("Excellence", "Keunggulan")}
            </span>{" "}
            {t("through Global Standards.", "melalui Standar Global.")}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            {t(
              "A collection of my professional certifications in AI, Web Development, and Cloud Engineering from industry leaders.",
              "Kumpulan sertifikasi profesional di bidang AI, Pengembangan Web, dan Cloud Engineering dari pemimpin industri."
            )}
          </p>
          <div className="pt-2">
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-black px-6 py-3 font-mono-code text-xs font-semibold uppercase tracking-wider hover:scale-[1.03] transition-transform"
            >
              <span>{t("View All Achievements", "Lihat Semua Pencapaian")}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 3-Column Vertical Scrolling Masonry Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 h-[540px] overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 p-4 sm:p-6 bg-zinc-50/40 dark:bg-white/[0.015]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white dark:from-[#050507] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white dark:from-[#050507] to-transparent z-10" />

          {/* Col 1 */}
          <motion.div
            animate={{ y: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="flex flex-col gap-5"
          >
            {[...col1, ...col1].map((cert, i) => (
              <CertMasonryCard key={`c1-${cert.id}-${i}`} cert={cert} />
            ))}
          </motion.div>

          {/* Col 2 (opposite direction) */}
          <motion.div
            animate={{ y: ["-50%", "0%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="hidden md:flex flex-col gap-5"
          >
            {[...col2, ...col2].map((cert, i) => (
              <CertMasonryCard key={`c2-${cert.id}-${i}`} cert={cert} />
            ))}
          </motion.div>

          {/* Col 3 */}
          <motion.div
            animate={{ y: ["0%", "-50%"] }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            className="hidden md:flex flex-col gap-5"
          >
            {[...col3, ...col3].map((cert, i) => (
              <CertMasonryCard key={`c3-${cert.id}-${i}`} cert={cert} />
            ))}
          </motion.div>
        </div>
      </div>
      )}
    </div>
  );
}
