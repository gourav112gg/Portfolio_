"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import { CertificateItem, ExperienceItem } from "@/data/portfolio";
import { useContent } from "@/context/ContentContext";

function CertMasonryCard({ cert }: { cert: CertificateItem }) {
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0d0d12] p-4 space-y-3 shadow-sm">
      {cert.image ? (
        <div className="relative h-40 w-full overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-white">
          <img
            src={cert.image}
            alt={cert.title}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
        </div>
      ) : (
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
      )}

      <div className="space-y-1.5">
        <h4 className="font-semibold text-sm sm:text-base text-zinc-950 dark:text-white leading-snug">
          {cert.title}
        </h4>
        <div className="flex items-center justify-between font-mono-code text-[10px] text-zinc-500 dark:text-zinc-400 pt-1">
          <span className="truncate">{cert.credentialId} · {cert.date}</span>
          <Award className="w-3.5 h-3.5 shrink-0 ml-2" style={{ color: cert.accent }} />
        </div>
      </div>
    </div>
  );
}

function JourneyTimeline({ journeyItems }: { journeyItems: ExperienceItem[] }) {
  const journeyRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  // Smooth horizontal scrub matching original 3256px track feel
  const timelineX = useTransform(
    scrollYProgress,
    [0.05, 0.92],
    ["14vw", "-175vw"]
  );
  const lineWidth = useTransform(
    scrollYProgress,
    [0.05, 0.92],
    ["10%", "100%"]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (journeyItems.length === 0) return;
    const normalized = Math.max(0, Math.min(0.999, (latest - 0.05) / 0.87));
    const idx = Math.floor(normalized * journeyItems.length);
    setActiveIdx(idx);
  });

  return (
    <div ref={journeyRef} className="relative h-[400vh] w-full">
      {/* Header scrolls above the pinned viewport */}
      <div className="relative z-10 px-6 md:px-14 pt-12 md:pt-20 pb-8 max-w-[1600px] mx-auto">
        <h2 className="text-[clamp(2rem,8vw,4.5rem)] font-black tracking-tight bg-gradient-to-r from-zinc-950 to-zinc-500 dark:from-white dark:to-neutral-500 bg-clip-text text-transparent">
          Professional Journey
        </h2>
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden z-20 flex items-center">
        {/* Masked Horizontal Center Line + Gradient Progress Bar */}
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-zinc-200 dark:bg-white/15"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <motion.div
            style={{ width: lineWidth }}
            className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-transparent"
          />
        </div>

        {/* Scrubbed Horizontal Nodes Track */}
        <motion.div
          style={{ x: timelineX }}
          className="flex flex-row items-center px-8 md:px-32 w-max gap-12 md:gap-24 absolute left-0 top-1/2 -translate-y-1/2"
        >
          {journeyItems.map((item, idx) => {
            const isBelow = idx % 2 === 0;
            const isActive = hoveredIdx === idx || (hoveredIdx === null && activeIdx === idx);

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative w-[320px] md:w-[420px] shrink-0 h-0 group cursor-pointer"
              >
                {/* Centered Circular Node on the Line */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white dark:bg-[#050507] flex items-center justify-center">
                  <div
                    className={`h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? "scale-125 bg-zinc-950 border-zinc-950 dark:bg-white dark:border-white shadow-[0_0_20px_rgba(255,255,255,0.45)]"
                        : "bg-transparent border-zinc-400 dark:border-white/35"
                    }`}
                  />
                </div>

                {/* Date Pill on the Opposite Side of the Line */}
                <div
                  className={`absolute left-14 transition-all duration-500 ${
                    isBelow ? "bottom-6" : "top-6"
                  } ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-2 pointer-events-none"
                  }`}
                >
                  <span className="inline-block font-mono-code text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-md border border-zinc-200 dark:border-white/15 bg-white/90 dark:bg-neutral-900/90 text-zinc-700 dark:text-zinc-300 shadow-sm whitespace-nowrap">
                    {item.period}
                  </span>
                </div>

                {/* Bare Title When Inactive */}
                <div
                  className={`absolute left-14 transition-all duration-500 ${
                    isBelow ? "top-6" : "bottom-6"
                  } ${
                    isActive
                      ? "opacity-0 translate-x-2 pointer-events-none"
                      : "opacity-100 translate-x-0"
                  }`}
                >
                  <h3 className="text-xl md:text-2xl font-bold text-zinc-800 dark:text-zinc-200 whitespace-nowrap">
                    {item.role}
                  </h3>
                </div>

                {/* Expanded Glass Card When Active / Hovered */}
                <div
                  className={`absolute left-14 w-[310px] md:w-[390px] transition-all duration-500 ease-out ${
                    isBelow ? "top-6" : "bottom-6"
                  } ${
                    isActive
                      ? "opacity-100 scale-100 pointer-events-auto"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
                >
                  <div className="p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-white/15 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md shadow-2xl space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-zinc-950 dark:text-white leading-snug">
                          {item.role}
                        </h3>
                        <h4 className="text-xs font-mono-code uppercase tracking-wider text-sky-600 dark:text-sky-400 mt-0.5">
                          {item.organization}
                        </h4>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                    <div
                      className={`h-20 w-full rounded-xl border border-black/5 dark:border-white/10 bg-gradient-to-br ${item.imageGradient} flex items-end p-3`}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-black/50 backdrop-blur-sm px-2.5 py-0.5 font-mono-code text-[10px] text-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* End Slot: Circular Node + ArrowUpRight Button to /experience */}
          <div className="relative w-[180px] shrink-0 h-0 flex items-center">
            <Link
              href="/experience"
              aria-label="View Full Experience"
              className="group absolute left-0 top-1/2 -translate-y-1/2 z-20 flex items-center gap-4 bg-white dark:bg-[#050507] pr-6 rounded-full"
            >
              <span className="w-12 h-12 rounded-full border border-zinc-300 dark:border-white/25 bg-zinc-950 text-white dark:bg-white dark:text-black flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                <ArrowUpRight className="w-5 h-5" />
              </span>
              <span className="font-mono-code text-xs uppercase tracking-widest text-zinc-700 dark:text-zinc-300 whitespace-nowrap group-hover:text-black dark:group-hover:text-white">
                View All
              </span>
            </Link>
          </div>
        </motion.div>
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
  const { content } = useContent();

  const journeyItems = content.experiences.filter((e) => e.category === "Journey");
  const certItems = content.certificates.filter(
    (c) => c.type === "certification" || c.type === "award"
  );
  const col1 = certItems.filter((_, i) => i % 3 === 0);
  const col2 = certItems.filter((_, i) => i % 3 === 1);
  const col3 = certItems.filter((_, i) => i % 3 === 2);

  if (!showJourney && !showCertifications) return null;

  return (
    <div
      id="journey-and-certs"
      className="-mt-[40vh] relative z-20 bg-white dark:bg-[#050507] rounded-t-[40px] md:rounded-t-[64px] pt-16 md:pt-24 shadow-[0_-30px_80px_rgba(0,0,0,0.65)]"
    >
      {showJourney && <JourneyTimeline journeyItems={journeyItems} />}

      {showCertifications && (
        <div className="max-w-7xl mx-auto px-6 md:px-14 pt-20 pb-20 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-5">
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
              CERTIFICATIONS &amp; ACHIEVEMENTS
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight">
              Validating{" "}
              <span className="bg-gradient-to-r from-zinc-950 via-zinc-500 to-zinc-800 dark:from-white dark:via-zinc-300 dark:to-zinc-500 bg-clip-text text-transparent font-editorial italic font-normal">
                Excellence
              </span>{" "}
              through Global Standards.
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              A collection of my professional certifications in AI, Web Development, and Cloud Engineering from industry leaders.
            </p>
            <div className="pt-2">
              <Link
                href="/achievements"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-black px-6 py-3 font-mono-code text-xs font-semibold uppercase tracking-wider hover:scale-[1.03] transition-transform"
              >
                <span>View All Achievements</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 h-[540px] overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 p-4 sm:p-6 bg-zinc-50/40 dark:bg-white/[0.015]">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white dark:from-[#050507] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white dark:from-[#050507] to-transparent z-10" />

            <motion.div
              animate={{ y: ["0%", "-50%"] }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="flex flex-col gap-5"
            >
              {[...col1, ...col1].map((cert, i) => (
                <CertMasonryCard key={`c1-${cert.id}-${i}`} cert={cert} />
              ))}
            </motion.div>

            <motion.div
              animate={{ y: ["-50%", "0%"] }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="hidden md:flex flex-col gap-5"
            >
              {[...col2, ...col2].map((cert, i) => (
                <CertMasonryCard key={`c2-${cert.id}-${i}`} cert={cert} />
              ))}
            </motion.div>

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
