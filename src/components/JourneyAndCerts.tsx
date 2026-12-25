"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CERTIFICATES,
  CertificateItem,
  EXPERIENCES,
  ExperienceItem,
} from "@/data/portfolio";
import { useApp } from "@/context/AppContext";

function JourneyVisualCard({ item }: { item: ExperienceItem }) {
  return (
    <div
      className={`relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-gradient-to-br p-5 dark:border-white/10 ${item.imageGradient}`}
    >
      {/* Decorative grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
          <Briefcase className="h-3 w-3" />
          {item.year}
        </span>
        <Sparkles className="h-4 w-4 text-white/60" />
      </div>

      <div className="relative z-10 mt-6">
        <p className="font-mono-code text-[11px] uppercase tracking-widest text-white/70">
          {item.organization}
        </p>
        <p className="mt-1 text-base font-semibold text-white">{item.role}</p>
        <p className="font-mono-code mt-1 text-[11px] text-white/60">
          {item.period}
        </p>
      </div>
    </div>
  );
}

function CertificateCard({ cert }: { cert: CertificateItem }) {
  return (
    <div className="group relative flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-black/10 bg-white/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-black/25 dark:border-white/10 dark:bg-zinc-900/70 dark:hover:border-white/25 sm:w-[330px]">
      {/* Top row: Issuer badge + date */}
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

      {/* Title */}
      <h4 className="mt-4 line-clamp-2 text-sm font-semibold leading-snug text-zinc-900 dark:text-white md:text-base">
        {cert.title}
      </h4>

      {/* Bottom row: Credential ID */}
      <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-3 dark:border-white/10">
        <span className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-400">
          ID: {cert.credentialId}
        </span>
        <span
          className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
          style={{ backgroundColor: cert.accent }}
        />
      </div>
    </div>
  );
}

export default function JourneyAndCerts() {
  const { t } = useApp();

  const journeyItems = EXPERIENCES.filter((e) => e.category === "Journey");
  const [expandedId, setExpandedId] = useState<string | null>(
    journeyItems[0]?.id ?? null
  );

  const certifications = CERTIFICATES.filter(
    (c) => c.type === "certification"
  );
  const row1 = certifications.slice(0, 4);
  const row2Base = certifications.slice(4, 7);
  const row2 = [...row2Base, ...row2Base];
  const row3Base = certifications.slice(7, 10);
  const row3 = [...row3Base, ...row3Base];

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="journey-and-certs"
      className="relative w-full overflow-hidden bg-white py-24 text-zinc-950 dark:bg-[#050507] dark:text-white md:py-32"
    >
      {/* Part A: Professional Journey */}
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-black/10 pb-10 dark:border-white/10 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
              <Calendar className="h-3.5 w-3.5" />
              {t("Career & Leadership", "Karier & Kepemimpinan")}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
              {t("Professional Journey", "Perjalanan Profesional")}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-base">
            {t(
              "A timeline of roles, responsibilities, and professional growth across various organizations.",
              "Linimasa peran, tanggung jawab, dan pertumbuhan profesional di berbagai organisasi."
            )}
          </p>
        </motion.div>

        {/* Interactive Accordion / Timeline */}
        <div className="relative mt-10 border-l border-black/10 pl-6 dark:border-white/10 md:pl-10">
          {journeyItems.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative mb-6 last:mb-0"
              >
                {/* Timeline node dot */}
                <span
                  className={`absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 transition-all duration-300 md:-left-[45px] ${
                    isExpanded
                      ? "scale-125 border-zinc-950 bg-zinc-950 dark:border-white dark:bg-white"
                      : "border-zinc-400 bg-white dark:border-zinc-600 dark:bg-[#050507]"
                  }`}
                />

                <div
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isExpanded
                      ? "border-black/20 bg-zinc-50/90 dark:border-white/20 dark:bg-white/[0.04]"
                      : "border-black/10 bg-white/60 hover:border-black/20 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20"
                  }`}
                >
                  {/* Accordion Header Button */}
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                      <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white md:text-xl">
                          {item.role}
                        </h3>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 md:text-sm">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono-code hidden text-xs text-zinc-500 dark:text-zinc-400 sm:inline-block">
                        {item.period}
                      </span>
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-zinc-600 dark:border-white/10 dark:text-zinc-300"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </div>
                  </button>

                  {/* Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 border-t border-black/10 px-5 py-6 dark:border-white/10 md:grid-cols-12 md:px-7">
                          <div className="flex flex-col justify-between gap-5 md:col-span-7">
                            <div>
                              <p className="font-mono-code mb-2 text-xs text-zinc-500 dark:text-zinc-400 sm:hidden">
                                {item.period}
                              </p>
                              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-base">
                                {item.description}
                              </p>

                              {item.highlights.length > 0 && (
                                <ul className="mt-4 space-y-2">
                                  {item.highlights.map((highlight) => (
                                    <li
                                      key={highlight}
                                      className="flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-400 md:text-sm"
                                    >
                                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                                      <span>{highlight}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="font-mono-code rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="md:col-span-5">
                            <JourneyVisualCard item={item} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Link */}
        <div className="mt-10 flex justify-end">
          <Link
            href="/experience"
            className="font-mono-code group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-zinc-800 transition-colors hover:text-black dark:text-zinc-300 dark:hover:text-white md:text-sm"
          >
            <span>{t("View Full Experience", "Lihat Semua Pengalaman")}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Part B: Certifications & Achievements */}
      <div className="mt-28 md:mt-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-6xl px-6 md:px-12"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                <Award className="h-3.5 w-3.5" />
                {t(
                  "Certifications & Achievements",
                  "Sertifikasi & Pencapaian"
                )}
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                {t(
                  "Validating Excellence through Global Standards.",
                  "Memvalidasi Keunggulan melalui Standar Global."
                )}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-base">
                {t(
                  "A collection of my professional certifications in AI, Web Development, and Cloud Engineering from industry leaders.",
                  "Koleksi sertifikasi profesional saya di bidang AI, Pengembangan Web, dan Cloud Engineering dari pemimpin industri."
                )}
              </p>
            </div>

            <Link
              href="/achievements"
              className="font-mono-code inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-black/15 bg-zinc-900 px-5 py-2.5 text-xs font-medium text-white transition-transform hover:scale-[1.02] dark:border-white/15 dark:bg-white dark:text-zinc-950 md:self-end"
            >
              <span>{t("View All Achievements", "Lihat Semua Pencapaian")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* 3-Row Animated Certificate Marquee */}
        <div className="relative mt-14 space-y-5 overflow-hidden py-2">
          {/* Left & Right Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent dark:from-[#050507] md:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent dark:from-[#050507] md:w-32"
          />

          {/* Row 1: Left */}
          <div className="overflow-hidden">
            <div className="animate-marquee-left gap-5 hover:[animation-play-state:paused]">
              {[...row1, ...row1].map((cert, i) => (
                <CertificateCard key={`r1-${cert.id}-${i}`} cert={cert} />
              ))}
            </div>
          </div>

          {/* Row 2: Right */}
          <div className="overflow-hidden">
            <div className="animate-marquee-right gap-5 hover:[animation-play-state:paused]">
              {[...row2, ...row2].map((cert, i) => (
                <CertificateCard key={`r2-${cert.id}-${i}`} cert={cert} />
              ))}
            </div>
          </div>

          {/* Row 3: Left */}
          <div className="overflow-hidden">
            <div className="animate-marquee-left gap-5 hover:[animation-play-state:paused]">
              {[...row3, ...row3].map((cert, i) => (
                <CertificateCard key={`r3-${cert.id}-${i}`} cert={cert} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
