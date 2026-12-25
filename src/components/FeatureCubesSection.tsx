"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useApp } from "@/context/AppContext";

interface Pillar {
  id: string;
  number: string;
  titleEn: string;
  titleId: string;
  descriptionEn: string;
  descriptionId: string;
  skills: string[];
  cubeFaces: [string, string, string, string, string, string];
  accentClass: string;
  glowColor: string;
  borderAccent: string;
}

const PILLARS: Pillar[] = [
  {
    id: "intelligence-systems",
    number: "01",
    titleEn: "Intelligence Systems",
    titleId: "Sistem Cerdas",
    descriptionEn:
      "Specializing in architecting autonomous systems and intelligence-driven platforms. From fine-tuning LLMs and engineering RAG architectures to developing deep learning models for Computer Vision and NLP.",
    descriptionId:
      "Berfokus merancang sistem otonom dan platform berbasis kecerdasan. Mulai dari fine-tuning LLM dan rekayasa arsitektur RAG hingga pengembangan model deep learning untuk Computer Vision dan NLP.",
    skills: [
      "LLM Fine-tuning",
      "RAG Systems",
      "Deep Learning",
      "Computer Vision",
      "MLOps",
      "Data Analytics",
    ],
    cubeFaces: ["AI", "NN", "LLM", "DATA", "VISION", "ML"],
    accentClass: "text-sky-500 dark:text-sky-400",
    glowColor: "rgba(56, 189, 248, 0.18)",
    borderAccent: "border-sky-500/40 dark:border-sky-400/40",
  },
  {
    id: "scalable-systems",
    number: "02",
    titleEn: "Scalable Systems",
    titleId: "Sistem Skalabel",
    descriptionEn:
      "Building the foundation for resilient digital ecosystems. I engineer full-stack solutions with a focus on system architecture, modular design, and high-performance backends using Go, Next.js, and Python.",
    descriptionId:
      "Membangun fondasi ekosistem digital yang tangguh. Saya merekayasa solusi full-stack dengan fokus pada arsitektur sistem, desain modular, dan backend berperforma tinggi menggunakan Go, Next.js, dan Python.",
    skills: [
      "System Architecture",
      "Full-Stack Dev",
      "Docker & K8s",
      "API Design",
      "DevOps",
      "Software Design",
    ],
    cubeFaces: ["BACKEND", "CODE", "CLI", "ARCH", "SECURE", "CI/CD"],
    accentClass: "text-emerald-500 dark:text-emerald-400",
    glowColor: "rgba(52, 211, 153, 0.18)",
    borderAccent: "border-emerald-500/40 dark:border-emerald-400/40",
  },
  {
    id: "strategic-innovation",
    number: "03",
    titleEn: "Strategic Innovation",
    titleId: "Inovasi Strategis",
    descriptionEn:
      "Translating complex technical requirements into impactful business solutions through systemic thinking, strategic leadership, and clear communication within cross-functional teams.",
    descriptionId:
      "Menerjemahkan kebutuhan teknis yang kompleks menjadi solusi bisnis berdampak melalui pemikiran sistemik, kepemimpinan strategis, dan komunikasi yang jelas dalam tim lintas fungsi.",
    skills: [
      "Systemic Thinking",
      "Leadership",
      "Problem Solving",
      "Teamwork",
      "Communication",
      "Research",
    ],
    cubeFaces: ["IDEA", "TEAM", "TALK", "GOAL", "SYSTEM", "LEAD"],
    accentClass: "text-violet-500 dark:text-violet-400",
    glowColor: "rgba(167, 139, 250, 0.18)",
    borderAccent: "border-violet-500/40 dark:border-violet-400/40",
  },
];

const FACE_TRANSFORMS = [
  "rotateY(0deg) translateZ(var(--cube-z))",
  "rotateY(180deg) translateZ(var(--cube-z))",
  "rotateY(90deg) translateZ(var(--cube-z))",
  "rotateY(-90deg) translateZ(var(--cube-z))",
  "rotateX(90deg) translateZ(var(--cube-z))",
  "rotateX(-90deg) translateZ(var(--cube-z))",
];

