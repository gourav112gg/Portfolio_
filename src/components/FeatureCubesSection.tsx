"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import {
  Brain,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  Lightbulb,
  MessageSquare,
  Shield,
  Sparkles,
  Terminal,
  TrendingUp,
  Users,
  Code2,
  Target,
  Crown,
  Server,
  Workflow,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

interface CubeFaceSpec {
  label: string;
  bg: string;
  Icon: React.ComponentType<{ className?: string }>;
}

interface FeatureSpec {
  id: string;
  number: string;
  titleEn: string;
  titleId: string;
  descriptionEn: string;
  descriptionId: string;
  skills: string[];
  wipeColor: string;
  cubeSide: "left" | "right";
  faces: [
    CubeFaceSpec,
    CubeFaceSpec,
    CubeFaceSpec,
    CubeFaceSpec,
    CubeFaceSpec,
    CubeFaceSpec,
  ];
}

const FEATURES: FeatureSpec[] = [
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
    wipeColor: "bg-emerald-500",
    cubeSide: "left",
    faces: [
      { label: "AI", bg: "#ef4444", Icon: Brain },
      { label: "NN", bg: "#3b82f6", Icon: Cpu },
      { label: "LLM", bg: "#eab308", Icon: Sparkles },
      { label: "DATA", bg: "#22c55e", Icon: Database },
      { label: "VISION", bg: "#a855f7", Icon: Eye },
      { label: "ML", bg: "#f97316", Icon: TrendingUp },
    ],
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
    wipeColor: "bg-sky-500",
    cubeSide: "right",
    faces: [
      { label: "BACKEND", bg: "#3b82f6", Icon: Server },
      { label: "CODE", bg: "#eab308", Icon: Code2 },
      { label: "CLI", bg: "#22c55e", Icon: Terminal },
      { label: "ARCH", bg: "#ef4444", Icon: Layers },
      { label: "SECURE", bg: "#8b5cf6", Icon: Shield },
      { label: "CI/CD", bg: "#06b6d4", Icon: GitBranch },
    ],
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
    wipeColor: "bg-amber-500",
    cubeSide: "left",
    faces: [
      { label: "IDEA", bg: "#eab308", Icon: Lightbulb },
      { label: "TEAM", bg: "#3b82f6", Icon: Users },
      { label: "TALK", bg: "#22c55e", Icon: MessageSquare },
      { label: "GOAL", bg: "#ef4444", Icon: Target },
      { label: "SYSTEM", bg: "#a855f7", Icon: Workflow },
      { label: "LEAD", bg: "#f97316", Icon: Crown },
    ],
  },
];

const FACE_TRANSFORMS = [
  "rotateY(0deg) translateZ(55px)",
  "rotateY(180deg) translateZ(55px)",
  "rotateY(90deg) translateZ(55px)",
  "rotateY(-90deg) translateZ(55px)",
  "rotateX(90deg) translateZ(55px)",
  "rotateX(-90deg) translateZ(55px)",
];

function BrutalistCube({
  feature,
  scrollProgress,
}: {
  feature: FeatureSpec;
  scrollProgress: number;
}) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    let frameId: number;
    let angle = 0;

    const tick = () => {
      angle += 0.4;
      if (cubeRef.current) {
        const rotX = -20 + scrollRef.current * 180 + mouseRef.current.y * 25;
        const rotY = angle + scrollRef.current * 280 + mouseRef.current.x * 30;
        cubeRef.current.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseRef.current = { x: nx, y: -ny };
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseRef.current = { x: 0, y: 0 };
      }}
      style={{ perspective: "1500px" }}
      className="relative flex items-center justify-center w-full h-80 sm:h-96 cursor-grab active:cursor-grabbing select-none"
    >
      <div className="scale-[1.7] sm:scale-[2.0] flex items-center justify-center">
        <div
          ref={cubeRef}
          className="relative w-[110px] h-[110px] preserve-3d"
        >
          {feature.faces.map((face, idx) => {
            const Icon = face.Icon;
            return (
              <div
                key={`${feature.id}-${face.label}`}
                style={{
                  transform: FACE_TRANSFORMS[idx],
                  backgroundColor: face.bg,
                  boxShadow: "12px 12px 0px #000000",
                  backfaceVisibility: "visible",
                }}
                className="absolute inset-0 border-[5px] border-black flex flex-col items-center justify-center gap-1.5 overflow-hidden"
              >
                {/* Diagonal neo-pop black stripe */}
                <div
                  className="pointer-events-none absolute w-[150%] h-[20px] bg-black opacity-20 -rotate-45 -translate-y-8"
                  aria-hidden="true"
                />
                <Icon className="relative z-10 w-10 h-10 text-black stroke-[2.25]" />
                <span
                  style={{ fontFamily: "'Arial Black', Impact, sans-serif" }}
                  className="relative z-10 bg-black text-white px-2 py-0.5 text-[10px] font-black uppercase rounded-sm tracking-wider"
                >
                  {face.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function FeatureCubesSection() {
  const { t } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProg, setScrollProg] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProg(latest);
    if (latest < 0.33) {
      setActiveIdx(0);
    } else if (latest < 0.66) {
      setActiveIdx(1);
    } else {
      setActiveIdx(2);
    }
  });

  const feature = FEATURES[activeIdx];
  const cubeIsLeft = feature.cubeSide === "left";

  return (
    <section
      ref={containerRef}
      id="features"
      className="relative z-10 w-full h-[600vh] bg-white dark:bg-[#050507]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-4 sm:px-8 md:px-14">
        <div className="w-full max-w-[1600px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={feature.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              {/* CUBE HALF — slides vertically */}
              <motion.div
                initial={{ y: cubeIsLeft ? "-35vh" : "35vh", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: cubeIsLeft ? "35vh" : "-35vh", opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`flex items-center justify-center py-8 ${
                  cubeIsLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <BrutalistCube feature={feature} scrollProgress={scrollProg} />
              </motion.div>

              {/* TEXT HALF — slides opposite direction */}
              <motion.div
                initial={{ y: cubeIsLeft ? "35vh" : "-35vh", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: cubeIsLeft ? "-35vh" : "35vh", opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`bg-zinc-50/70 dark:bg-black/80 border border-zinc-200 dark:border-white/10 rounded-3xl p-8 sm:p-12 space-y-6 ${
                  cubeIsLeft ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
                    FEATURE — {feature.number}
                  </span>
                  <div className="h-px flex-1 bg-zinc-200 dark:bg-white/15" />
                </div>

                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tighter text-zinc-950 dark:text-white transition-transform duration-300 hover:translate-x-4">
                  {t(feature.titleEn, feature.titleId)}
                </h3>

                <p className="text-lg sm:text-xl leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {t(feature.descriptionEn, feature.descriptionId)}
                </p>

                {/* 6 Rectangular Skill Badges with Bottom-Up Colored Fill Wipe */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {feature.skills.map((skill) => (
                    <div
                      key={skill}
                      className="group/badge relative overflow-hidden rounded-xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-white/[0.03] px-4 py-3 text-center cursor-default"
                    >
                      <span
                        className={`absolute inset-0 translate-y-[101%] group-hover/badge:translate-y-0 transition-transform duration-300 ease-out ${feature.wipeColor}`}
                        aria-hidden="true"
                      />
                      <span className="relative z-10 font-mono-code text-xs font-medium text-zinc-800 dark:text-zinc-200 group-hover/badge:text-black transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
