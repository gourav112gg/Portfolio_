"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  Code2,
  Database,
  Layers,
  Rotate3d,
  Sparkles,
} from "lucide-react";

const ROLES = [
  {
    id: "ai",
    title: "AI Developer",
    subtitle: "Building practical intelligent systems",
    tag: "01 / INTELLIGENCE",
    accentHex: "#38bdf8",
    glowClass: "from-sky-400/35 via-sky-500/15 to-transparent",
    ringClass: "border-sky-400/50 bg-sky-500/15 text-sky-600 dark:text-sky-300",
    dotClass: "bg-sky-500",
    chipClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    Icon: Sparkles,
  },
  {
    id: "fullstack",
    title: "Full-Stack Developer",
    subtitle: "From first sketch to live deployment",
    tag: "02 / SYSTEMS",
    accentHex: "#10b981",
    glowClass: "from-emerald-400/35 via-emerald-500/15 to-transparent",
    ringClass:
      "border-emerald-400/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
    dotClass: "bg-emerald-500",
    chipClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    Icon: Code2,
  },
  {
    id: "datascience",
    title: "Data Science Student",
    subtitle: "B.Tech CS (AI & DS) · 9.0/10 CGPA",
    tag: "03 / DATA & ML",
    accentHex: "#a78bfa",
    glowClass: "from-violet-400/35 via-violet-500/15 to-transparent",
    ringClass:
      "border-violet-400/50 bg-violet-500/15 text-violet-600 dark:text-violet-300",
    dotClass: "bg-violet-500",
    chipClass:
      "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
    Icon: Database,
  },
  {
    id: "design",
    title: "Creative Designer",
    subtitle: "Brand strategy & visual interfaces",
    tag: "04 / CRAFT",
    accentHex: "#f59e0b",
    glowClass: "from-amber-400/35 via-amber-500/15 to-transparent",
    ringClass:
      "border-amber-400/50 bg-amber-500/15 text-amber-600 dark:text-amber-300",
    dotClass: "bg-amber-500",
    chipClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    Icon: Layers,
  },
];

const BOX_SIZE = 210;
const HALF = BOX_SIZE / 2;
const FLAP_DEPTH = 92;

interface WallFaceProps {
  transform: string;
  outerClass: string;
  innerClass: string;
  flapClass: string;
  flapAngle: number;
  flapDelay?: number;
  children: React.ReactNode;
}

function WallFace({
  transform,
  outerClass,
  innerClass,
  flapClass,
  flapAngle,
  flapDelay = 0,
  children,
}: WallFaceProps) {
  return (
    <div
      style={{
        width: BOX_SIZE,
        height: BOX_SIZE,
        transform,
        transformStyle: "preserve-3d",
      }}
      className="absolute inset-0"
    >
      {/* Outer Face (visible only from outside) */}
      <div
        style={{ backfaceVisibility: "hidden" }}
        className={`absolute inset-0 border border-zinc-900/20 dark:border-white/20 flex flex-col justify-end gap-4 p-5 ${outerClass}`}
      >
        {children}
      </div>

      {/* Inner Wall Lining (visible only from inside, zero reversed text) */}
      <div
        style={{
          transform: "rotateY(180deg)",
          backfaceVisibility: "hidden",
        }}
        className={`absolute inset-0 border border-zinc-900/10 dark:border-white/10 ${innerClass}`}
      />

      {/* Hinged 3D Top Flap (swings outward around its bottom edge) */}
      <motion.div
        animate={{ rotateX: flapAngle }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 18,
          delay: flapDelay,
        }}
        style={{
          width: BOX_SIZE,
          height: FLAP_DEPTH,
          top: -FLAP_DEPTH,
          left: 0,
          transformOrigin: "bottom center",
          transformStyle: "preserve-3d",
        }}
        className={`absolute border border-zinc-900/20 dark:border-white/20 shadow-md ${flapClass}`}
      />
    </div>
  );
}

