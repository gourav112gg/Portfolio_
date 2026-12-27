"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Eye,
  FileCode2,
  Flame,
  Globe,
  Layers,
  Network,
  Orbit,
  Terminal,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

interface SkillNode {
  id: string;
  name: string;
  short: string;
  category: string;
  color: string;
  icon: LucideIcon;
  // Base normalized coordinates around center (-1..1)
  bx: number;
  by: number;
  // Orbit config
  ring: "inner" | "outer";
  angleDeg: number;
  phase: number;
}

const SKILL_NODES: SkillNode[] = [
  {
    id: "python",
    name: "Python",
    short: "PY",
    category: "Language & AI Core",
    color: "#3b82f6",
    icon: Terminal,
    bx: 0.78,
    by: -0.02,
    ring: "outer",
    angleDeg: 0,
    phase: 0,
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    short: "TF",
    category: "Deep Learning",
    color: "#f97316",
    icon: Brain,
    bx: 0.34,
    by: -0.82,
    ring: "outer",
    angleDeg: 288,
    phase: 0.9,
  },
  {
    id: "pandas",
    name: "Pandas",
    short: "PD",
    category: "Data Analytics",
    color: "#8b5cf6",
    icon: TrendingUp,
    bx: -0.22,
    by: -0.76,
    ring: "inner",
    angleDeg: 252,
    phase: 1.7,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    short: "PG",
    category: "Relational DB",
    color: "#0ea5e9",
    icon: Database,
    bx: 0.56,
    by: -0.44,
    ring: "inner",
    angleDeg: 324,
    phase: 2.3,
  },
  {
    id: "nodejs",
    name: "Node.js",
    short: "NJ",
    category: "Backend Runtime",
    color: "#22c55e",
    icon: Cpu,
    bx: -0.72,
    by: -0.46,
    ring: "outer",
    angleDeg: 216,
    phase: 3.1,
  },
  {
    id: "typescript",
    name: "TypeScript",
    short: "TS",
    category: "Typed Web Stack",
    color: "#2563eb",
    icon: FileCode2,
    bx: -0.78,
    by: 0.08,
    ring: "inner",
    angleDeg: 180,
    phase: 3.9,
  },
  {
    id: "pytorch",
    name: "PyTorch",
    short: "PT",
    category: "Vision & Neural Nets",
    color: "#ef4444",
    icon: Flame,
    bx: -0.62,
    by: 0.62,
    ring: "outer",
    angleDeg: 144,
    phase: 4.6,
  },
  {
    id: "opencv",
    name: "OpenCV",
    short: "CV",
    category: "Computer Vision",
    color: "#7c3aed",
    icon: Eye,
    bx: -0.14,
    by: 0.78,
    ring: "inner",
    angleDeg: 108,
    phase: 5.2,
  },
  {
    id: "react",
    name: "React",
    short: "RE",
    category: "Frontend UI",
    color: "#06b6d4",
    icon: Globe,
    bx: 0.28,
    by: 0.82,
    ring: "outer",
    angleDeg: 72,
    phase: 5.8,
  },
  {
    id: "nextjs",
    name: "Next.js",
    short: "NX",
    category: "Full-Stack Framework",
    color: "#71717a",
    icon: Layers,
    bx: 0.64,
    by: 0.50,
    ring: "inner",
    angleDeg: 36,
    phase: 6.4,
  },
];

// Undirected graph edges representing real-world stack connections
const EDGES: Array<[string, string]> = [
  ["python", "tensorflow"],
  ["python", "pandas"],
  ["python", "postgresql"],
  ["python", "nextjs"],
  ["tensorflow", "pandas"],
  ["tensorflow", "pytorch"],
  ["pandas", "postgresql"],
  ["pandas", "nodejs"],
  ["nodejs", "typescript"],
  ["nodejs", "postgresql"],
  ["typescript", "pytorch"],
  ["typescript", "react"],
  ["typescript", "nextjs"],
  ["pytorch", "opencv"],
  ["opencv", "react"],
  ["react", "nextjs"],
  ["nextjs", "postgresql"],
];