function InteractiveCube({
  pillar,
  scrollProgress,
}: {
  pillar: Pillar;
  scrollProgress: number;
}) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const mouseOffsetRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    let frameId: number;
    let angle = 0;

    const animate = () => {
      angle += 0.35;
      if (cubeRef.current) {
        const rotX =
          -18 + scrollRef.current * 140 + mouseOffsetRef.current.y * 22;
        const rotY =
          angle + scrollRef.current * 240 + mouseOffsetRef.current.x * 28;
        cubeRef.current.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseOffsetRef.current = { x: nx, y: -ny };
  };

  const handleMouseLeave = () => {
    mouseOffsetRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center w-full h-72 sm:h-80 md:h-96 perspective-1000 cursor-grab active:cursor-grabbing select-none"
    >
      {/* Subtle radial glow behind cube */}
      <div
        className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full blur-3xl transition-colors duration-700 pointer-events-none"
        style={{ backgroundColor: pillar.glowColor }}
      />

      {/* 3D Cube */}
      <div
        ref={cubeRef}
        className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 preserve-3d [--cube-z:88px] sm:[--cube-z:104px] md:[--cube-z:120px]"
      >
        {pillar.cubeFaces.map((label, idx) => (
          <div
            key={`${pillar.id}-${idx}`}
            style={{ transform: FACE_TRANSFORMS[idx] }}
            className={`absolute inset-0 flex items-center justify-center border ${pillar.borderAccent} bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md shadow-[inset_0_0_24px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_0_24px_rgba(255,255,255,0.04)] transition-colors duration-500`}
          >
            {/* Corner ticks */}
            <span className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-zinc-400/60 dark:border-white/30" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-zinc-400/60 dark:border-white/30" />
            <span className="absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l border-zinc-400/60 dark:border-white/30" />
            <span className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-zinc-400/60 dark:border-white/30" />

            <span className="font-mono-code text-lg sm:text-xl md:text-2xl font-bold tracking-[0.2em] text-zinc-900 dark:text-white">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FeatureCubesSection() {
  const { t } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePillar, setActivePillar] = useState<number>(0);
  const [scrollProg, setScrollProg] = useState<number>(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProg(latest);
    if (latest < 0.33) {
      setActivePillar(0);
    } else if (latest < 0.66) {
      setActivePillar(1);
    } else {
      setActivePillar(2);
    }
  });

  const handleSelectPillar = (index: number) => {
    setActivePillar(index);
    setSelectedSkill(null);
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableHeight = containerRef.current.offsetHeight - window.innerHeight;
    if (scrollableHeight <= 0) return;

    const targetProgress = index === 0 ? 0.05 : index === 1 ? 0.5 : 0.9;
    window.scrollTo({
      top: containerTop + scrollableHeight * targetProgress,
      behavior: "smooth",
    });
  };

  const current = PILLARS[activePillar];

  return (
    <section
      ref={containerRef}
      id="features"
      className="relative w-full h-[260vh] md:h-[290vh]"
    >
      <div className="sticky top-0 min-h-screen flex items-center py-20 px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto overflow-hidden">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Pillar Details & Interactive Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Interactive Pillar Tabs + Feature Label */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {PILLARS.map((pillar, idx) => {
                  const isActive = idx === activePillar;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => handleSelectPillar(idx)}
                      className={`px-3.5 py-1.5 rounded-full font-mono-code text-xs tracking-[0.18em] transition-all duration-300 border cursor-pointer ${
                        isActive
                          ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white"
                          : "border-black/15 dark:border-white/15 text-zinc-500 dark:text-zinc-400 hover:border-black/40 dark:hover:border-white/40 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      {pillar.number}
                    </button>
                  );
                })}
              </div>

              <span
                className={`font-mono-code text-xs tracking-[0.22em] uppercase ${current.accentClass}`}
              >
                FEATURE — {current.number}
              </span>
            </div>

            {/* Animated Pillar Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {t(current.titleEn, current.titleId)}
                </h2>

                <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                  {t(current.descriptionEn, current.descriptionId)}
                </p>

                {/* 6 Clickable Skill Pills */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {current.skills.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() =>
                          setSelectedSkill(isSelected ? null : skill)
                        }
                        className={`px-4 py-2 rounded-full font-mono-code text-xs tracking-wide transition-all duration-200 border cursor-pointer ${
                          isSelected
                            ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white shadow-sm"
                            : "border-black/15 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 hover:border-black/40 dark:hover:border-white/40 hover:bg-black/[0.06] dark:hover:bg-white/[0.08]"
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress Bar Indicator */}
            <div className="pt-4">
              <div className="h-[2px] w-full max-w-md bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-zinc-900 dark:bg-white transition-all duration-300"
                  style={{
                    width: `${((activePillar + 1) / PILLARS.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT: 3D Rotating Feature Cube */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <InteractiveCube pillar={current} scrollProgress={scrollProg} />
            <p className="font-mono-code text-[11px] tracking-[0.2em] uppercase text-zinc-400 dark:text-zinc-500 mt-4">
              {t("Interactive 3D Core", "Inti 3D Interaktif")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