export default function ArchitectingBox() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const dragStartRef = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
  const movedRef = useRef(false);

  // Smooth spring-driven 3D camera angles (isometric default)
  const rawRotateX = useMotionValue(-26);
  const rawRotateY = useMotionValue(-38);
  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 20, mass: 0.7 });
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 20, mass: 0.7 });

  // Gentle auto-cycle when idle
  useEffect(() => {
    if (isHovered || isDragging) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ROLES.length);
      setIsOpen(true);
    }, 3600);
    return () => clearInterval(id);
  }, [isHovered, isDragging]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isDragging && dragStartRef.current) {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
          movedRef.current = true;
        }
        const nextY = dragStartRef.current.ry + dx * 0.55;
        const nextX = Math.max(
          -72,
          Math.min(18, dragStartRef.current.rx - dy * 0.45)
        );
        rawRotateX.set(nextX);
        rawRotateY.set(nextY);
        return;
      }

      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawRotateX.set(-26 - ny * 18);
      rawRotateY.set(-38 + nx * 36);
    },
    [isDragging, rawRotateX, rawRotateY]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      movedRef.current = false;
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        rx: rawRotateX.get(),
        ry: rawRotateY.get(),
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [rawRotateX, rawRotateY]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      setIsDragging(false);
      dragStartRef.current = null;
      if (!movedRef.current) {
        // Click pops next role with a crisp flap pulse
        setIsOpen(false);
        setTimeout(() => {
          setActiveIdx((prev) => (prev + 1) % ROLES.length);
          setIsOpen(true);
        }, 180);
      }
    },
    []
  );

  const handlePointerLeave = useCallback(() => {
    if (!isDragging) {
      setIsHovered(false);
    }
  }, [isDragging]);

  const role = ROLES[activeIdx];
  const Icon = role.Icon;
  // Positive rotateX tilts top flaps inward to close; negative swings them outward in true 3D
  const flapAngle = isOpen ? (isHovered ? -132 : -114) : 90;

  return (
    <div className="relative min-h-[105vh] flex flex-col items-center justify-center overflow-hidden px-6 py-24 md:py-32 gap-8 md:gap-10">
      {/* Subtle Ambient Radial Spotlight tied to Active Role */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(circle at 50% 58%, ${role.accentHex}22 0%, transparent 56%)`,
        }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Heading ABOVE the Box */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center select-none pointer-events-none"
      >
        <h4 className="text-4xl md:text-6xl lg:text-[6.5rem] font-black tracking-[-0.05em] leading-[0.9] uppercase text-zinc-950 dark:text-white">
          ARCHITECTING
          <span className="block italic font-editorial font-light lowercase tracking-normal mt-1 text-zinc-700 dark:text-zinc-200">
            digital reality
          </span>
        </h4>
      </motion.div>

      {/* Interactive 3D Stage */}
      <div
        ref={stageRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 1300, touchAction: "none" }}
        className={`relative z-20 w-full max-w-[680px] h-[390px] sm:h-[430px] flex items-center justify-center select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        aria-label="Interactive 3D Role Box — drag to rotate or click to reveal next role"
      >
        {/* Emerging Role Card (Floats cleanly above the open 3D cavity) */}
        <div className="pointer-events-none absolute inset-x-0 top-2 sm:top-4 flex justify-center z-30">
          <AnimatePresence mode="wait">
            {isOpen && (
              <motion.div
                key={role.id}
                initial={{ y: 118, scale: 0.78, opacity: 0, rotateX: -18 }}
                animate={{
                  y: isHovered ? -6 : 6,
                  scale: isHovered ? 1.05 : 1,
                  opacity: 1,
                  rotateX: 0,
                }}
                exit={{ y: 92, scale: 0.8, opacity: 0, rotateX: 12 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 22,
                }}
                className="relative w-[290px] sm:w-[320px] rounded-2xl p-4 bg-white/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.18)] dark:shadow-[0_24px_65px_rgba(0,0,0,0.75)] backdrop-blur-xl flex items-center gap-3.5"
              >
                {/* Accent Top Hairline */}
                <span
                  className="pointer-events-none absolute inset-x-5 top-0 h-[2px] rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${role.accentHex}, transparent)`,
                  }}
                />
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${role.ringClass}`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono-code text-[9px] uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                    {role.tag}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white leading-tight truncate mt-0.5">
                    {role.title}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                    {role.subtitle}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Soft Radial Glow Halo behind the Floating Card (no hard cutoff over box rim) */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: isOpen ? (isHovered ? 0.9 : 0.65) : 0,
            scale: isOpen ? (isHovered ? 1.12 : 1) : 0.5,
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pointer-events-none absolute top-[68px] sm:top-[84px] w-[260px] h-[160px] rounded-full blur-3xl z-0"
          style={{
            background: `radial-gradient(ellipse at center, ${role.accentHex}44 0%, transparent 72%)`,
          }}
        />

        {/* Grounded 3D Contact Shadow */}
        <motion.div
          aria-hidden="true"
          animate={{
            scale: isHovered ? 1.08 : 0.96,
            opacity: isOpen ? 0.45 : 0.6,
          }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute bottom-5 sm:bottom-8 w-[240px] h-[56px] rounded-full bg-zinc-950/35 dark:bg-black/80 blur-2xl"
        />

        {/* True 6-Face + 4-Hinged-Flap CSS 3D Box */}
        <motion.div
          style={{
            width: BOX_SIZE,
            height: BOX_SIZE,
            transformStyle: "preserve-3d",
            rotateX,
            rotateY,
            y: 54,
          }}
          animate={{
            translateY: isHovered ? -8 : 0,
          }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative"
        >
          {/* BOTTOM FACE (Inside Floor with Glowing Core) */}
          <div
            style={{
              width: BOX_SIZE,
              height: BOX_SIZE,
              transform: `rotateX(-90deg) translateZ(${HALF}px)`,
            }}
            className="absolute inset-0 border border-zinc-900/20 dark:border-white/20 bg-zinc-300 dark:bg-zinc-950 flex items-center justify-center shadow-inner"
          >
            <motion.div
              animate={{
                opacity: isOpen ? 0.9 : 0.2,
                boxShadow: `0 0 60px 24px ${role.accentHex}`,
              }}
              transition={{ duration: 0.5 }}
              className="w-24 h-24 rounded-full"
              style={{ backgroundColor: role.accentHex }}
            />
          </div>

          {/* FRONT FACE */}
          <WallFace
            transform={`translateZ(${HALF}px)`}
            outerClass="bg-gradient-to-br from-white via-zinc-100 to-zinc-200 dark:from-zinc-800 dark:via-zinc-900 dark:to-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
            innerClass="bg-gradient-to-b from-zinc-200 to-zinc-300 dark:from-zinc-900 dark:to-zinc-950"
            flapClass="bg-gradient-to-t from-zinc-200 to-white dark:from-zinc-900 dark:to-zinc-700"
            flapAngle={flapAngle}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[10px] tracking-[0.22em] uppercase text-zinc-600 dark:text-zinc-300">
                GG / 04
              </span>
              <span
                className={`h-2 w-2 rounded-full ${role.dotClass} shadow-[0_0_10px_currentColor]`}
              />
            </div>
            <div>
              <p className="font-mono-code text-[9px] tracking-[0.24em] uppercase text-zinc-500 dark:text-zinc-400">
                DISCIPLINE
              </p>
              <p className="text-lg font-black tracking-tight text-zinc-900 dark:text-white leading-tight mt-0.5 uppercase">
                {role.title.split(" ")[0]}
              </p>
            </div>
          </WallFace>

          {/* BACK FACE */}
          <WallFace
            transform={`rotateY(180deg) translateZ(${HALF}px)`}
            outerClass="bg-gradient-to-br from-zinc-200 via-zinc-300 to-zinc-400 dark:from-zinc-900 dark:via-zinc-950 dark:to-black"
            innerClass="bg-gradient-to-b from-zinc-300 to-zinc-400 dark:from-zinc-950 dark:to-black"
            flapClass="bg-gradient-to-t from-zinc-300 to-zinc-100 dark:from-zinc-900 dark:to-zinc-800"
            flapAngle={flapAngle}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[10px] tracking-[0.22em] uppercase text-zinc-700 dark:text-zinc-300">
                CORE
              </span>
              <span className={`h-2 w-2 rounded-full ${role.dotClass}`} />
            </div>
            <p className="font-mono-code text-[10px] tracking-[0.24em] uppercase text-zinc-700 dark:text-zinc-300">
              AI · DATA · WEB
            </p>
          </WallFace>

          {/* RIGHT FACE */}
          <WallFace
            transform={`rotateY(90deg) translateZ(${HALF}px)`}
            outerClass="bg-gradient-to-bl from-zinc-100 via-zinc-200 to-zinc-300 dark:from-zinc-800 dark:via-zinc-900 dark:to-zinc-950"
            innerClass="bg-gradient-to-b from-zinc-200 to-zinc-300 dark:from-zinc-900 dark:to-zinc-950"
            flapClass="bg-gradient-to-t from-zinc-200 to-zinc-50 dark:from-zinc-900 dark:to-zinc-800"
            flapAngle={flapAngle * 0.94}
            flapDelay={0.03}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[10px] tracking-[0.22em] uppercase text-zinc-600 dark:text-zinc-300">
                2026
              </span>
              <span className={`h-2 w-2 rounded-full ${role.dotClass}`} />
            </div>
            <div>
              <p className="font-mono-code text-[9px] tracking-[0.24em] uppercase text-zinc-500 dark:text-zinc-400">
                BUILD
              </p>
              <p className="text-lg font-black tracking-tight text-zinc-900 dark:text-white leading-tight mt-0.5 uppercase">
                SHIP
              </p>
            </div>
          </WallFace>

          {/* LEFT FACE */}
          <WallFace
            transform={`rotateY(-90deg) translateZ(${HALF}px)`}
            outerClass="bg-gradient-to-br from-zinc-200 via-zinc-300 to-zinc-300 dark:from-zinc-800 dark:via-zinc-900 dark:to-black"
            innerClass="bg-gradient-to-b from-zinc-300 to-zinc-400 dark:from-zinc-900 dark:to-black"
            flapClass="bg-gradient-to-t from-zinc-300 to-zinc-100 dark:from-zinc-900 dark:to-zinc-800"
            flapAngle={flapAngle * 0.94}
            flapDelay={0.03}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[10px] tracking-[0.22em] uppercase text-zinc-700 dark:text-zinc-300">
                CGC
              </span>
              <span className={`h-2 w-2 rounded-full ${role.dotClass}`} />
            </div>
            <div>
              <p className="font-mono-code text-[9px] tracking-[0.24em] uppercase text-zinc-600 dark:text-zinc-400">
                CRAFT
              </p>
              <p className="text-lg font-black tracking-tight text-zinc-900 dark:text-white leading-tight mt-0.5 uppercase">
                SCALE
              </p>
            </div>
          </WallFace>
        </motion.div>
      </div>

      {/* Interactive Role Selector Pills + Hint */}
      <div className="relative z-20 flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {ROLES.map((item, idx) => {
            const active = idx === activeIdx;
            const ItemIcon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setTimeout(() => {
                    setActiveIdx(idx);
                    setIsOpen(true);
                  }, 150);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? item.chipClass + " shadow-sm scale-[1.03]"
                    : "border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-white/25 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                <ItemIcon className="w-3.5 h-3.5" />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-2 font-mono-code text-[10px] uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-500">
          <Rotate3d className="w-3.5 h-3.5" />
          Drag to rotate · Click box to reveal next
        </p>
      </div>
    </div>
  );
}