const ADJACENCY = (() => {
  const map = new Map<string, Set<string>>();
  for (const node of SKILL_NODES) map.set(node.id, new Set());
  for (const [a, b] of EDGES) {
    map.get(a)?.add(b);
    map.get(b)?.add(a);
  }
  return map;
})();

const CANVAS_W = 860;
const CANVAS_H = 560;
const CX = CANVAS_W / 2;
const CY = CANVAS_H / 2;

export default function SkillsGraphHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"graph" | "orbit">("graph");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  // Live node coordinates in SVG virtual space (860 x 560)
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() => {
    const init: Record<string, { x: number; y: number }> = {};
    for (const n of SKILL_NODES) {
      init[n.id] = { x: CX + n.bx * 310, y: CY + n.by * 225 };
    }
    return init;
  });

  const offsetsRef = useRef<Record<string, { x: number; y: number }>>({});
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  // Continuous animation loop for floating drift / smooth orbital rotation
  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;

      setPositions((prev) => {
        const next: Record<string, { x: number; y: number }> = {};
        for (const n of SKILL_NODES) {
          if (dragRef.current && dragRef.current.id === n.id) {
            next[n.id] = prev[n.id];
            continue;
          }

          let targetX: number;
          let targetY: number;

          if (mode === "orbit") {
            const speed = n.ring === "outer" ? 0.22 : -0.32;
            const r = n.ring === "outer" ? 248 : 190;
            const rad = (n.angleDeg * Math.PI) / 180 + t * speed;
            targetX = CX + Math.cos(rad) * r;
            targetY = CY + Math.sin(rad) * r;
          } else {
            const driftX = Math.sin(t * 0.75 + n.phase) * 14;
            const driftY = Math.cos(t * 0.62 + n.phase * 1.3) * 12;
            targetX = CX + n.bx * 315 + driftX;
            targetY = CY + n.by * 225 + driftY;
          }

          const prevPos = prev[n.id] ?? { x: targetX, y: targetY };
          // Smooth spring-like lerp toward target (snaps smoothly back after drag!)
          next[n.id] = {
            x: prevPos.x + (targetX - prevPos.x) * 0.08,
            y: prevPos.y + (targetY - prevPos.y) * 0.08,
          };
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mode]);

  const activeId = hoveredId ?? selectedId;
  const activeNeighbors = useMemo(() => {
    if (!activeId) return null;
    return ADJACENCY.get(activeId) ?? new Set<string>();
  }, [activeId]);

  const activeNode = useMemo(
    () => SKILL_NODES.find((n) => n.id === activeId) ?? null,
    [activeId]
  );

  const handleNodePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    id: string
  ) => {
    e.stopPropagation();
    const pos = positions[id];
    if (!pos) return;
    setDraggingId(id);
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleNodePointerMove = (
    e: React.PointerEvent<HTMLButtonElement>,
    id: string
  ) => {
    if (!dragRef.current || dragRef.current.id !== id || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    const dx = (e.clientX - dragRef.current.startX) * scaleX;
    const dy = (e.clientY - dragRef.current.startY) * scaleY;
    const nx = Math.max(52, Math.min(CANVAS_W - 52, dragRef.current.origX + dx));
    const ny = Math.max(52, Math.min(CANVAS_H - 52, dragRef.current.origY + dy));
    offsetsRef.current[id] = { x: nx, y: ny };
    setPositions((prev) => ({ ...prev, [id]: { x: nx, y: ny } }));
  };

  const handleNodePointerUp = (
    e: React.PointerEvent<HTMLButtonElement>,
    id: string
  ) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const moved =
      dragRef.current &&
      (Math.abs(e.clientX - dragRef.current.startX) > 4 ||
        Math.abs(e.clientY - dragRef.current.startY) > 4);
    dragRef.current = null;
    setDraggingId(null);
    if (!moved) {
      setSelectedId((prev) => (prev === id ? null : id));
    }
  };

  return (
    <section
      className="hero-spotlight relative overflow-hidden border-b border-black/10 px-4 py-16 dark:border-white/10 md:py-24"
      onClick={() => setSelectedId(null)}
    >
      <div className="mx-auto max-w-6xl">
        {/* Desktop Interactive Undirected Graph Stage */}
        <div
          ref={stageRef}
          className="relative mx-auto hidden w-full max-w-[860px] items-center justify-center md:flex"
          style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
        >
          {/* Subtle Concentric Orbital Rings (fainter in graph mode, crisp in orbit mode) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute h-[380px] w-[380px] rounded-full border border-dashed border-black/10 transition-opacity duration-500 dark:border-white/10 ${
              mode === "orbit" ? "opacity-100" : "opacity-45"
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute h-[496px] w-[496px] rounded-full border border-black/10 transition-opacity duration-500 dark:border-white/10 ${
              mode === "orbit" ? "opacity-100" : "opacity-35"
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-56 w-56 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/15"
          />

          {/* Live Undirected Graph Edges (SVG) */}
          <svg
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {EDGES.map(([aId, bId], idx) => {
              const a = positions[aId];
              const b = positions[bId];
              if (!a || !b) return null;

              const isEdgeActive = activeId === aId || activeId === bId;
              const isDimmed = activeId !== null && !isEdgeActive;
              const strokeColor =
                isEdgeActive && activeNode ? activeNode.color : "currentColor";

              return (
                <g key={`${aId}-${bId}`}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={strokeColor}
                    strokeWidth={isEdgeActive ? 2.2 : 1.1}
                    strokeDasharray={isEdgeActive ? undefined : "4 5"}
                    className={
                      isEdgeActive
                        ? "transition-all duration-300"
                        : "text-zinc-900/15 transition-all duration-300 dark:text-white/15"
                    }
                    style={{
                      opacity: isDimmed ? 0.12 : isEdgeActive ? 0.85 : 0.75,
                    }}
                  />
                  {/* Traveling pulse dot along active edges */}
                  {isEdgeActive && activeNode && (
                    <circle r="3.2" fill={activeNode.color}>
                      <animateMotion
                        dur={`${1.5 + (idx % 3) * 0.35}s`}
                        repeatCount="indefinite"
                        path={`M${activeId === aId ? a.x : b.x},${
                          activeId === aId ? a.y : b.y
                        } L${activeId === aId ? b.x : a.x},${
                          activeId === aId ? b.y : a.y
                        }`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Draggable / Hoverable / Clickable Skill Nodes */}
          {SKILL_NODES.map((tech) => {
            const Icon = tech.icon;
            const pos = positions[tech.id] ?? { x: CX, y: CY };
            const isActive = activeId === tech.id;
            const isNeighbor = activeNeighbors?.has(tech.id) ?? false;
            const isDimmed = activeId !== null && !isActive && !isNeighbor;

            return (
              <button
                key={tech.id}
                type="button"
                onPointerEnter={() => setHoveredId(tech.id)}
                onPointerLeave={() => {
                  if (draggingId !== tech.id) setHoveredId(null);
                }}
                onPointerDown={(e) => handleNodePointerDown(e, tech.id)}
                onPointerMove={(e) => handleNodePointerMove(e, tech.id)}
                onPointerUp={(e) => handleNodePointerUp(e, tech.id)}
                onPointerCancel={(e) => handleNodePointerUp(e, tech.id)}
                onClick={(e) => e.stopPropagation()}
                style={{
                  left: `${(pos.x / CANVAS_W) * 100}%`,
                  top: `${(pos.y / CANVAS_H) * 100}%`,
                  transform: "translate(-50%, -50%)",
                  opacity: isDimmed ? 0.32 : 1,
                  touchAction: "none",
                }}
                className={`group absolute z-20 flex flex-col items-center gap-1.5 transition-opacity duration-200 ${
                  draggingId === tech.id ? "cursor-grabbing z-30" : "cursor-grab"
                }`}
                aria-label={`${tech.name} — ${tech.category}`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full border bg-white/95 backdrop-blur-md transition-transform duration-200 dark:bg-zinc-900/95 ${
                    isActive
                      ? "scale-125 border-2"
                      : isNeighbor
                      ? "scale-110"
                      : "hover:scale-110 border-black/10 dark:border-white/15"
                  }`}
                  style={{
                    borderColor: isActive || isNeighbor ? tech.color : undefined,
                    boxShadow: isActive
                      ? `0 0 28px -2px ${tech.color}88`
                      : isNeighbor
                      ? `0 0 18px -4px ${tech.color}66`
                      : `0 0 20px -8px ${tech.color}55`,
                  }}
                >
                  <Icon className="h-5 w-5" style={{ color: tech.color }} />
                </div>
                <span
                  className={`font-mono-code rounded-full border px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider backdrop-blur-sm transition-colors ${
                    isActive
                      ? "border-zinc-900/20 bg-zinc-950 text-white dark:border-white/25 dark:bg-white dark:text-black"
                      : "border-black/10 bg-white/85 text-zinc-700 dark:border-white/10 dark:bg-zinc-950/85 dark:text-zinc-300"
                  }`}
                >
                  {tech.name}
                </span>
              </button>
            );
          })}

          {/* Center Typography + Mode Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none relative z-10 flex max-w-sm flex-col items-center px-4 text-center"
          >
            <span className="font-mono-code inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-zinc-600 backdrop-blur-sm dark:border-white/15 dark:bg-black/60 dark:text-zinc-400">
              <Code2 className="h-3.5 w-3.5" />
              Technical Arsenal
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-6xl">
              SKILLS &amp; TOOLS
            </h1>
            <p className="font-mono-code mt-3 text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">
              Drag or hover nodes to trace connections
            </p>

            {/* Interactive Mode Toggle */}
            <div
              className="pointer-events-auto mt-5 inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/85 p-1 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-zinc-900/85"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setMode("graph")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  mode === "graph"
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-black"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                Graph
              </button>
              <button
                type="button"
                onClick={() => setMode("orbit")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  mode === "orbit"
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-black"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                <Orbit className="h-3.5 w-3.5" />
                Orbit
              </button>
            </div>
          </motion.div>
        </div>

        {/* Active Node Connection Readout (Desktop) */}
        <div className="mt-4 hidden h-9 items-center justify-center md:flex">
          {activeNode ? (
            <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/90 px-4 py-1.5 text-xs shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-zinc-900/90">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: activeNode.color }}
              />
              <span className="font-bold text-zinc-950 dark:text-white">
                {activeNode.name}
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">
                {activeNode.category}
              </span>
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                · {activeNeighbors?.size ?? 0} linked:{" "}
                {Array.from(activeNeighbors ?? [])
                  .map((id) => SKILL_NODES.find((n) => n.id === id)?.name)
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </div>
          ) : (
            <p className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-500">
              {SKILL_NODES.length} nodes · {EDGES.length} undirected edges · Click any node to lock
            </p>
          )}
        </div>

        {/* Mobile Fallback Grid */}
        <div className="mx-auto max-w-md px-4 text-center md:hidden">
          <span className="font-mono-code inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-zinc-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-400">
            <Code2 className="h-3.5 w-3.5" />
            Technical Arsenal
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            SKILLS &amp; TOOLS
          </h1>
          <p className="font-mono-code mt-3 text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">
            Technologies and tools I work with
          </p>
          <div className="mt-10 grid grid-cols-5 gap-3">
            {SKILL_NODES.map((tech) => {
              const Icon = tech.icon;
              return (
                <div key={tech.id} className="flex flex-col items-center gap-1">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 shadow-sm dark:border-white/15 dark:bg-zinc-900/90">
                    <Icon className="h-4 w-4" style={{ color: tech.color }} />
                  </div>
                  <span className="font-mono-code text-[9px] text-zinc-600 dark:text-zinc-400">
                    {tech.short}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
