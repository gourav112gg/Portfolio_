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
  Code2,
  Cpu,
  Crown,
  Database,
  Eye,
  GitBranch,
  Layers,
  Lightbulb,
  MessageSquare,
  Server,
  Shield,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import { useContent } from "@/context/ContentContext";
import type { FeatureCubeItem } from "@/lib/cms-types";

const FACE_COLORS = [
  "#ef4444",
  "#3b82f6",
  "#eab308",
  "#22c55e",
  "#a855f7",
  "#f97316",
];

const FACE_ICONS = [
  [Brain, Cpu, Sparkles, Database, Eye, TrendingUp],
  [Server, Code2, Terminal, Layers, Shield, GitBranch],
  [Lightbulb, Users, MessageSquare, Target, Workflow, Crown],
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
  cubeIndex,
  scrollProgress,
}: {
  feature: FeatureCubeItem;
  cubeIndex: number;
  scrollProgress: number;
}) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);

  // Smooth damped hover + persistent drag rotation (never snaps on mouse leave)
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const idleAngleRef = useRef(0);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    let frameId: number;

    const tick = () => {
      // Smoothly damp hover tilt (gentle easing instead of instant snap)
      currentTiltRef.current.x +=
        (targetTiltRef.current.x - currentTiltRef.current.x) * 0.05;
      currentTiltRef.current.y +=
        (targetTiltRef.current.y - currentTiltRef.current.y) * 0.05;

      if (!isDraggingRef.current) {
        // Carry gentle drag inertia and persist the user's rotated angle
        dragOffsetRef.current.x += velocityRef.current.x;
        dragOffsetRef.current.y += velocityRef.current.y;
        velocityRef.current.x *= 0.94;
        velocityRef.current.y *= 0.94;

        // Slow continuous idle rotation
        idleAngleRef.current += 0.25;
      }

      if (cubeRef.current) {
        const rotX =
          -20 +
          scrollRef.current * 140 +
          dragOffsetRef.current.x +
          currentTiltRef.current.y * 18;
        const rotY =
          idleAngleRef.current +
          scrollRef.current * 220 +
          dragOffsetRef.current.y +
          currentTiltRef.current.x * 22;
        cubeRef.current.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    velocityRef.current = { x: 0, y: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      dragOffsetRef.current.y += dx * 0.65;
      dragOffsetRef.current.x -= dy * 0.65;
      velocityRef.current = { x: -dy * 0.18, y: dx * 0.18 };
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetTiltRef.current = { x: nx, y: -ny };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerLeave = () => {
    if (!isDraggingRef.current) {
      // Gently glide back over time instead of resetting instantly
      targetTiltRef.current = { x: 0, y: 0 };
    }
  };

  const iconSet = FACE_ICONS[cubeIndex % FACE_ICONS.length];

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1500px", touchAction: "none" }}
      className="relative flex flex-col items-center justify-center w-full h-80 sm:h-96 cursor-grab active:cursor-grabbing select-none"
    >
      <div className="scale-[1.7] sm:scale-[2.0] flex items-center justify-center">
        <div ref={cubeRef} className="relative w-[110px] h-[110px] preserve-3d">
          {feature.faceLabels.slice(0, 6).map((label, idx) => {
            const Icon = iconSet[idx % iconSet.length];
            const bg = FACE_COLORS[(idx + cubeIndex) % FACE_COLORS.length];
            return (
              <div
                key={`${feature.id}-${idx}`}
                style={{
                  transform: FACE_TRANSFORMS[idx],
                  backgroundColor: bg,
                  boxShadow: "12px 12px 0px #000000",
                  backfaceVisibility: "visible",
                }}
                className="absolute inset-0 border-[5px] border-black flex flex-col items-center justify-center gap-1.5 overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute w-[150%] h-[20px] bg-black opacity-20 -rotate-45 -translate-y-8"
                  aria-hidden="true"
                />
                <Icon className="relative z-10 w-10 h-10 text-black stroke-[2.25]" />
                <span
                  style={{ fontFamily: "'Arial Black', Impact, sans-serif" }}
                  className="relative z-10 bg-black text-white px-2 py-0.5 text-[10px] font-black uppercase rounded-sm tracking-wider"
                >
                  {label}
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
  const { content } = useContent();
  const features = content.featureCubes;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProg, setScrollProg] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProg(latest);
    if (features.length === 0) return;
    const nextIdx = Math.min(
      features.length - 1,
      Math.max(0, Math.floor(latest * features.length))
    );
    setActiveIdx(nextIdx);
  });

  if (features.length === 0) return null;

  const safeIdx = Math.min(activeIdx, features.length - 1);
  const feature = features[safeIdx];
  const cubeIsLeft = feature.cubeSide === "left";

  return (
    <section
      ref={containerRef}
      id="features"
      style={{ height: `${Math.max(1, features.length) * 200}vh` }}
      className="relative z-10 w-full bg-white dark:bg-[#050507]"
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
              <motion.div
                initial={{ y: cubeIsLeft ? "-35vh" : "35vh", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: cubeIsLeft ? "35vh" : "-35vh", opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`flex items-center justify-center py-8 ${
                  cubeIsLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <BrutalistCube
                  feature={feature}
                  cubeIndex={safeIdx}
                  scrollProgress={scrollProg}
                />
              </motion.div>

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
                  {feature.title}
                </h3>

                <p className="text-lg sm:text-xl leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {feature.description}
                </p>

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
