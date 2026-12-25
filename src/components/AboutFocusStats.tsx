"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface StatItem {
  id: string;
  labelEn: string;
  labelId: string;
  target: number;
  decimals: number;
  suffixEn: string;
  suffixId: string;
  href: string;
}

const STATS: StatItem[] = [
  {
    id: "gpa",
    labelEn: "Current GPA",
    labelId: "IPK Saat Ini",
    target: 3.62,
    decimals: 2,
    suffixEn: "/4.0",
    suffixId: "/4.0",
    href: "/resume",
  },
  {
    id: "projects",
    labelEn: "Projects Completed",
    labelId: "Proyek Selesai",
    target: 20,
    decimals: 0,
    suffixEn: "+",
    suffixId: "+",
    href: "/projects",
  },
  {
    id: "experience",
    labelEn: "Professional Exp",
    labelId: "Pengalaman Profesional",
    target: 2,
    decimals: 0,
    suffixEn: " Years",
    suffixId: " Tahun",
    href: "/experience",
  },
  {
    id: "tools",
    labelEn: "Tech & Tools",
    labelId: "Teknologi & Alat",
    target: 34,
    decimals: 0,
    suffixEn: "+",
    suffixId: "+",
    href: "/skills",
  },
];

function AnimatedCounter({
  target,
  decimals,
  suffix,
}: {
  target: number;
  decimals: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState<string>(
    decimals > 0 ? (0).toFixed(decimals) : "0"
  );

  useEffect(() => {
    if (!isInView) return;

    const duration = 1400;
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      setDisplayValue(
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString()
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(
          decimals > 0 ? target.toFixed(decimals) : target.toString()
        );
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

function FourPointStar({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
    </svg>
  );
}

export default function AboutFocusStats() {
  const { t } = useApp();

  const headingLines = [
    t(
      "Data that speaks. AI that reasons.",
      "Data yang berbicara. AI yang bernalar."
    ),
    t("Software that ships.", "Perangkat lunak yang siap rilis."),
    t("Three disciplines, one engineer", "Tiga disiplin, satu insinyur"),
    t("and the numbers behind the work.", "dan angka di balik setiap karya."),
  ];

  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto space-y-28 md:space-y-40"
    >
      {/* BLOCK 1: CORE FOCUS CARD */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="border border-red-900/50 dark:border-red-500/30 relative p-8 md:p-14 bg-zinc-50/40 dark:bg-white/[0.015]"
      >
        {/* 4 Corner Red Square Anchors */}
        <span
          className="absolute -top-1 -left-1 w-2 h-2 bg-red-500"
          aria-hidden="true"
        />
        <span
          className="absolute -top-1 -right-1 w-2 h-2 bg-red-500"
          aria-hidden="true"
        />
        <span
          className="absolute -bottom-1 -left-1 w-2 h-2 bg-red-500"
          aria-hidden="true"
        />
        <span
          className="absolute -bottom-1 -right-1 w-2 h-2 bg-red-500"
          aria-hidden="true"
        />

        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-14">
          <span className="font-mono-code text-xs tracking-[0.22em] uppercase text-red-600 dark:text-red-400">
            {t("CORE FOCUS", "FOKUS UTAMA")}
          </span>
          <span className="font-mono-code text-xs tracking-[0.22em] uppercase text-zinc-500 dark:text-zinc-400">
            {t("AI, DATA & SOFTWARE ENGINEER", "INSINYUR AI, DATA & PERANGKAT LUNAK")}
          </span>
        </div>

        {/* Large Editorial Quote */}
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-zinc-900 dark:text-white mb-12 md:mb-16">
          {t("Applied AI. Scalable Data.", "AI Terapan. Data Skalabel.")}{" "}
          <span className="font-editorial italic font-normal text-zinc-800 dark:text-zinc-100">
            {t("robust software engineering", "rekayasa perangkat lunak tangguh")}
          </span>
          .
        </h2>

        {/* Bottom 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-black/10 dark:border-white/10">
          {/* Col 1 */}
          <div className="space-y-3">
            <p className="text-base md:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
              {t(
                "I build intelligent systems and the",
                "Saya membangun sistem cerdas dan"
              )}{" "}
              <span className="font-editorial italic text-zinc-950 dark:text-white">
                {t("data infrastructure", "infrastruktur data")}
              </span>{" "}
              {t(
                "that makes them reliable at scale.",
                "yang membuatnya andal dalam skala besar."
              )}
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <p className="font-mono-code text-[11px] tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400">
              {t("SCOPE & PLATFORM", "CAKUPAN & PLATFORM")}
            </p>
            <p className="text-sm md:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t(
                "Focusing on predictive models, optimized data processing, and RAG pipelines designed for production environments and measurable performance.",
                "Berfokus pada model prediktif, pemrosesan data teroptimasi, dan pipeline RAG yang dirancang untuk lingkungan produksi dan performa terukur."
              )}
            </p>
            <p className="font-editorial italic text-sm text-red-600 dark:text-red-400 pt-1">
              {t(
                "Bridging labs and live systems.",
                "Menjembatani riset dan sistem produksi."
              )}
            </p>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <p className="font-mono-code text-[11px] tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400">
              {t("INTEGRATION", "INTEGRASI")}
            </p>
            <p className="text-sm md:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t(
                "Beyond models, I architect full-stack ecosystems: secure backends, robust data architectures, and scalable pipelines.",
                "Di luar model, saya merancang ekosistem full-stack: backend aman, arsitektur data tangguh, dan pipeline skalabel."
              )}
            </p>
            <span className="font-signature text-3xl text-zinc-900 dark:text-white block pt-1 select-none">
              Azril
            </span>
          </div>
        </div>
      </motion.div>

      {/* BLOCK 2: PROFESSIONAL STATISTICS & INTRO */}
      <div className="space-y-14">
        {/* Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.03] font-mono-code text-[11px] tracking-[0.2em] uppercase text-zinc-700 dark:text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            {t("PROFESSIONAL STATISTICS", "STATISTIK PROFESIONAL")}
          </span>
        </motion.div>

        {/* Stacked Headings + Right Scroll Cue */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-1.5">
            {headingLines.map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.15] ${
                  index >= 2
                    ? "text-zinc-500 dark:text-zinc-400 font-medium"
                    : "text-zinc-900 dark:text-white"
                }`}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-mono-code text-xs tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400 shrink-0"
          >
            {t("↓ Scroll to Explore", "↓ Gulir untuk Menjelajah")}
          </motion.div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={stat.href}
                className="group relative flex flex-col justify-between p-6 md:p-8 h-44 md:h-48 rounded-xl border border-black/10 dark:border-white/10 bg-zinc-50/70 dark:bg-white/[0.02] hover:bg-zinc-100/90 dark:hover:bg-white/[0.05] hover:border-black/25 dark:hover:border-white/25 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    {t(stat.labelEn, stat.labelId)}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </div>

                <div className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  <AnimatedCounter
                    target={stat.target}
                    decimals={stat.decimals}
                    suffix={t(stat.suffixEn, stat.suffixId)}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* BLOCK 3: ABOUT ME / SHORT STORY TRANSITION */}
      <div className="space-y-12 pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-black/15 dark:border-white/15 font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-700 dark:text-zinc-300">
              {t("About Me", "Tentang Saya")}
            </span>
            <h3 className="font-editorial italic text-3xl md:text-5xl text-zinc-900 dark:text-white">
              {t("My Short Story", "Cerita Singkat Saya")}
            </h3>
          </motion.div>

          {/* Stylized Portrait Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative w-full sm:w-72 rounded-2xl border border-black/10 dark:border-white/15 bg-zinc-100/80 dark:bg-zinc-900/70 p-5 overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 20%, rgba(163, 230, 53, 0.25), transparent 55%)",
              }}
            />
            <div className="relative flex items-center justify-between mb-6">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                {t("Profile", "Profil")}
              </span>
              <span className="w-2 h-2 rounded-full bg-lime-400" />
            </div>
            <div className="relative space-y-1">
              <p className="font-semibold text-base text-zinc-900 dark:text-white">
                Syahril Arfian Almazril
              </p>
              <p className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
                AI & Software Engineer
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bold Horizontal Scrolling Marquee */}
        <div className="relative w-full overflow-hidden border-y border-black/10 dark:border-white/10 py-6">
          <div className="animate-marquee-fast flex items-center gap-8 md:gap-12">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-8 md:gap-12 shrink-0">
                <span className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter uppercase text-zinc-900 dark:text-white">
                  AI ENGINEER
                </span>
                <span className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-lime-300 text-black flex items-center justify-center shrink-0">
                  <FourPointStar className="w-5 h-5 md:w-6 md:h-6" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
