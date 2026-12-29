"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, RefreshCw, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";
import {
  DEFAULT_GARDEN_DARK,
  DEFAULT_GARDEN_LIGHT,
  GardenFlowerStyle,
  GardenThemeTokens,
} from "@/lib/cms-types";

type Vec = [number, number];
type Seg = { u0: number; u1: number; layer: number };
type Thorn = { u: number; s: number };

interface StemEl {
  t: "stem";
  id: number;
  pts: Vec[];
  segs: Seg[];
  d0: number;
  dur: number;
  w: number;
  thorns: Thorn[];
}

interface LeafEl {
  t: "leaf";
  id: number;
  x: number;
  y: number;
  a: number;
  L: number;
  bend: number;
  layer: number;
  d0: number;
}

interface BloomEl {
  t: "rose";
  id: number;
  x: number;
  y: number;
  R: number;
  rot: number;
  ph1: number;
  ph2: number;
  turns: number;
  layer: number;
  d0: number;
}

type GardenEl = StemEl | LeafEl | BloomEl;

interface GardenLetter {
  ch: string;
  id: number;
  birth: number;
  ws: number;
  wi: number;
  prev: GardenLetter | null;
  tx: number;
  ty: number;
  tw: number;
  x: number;
  y: number;
  line: number;
  els: GardenEl[];
  lean: [number, number];
  hoverPulse: number;
  wasHovered: boolean;
}

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  st: "fly" | "sit" | "circle" | "leave";
  pid: number | null;
  hx: number;
  hy: number;
  t0: number;
  life: number;
  ph: number;
  sz: number;
  seed: number;
  ang: number;
  open: number;
  ex?: number;
  ey?: number;
}

interface Perch {
  id: number;
  x: number;
  y: number;
  R: number;
}

const FONT_STACK = `"Playfair Display", Georgia, serif`;

function h(n: number) {
  const x = Math.sin(n) * 43758.5453;
  return x - Math.floor(x);
}

function spr(t: number, k = 7, w = 16) {
  if (t <= 0) return 0;
  return 1 - Math.exp(-t * k) * Math.cos(t * w);
}

function eo(t: number) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.pow(1 - t, 3);
}

function makeRng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function bez(a: Vec, b: Vec, c: Vec, d: Vec, n: number): Vec[] {
  const P: Vec[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    P.push([
      u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
      u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
    ]);
  }
  return P;
}

function at(P: Vec[], u: number): [Vec, number] {
  const n = P.length;
  const i = Math.min(n - 2, Math.max(1, Math.round(u * (n - 1))));
  return [P[i], Math.atan2(P[i + 1][1] - P[i - 1][1], P[i + 1][0] - P[i - 1][0])];
}

function jit(id: number, f: number, amp: number): [number, number, number] {
  if (!amp) return [0, 0, 0];
  return [
    (h(id * 1.37 + f * 7.13) * 2 - 1) * amp,
    (h(id * 2.71 + f * 3.11) * 2 - 1) * amp,
    (h(id * 5.3 + f * 1.7) * 2 - 1) * 0.03,
  ];
}

function drawSmoothPath(c: CanvasRenderingContext2D, p: Vec[], closed: boolean) {
  const n = p.length;
  if (n < 2) return;
  const mid = (a: Vec, b: Vec): Vec => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (closed) {
    const s = mid(p[n - 1], p[0]);
    c.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) {
      const q = mid(p[i], p[(i + 1) % n]);
      c.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]);
    }
    c.closePath();
  } else {
    c.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < n - 1; i++) {
      const q = mid(p[i], p[i + 1]);
      c.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]);
    }
    c.lineTo(p[n - 1][0], p[n - 1][1]);
  }
}

function buildVine(
  base: Vec,
  dir: number,
  len: number,
  amp: number,
  waves: number,
  ph: number,
  bend: number,
  n = 40
): Vec[] {
  const P: Vec[] = [[base[0], base[1]]];
  const step = len / n;
  let x = base[0];
  let y = base[1];
  for (let i = 1; i <= n; i++) {
    const u = i / n;
    const a = dir + bend * u + amp * Math.sin(u * Math.PI * waves + ph) * Math.min(1, u * 3);
    x += Math.cos(a) * step;
    y += Math.sin(a) * step;
    P.push([x, y]);
  }
  return P;
}

function addCurl(P: Vec[], sign: number, rad: number): Vec[] {
  const n = P.length;
  const e = P[n - 1];
  const a = Math.atan2(e[1] - P[n - 2][1], e[0] - P[n - 2][0]);
  const c: Vec = [e[0] - Math.sin(a) * sign * rad, e[1] + Math.cos(a) * sign * rad];
  const a0 = Math.atan2(e[1] - c[1], e[0] - c[0]);
  for (let i = 1; i <= 14; i++) {
    const u = i / 14;
    const t = a0 + sign * u * Math.PI * 1.6;
    const rr = rad * (1 - 0.5 * u);
    P.push([c[0] + Math.cos(t) * rr, c[1] + Math.sin(t) * rr]);
  }
  return P;
}

function buildWeave(r: () => number, startLayer: number): Seg[] {
  const cuts: number[] = [];
  const nc = 1 + Math.floor(r() * 3);
  for (let i = 0; i < nc; i++) cuts.push(0.15 + r() * 0.7);
  cuts.sort((a, b) => a - b);
  const segs: Seg[] = [];
  let u0 = 0;
  let layer = startLayer;
  for (const c of cuts) {
    if (c <= u0) continue;
    segs.push({ u0, u1: c, layer });
    if (r() < 0.3) {
      const gap = 0.02 + r() * 0.03;
      u0 = Math.min(0.98, c + gap);
    } else {
      u0 = c;
    }
    layer = 1 - layer;
  }
  segs.push({ u0, u1: 1, layer });
  return segs;
}

function layerAt(segs: Seg[], u: number): number {
  for (const s of segs) if (u >= s.u0 && u <= s.u1) return s.layer;
  return segs[segs.length - 1].layer;
}

export interface TypeGardenHeroProps {
  headline?: string;
  eyebrow?: string;
  flowerStyle?: GardenFlowerStyle;
  darkFlowerStyle?: GardenFlowerStyle;
  lightFlowerStyle?: GardenFlowerStyle;
  darkTokens?: GardenThemeTokens;
  lightTokens?: GardenThemeTokens;
  density?: number;
  showControls?: boolean;
  showPortfolioChrome?: boolean;
}

export default function TypeGardenHero({
  headline = "Gourav",
  eyebrow = "AI & Data Science Engineer",
  flowerStyle = "rose",
  darkFlowerStyle,
  lightFlowerStyle,
  darkTokens = DEFAULT_GARDEN_DARK,
  lightTokens = DEFAULT_GARDEN_LIGHT,
  density = 1,
  showControls = true,
  showPortfolioChrome = true,
}: TypeGardenHeroProps) {
  const { theme } = useApp();
  const { content } = useContent();
  const { profile } = content;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [seed, setSeed] = useState(7);

  const configuredFlower: GardenFlowerStyle =
    theme === "light"
      ? lightFlowerStyle ?? flowerStyle
      : darkFlowerStyle ?? flowerStyle;

  const [overrideFlower, setOverrideFlower] = useState<
    Partial<Record<"dark" | "light", GardenFlowerStyle>>
  >({});

  const localFlower: GardenFlowerStyle = overrideFlower[theme] ?? configuredFlower;

  useEffect(() => {
    setOverrideFlower({});
  }, [darkFlowerStyle, lightFlowerStyle, flowerStyle]);

  const activeTokens = theme === "light" ? lightTokens : darkTokens;
  const tokensRef = useRef<GardenThemeTokens>(activeTokens);
  tokensRef.current = activeTokens;

  const flowerRef = useRef<GardenFlowerStyle>(localFlower);
  flowerRef.current = localFlower;

  const engineRef = useRef<{
    W: number;
    H: number;
    dpr: number;
    S: number;
    letters: GardenLetter[];
    cache: Record<string, number>;
    mx: number | null;
    my: number | null;
    fa: Record<number, [number, number]>;
    flies: Butterfly[];
    perch: Perch[];
    lastFrame: number;
    lastFlyTick: number;
    nextFlockAt: number;
    reducedMotion: boolean;
  }>({
    W: 0,
    H: 0,
    dpr: 1,
    S: 100,
    letters: [],
    cache: {},
    mx: null,
    my: null,
    fa: {},
    flies: [],
    perch: [],
    lastFrame: 0,
    lastFlyTick: 0,
    nextFlockAt: 0,
    reducedMotion: false,
  });

  const regrow = useCallback(() => {
    setSeed((s) => s + 1 + Math.floor(Math.random() * 999));
  }, []);

  const spawnFlyToPerch = useCallback((targetPerch: Perch) => {
    const eng = engineRef.current;
    if (eng.reducedMotion) return;
    if (eng.flies.length >= 10) {
      const oldest = eng.flies.find((f) => f.st !== "leave");
      if (oldest) {
        oldest.st = "leave";
        oldest.ex = oldest.x < eng.W / 2 ? -80 : eng.W + 80;
        oldest.ey = oldest.y - eng.H * 0.3;
      }
    }
    const fromLeft = targetPerch.x < eng.W / 2;
    eng.flies.push({
      x: fromLeft ? -45 : eng.W + 45,
      y: Math.max(40, targetPerch.y - eng.H * 0.25 + (Math.random() - 0.5) * 140),
      vx: 0,
      vy: 0,
      st: "fly",
      pid: targetPerch.id,
      hx: targetPerch.x,
      hy: targetPerch.y,
      t0: performance.now(),
      life: 9 + Math.random() * 5,
      ph: Math.random() * 6,
      sz: Math.max(10, eng.S * 0.095),
      seed: Math.random() * 100,
      ang: 0,
      open: 0.7,
    });
  }, []);

  const spawnAmbientFlock = useCallback(() => {
    const eng = engineRef.current;
    if (eng.reducedMotion || eng.W === 0) return;
    const count = 2 + Math.floor(Math.random() * 3); // natural group of 2–4 butterflies
    const fromLeft = Math.random() < 0.5;
    const startX = fromLeft ? -55 : eng.W + 55;
    const baseY = eng.H * (0.28 + Math.random() * 0.34);

    for (let i = 0; i < count; i++) {
      const available = eng.perch.filter(
        (p) => !eng.flies.some((f) => f.pid === p.id && f.st !== "leave")
      );
      const perchTarget =
        i === 0 && available.length > 0
          ? available[Math.floor(Math.random() * available.length)]
          : null;

      eng.flies.push({
        x: startX + (fromLeft ? -i * 28 : i * 28),
        y: baseY + (Math.random() - 0.5) * 90,
        vx: 0,
        vy: 0,
        st: perchTarget ? "fly" : "circle",
        pid: perchTarget ? perchTarget.id : null,
        hx: eng.W * (0.35 + Math.random() * 0.3),
        hy: eng.H * (0.35 + Math.random() * 0.28),
        t0: performance.now() + i * 260,
        life: 6 + Math.random() * 3.5,
        ph: Math.random() * 6,
        sz: Math.max(9, eng.S * (0.08 + Math.random() * 0.025)),
        seed: Math.random() * 100,
        ang: 0,
        open: 0.65,
      });
    }
  }, []);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;

    const eng = engineRef.current;
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    eng.reducedMotion = !!media?.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      eng.reducedMotion = e.matches;
    };
    media?.addEventListener?.("change", onMotionChange);

    let raf = 0;

    const measureChar = (ch: string) => {
      if (eng.cache[ch] != null) return eng.cache[ch];
      g.font = `700 100px ${FONT_STACK}`;
      let w = g.measureText(ch).width / 100;
      if (ch === " ") w *= 1.35;
      eng.cache[ch] = w;
      return w;
    };

    const wordParams = (ws: number) => {
      const r = makeRng(ws * 7 + 13);
      return {
        roseP: 0.34 + r() * 0.3,
        leafy: (0.65 + r() * 0.8) * density,
        dens: density,
        lean: (r() - 0.5) * 0.6,
        big: 0.88 + r() * 0.42,
        curvy: 0.82 + r() * 0.58,
        bridgeP: Math.min(0.95, (0.48 + r() * 0.32) * density),
        w: 0.5,
      };
    };

    const grow = (
      r: () => number,
      E: GardenEl[],
      nid: () => number,
      p: ReturnType<typeof wordParams>,
      o: {
        base?: Vec;
        dir?: number;
        len?: number;
        pts?: Vec[];
        d0: number;
        depth?: number;
        layer0?: number;
        tip?: "rose" | "fan" | "leaf" | "curl" | null;
      }
    ) => {
      const tip =
        o.tip || (r() < p.roseP ? "rose" : r() < 0.45 ? "fan" : r() < 0.6 ? "leaf" : "curl");
      let P =
        o.pts ||
        buildVine(
          o.base ?? [0, 0],
          o.dir ?? -Math.PI / 2,
          o.len ?? 0.8,
          (0.35 + r() * 0.45) * p.curvy,
          1 + r() * 1.6,
          r() * 6.28,
          (r() - 0.5) * 1.2,
          40
        );
      if (tip === "curl") P = addCurl(P, r() < 0.5 ? -1 : 1, 0.05 + r() * 0.05);
      const segs = buildWeave(r, o.layer0 != null ? o.layer0 : r() < 0.5 ? 0 : 1);
      const dur = Math.max(360, (o.len || 0.8) * 640);
      const thorns: Thorn[] = [];
      const nt = Math.floor(r() * 2.5);
      for (let i = 0; i < nt; i++) thorns.push({ u: 0.15 + r() * 0.65, s: r() < 0.5 ? -1 : 1 });

      E.push({ t: "stem", id: nid(), pts: P, segs, d0: o.d0, dur, w: o.depth ? 0.82 : 1, thorns });

      const nl = Math.floor(r() * 2.8 * p.leafy);
      let sd = r() < 0.5 ? -1 : 1;
      for (let i = 0; i < nl; i++) {
        const u = 0.25 + r() * 0.6;
        const [q, a] = at(P, u);
        sd = -sd;
        E.push({
          t: "leaf",
          id: nid(),
          x: q[0],
          y: q[1],
          a: a + sd * (0.55 + r() * 0.5),
          L: (0.14 + r() * 0.2) * (o.depth ? 0.8 : 1),
          bend: (r() - 0.5) * 1.2,
          layer: layerAt(segs, u),
          d0: o.d0 + dur * u,
        });
      }

      const [tp, ta] = at(P, 1);
      const td = o.d0 + dur * 0.8;
      const tl = layerAt(segs, 1);
      if (tip === "rose") {
        const R = (0.13 + r() * 0.15) * p.big * (o.depth ? 0.75 : 1);
        const over = tp[1] > -0.78 && tp[1] < 0.05 && Math.abs(tp[0]) < p.w * 0.5;
        const layer = over ? (r() < 0.22 ? 1 : 0) : r() < 0.6 ? 1 : tl;
        E.push({
          t: "rose",
          id: nid(),
          x: tp[0],
          y: tp[1],
          R,
          rot: (r() - 0.5) * 1.0,
          ph1: r() * 6.28,
          ph2: r() * 6.28,
          turns: 1.8 + r() * 1,
          layer,
          d0: td,
        });
        if (r() < 0.22) {
          const oo = ta + (r() < 0.5 ? 1 : -1) * 1.3;
          E.push({
            t: "rose",
            id: nid(),
            x: tp[0] + Math.cos(oo) * R * 1.4,
            y: tp[1] + Math.sin(oo) * R * 1.4,
            R: R * (0.6 + r() * 0.3),
            rot: (r() - 0.5) * 1.2,
            ph1: r() * 6.28,
            ph2: r() * 6.28,
            turns: 1.8 + r(),
            layer,
            d0: td + 120,
          });
        }
      } else if (tip === "fan") {
        const spread = 0.6 + r() * 0.3;
        for (let j = 0; j < 2; j++) {
          E.push({
            t: "leaf",
            id: nid(),
            x: tp[0],
            y: tp[1],
            a: ta + (j - 0.5) * spread,
            L: 0.2 + r() * 0.2,
            bend: (j - 0.5) * 0.8,
            layer: tl,
            d0: td + j * 60,
          });
        }
      } else if (tip === "leaf") {
        E.push({
          t: "leaf",
          id: nid(),
          x: tp[0],
          y: tp[1],
          a: ta + (r() - 0.5) * 0.3,
          L: 0.16 + r() * 0.16,
          bend: r() - 0.5,
          layer: tl,
          d0: td,
        });
      }

      if (!o.depth && r() < 0.32) {
        const u = 0.35 + r() * 0.35;
        const [q, a] = at(P, u);
        grow(r, E, nid, p, {
          base: q,
          dir: a + (r() < 0.5 ? -1 : 1) * (0.7 + r() * 0.4),
          len: (o.len || 0.8) * (0.35 + r() * 0.2),
          d0: o.d0 + dur * u,
          depth: 1,
          layer0: layerAt(segs, u),
        });
      }
    };

    const buildLetters = () => {
      const now = performance.now();
      const baseRng = makeRng(seed * 7919 + 1);
      const linesRaw = headline.replace(/\r\n/g, "\n").split("\n");
      const list: GardenLetter[] = [];
      let uid = 1;

      linesRaw.forEach((lineText, rowIdx) => {
        let prev: GardenLetter | null = null;
        for (const ch of lineText) {
          if (ch === " ") {
            const sp: GardenLetter = {
              ch: " ",
              id: uid++,
              birth: now,
              ws: 0,
              wi: 0,
              prev: null,
              tx: 0,
              ty: 0,
              tw: 0,
              x: 0,
              y: 0,
              line: rowIdx,
              els: [],
              lean: [0, 0],
              hoverPulse: -1e6,
              wasHovered: false,
            };
            list.push(sp);
            prev = sp;
            continue;
          }
          const same = prev && prev.ch !== " ";
          const ws = same && prev ? prev.ws : Math.floor(baseRng() * 1e9);
          const wi = same && prev ? prev.wi + 1 : 0;
          const l: GardenLetter = {
            ch,
            id: uid++,
            birth: eng.reducedMotion ? now - 1e6 : now + uid * 80,
            ws,
            wi,
            prev: same ? prev : null,
            tx: 0,
            ty: 0,
            tw: 0,
            x: 0,
            y: 0,
            line: rowIdx,
            els: [],
            lean: [0, 0],
            hoverPulse: -1e6,
            wasHovered: false,
          };

          const r = makeRng((l.ws ^ Math.imul(l.wi + 1, 2654435761)) + Math.floor(baseRng() * 1e6));
          const p = wordParams(l.ws);
          const E: GardenEl[] = [];
          let k0 = 0;
          const nid = () => l.id * 100 + k0++;
          const w = measureChar(l.ch);
          const inX = () => (r() - 0.5) * w * 0.7;
          p.w = w;

          const nUp = 1 + (r() < 0.45 * p.dens ? 1 : 0);
          for (let i = 0; i < nUp; i++) {
            grow(r, E, nid, p, {
              base: [inX(), -r() * 0.3],
              dir: -Math.PI / 2 + p.lean * 0.5 + (r() - 0.5) * 0.7,
              len: 0.62 + r() * 0.5,
              d0: 40 + i * 130,
              tip: l.wi === 0 && i === 0 ? "rose" : null,
            });
          }
          if (r() < 0.42 * p.dens) {
            grow(r, E, nid, p, {
              base: [inX(), -0.1 - r() * 0.35],
              dir: Math.PI / 2 + (r() - 0.5) * 0.8,
              len: 0.36 + r() * 0.34,
              d0: 160,
            });
          }
          if (l.prev && r() < p.bridgeP) {
            const px = -(measureChar(l.prev.ch) + w) / 2;
            const a: Vec = [inX(), -0.05 - r() * 0.55];
            const b: Vec = [px + (r() - 0.5) * 0.25, -0.05 - r() * 0.55];
            const bulge = (r() < 0.55 ? -1 : 1) * (0.4 + r() * 0.4);
            const dx = b[0] - a[0];
            let P = bez(a, [a[0] + dx * 0.15, a[1] + bulge], [b[0] - dx * 0.15, b[1] + bulge * 0.9], b, 40);
            if (r() < 0.45) P = P.slice(0, Math.floor(P.length * (0.7 + r() * 0.2)));
            grow(r, E, nid, p, {
              pts: P,
              len: Math.abs(dx) + Math.abs(bulge),
              d0: 90,
              tip: r() < 0.5 ? "curl" : r() < 0.5 ? "leaf" : "rose",
            });
          }
          if (l.wi === 0) {
            grow(r, E, nid, p, {
              base: [-w * 0.3, -0.15 - r() * 0.4],
              dir: Math.PI + (r() - 0.5) * 1.2,
              len: 0.45 + r() * 0.3,
              d0: 120,
              tip: "curl",
            });
          }
          l.els = E;
          list.push(l);
          prev = l;
        }
      });

      eng.letters = list;
      eng.fa = {};
      eng.flies = [];
      eng.nextFlockAt = now + 2600;
      layoutLetters();
    };

    const layoutLetters = () => {
      const W = eng.W;
      const H = eng.H;
      if (!W || !H || eng.letters.length === 0) return;

      const A = eng.letters;
      const maxLine = Math.max(0, ...A.map((l) => l.line));
      const rows: GardenLetter[][] = Array.from({ length: maxLine + 1 }, () => []);
      A.forEach((l) => rows[l.line]?.push(l));
      const nonEmptyRows = rows.filter((r) => r.some((l) => l.ch !== " "));
      const finalRows = nonEmptyRows.length > 0 ? nonEmptyRows : [A];

      const maxW = W * 0.78;
      const rowCount = finalRows.length;
      const SByHeight = Math.min(H * (rowCount > 1 ? 0.46 / rowCount : 0.31), rowCount > 1 ? 170 : 240);
      const widestUnit = Math.max(
        1,
        ...finalRows.map((row) => row.reduce((sum, l) => sum + measureChar(l.ch), 0))
      );
      const S = Math.max(36, Math.min(SByHeight, maxW / widestUnit));
      const lineGap = S * 1.48;

      finalRows.forEach((row, rIdx) => {
        const lineW = row.reduce((sum, l) => sum + measureChar(l.ch), 0) * S;
        let x = W / 2 - lineW / 2;
        const y = H / 2 + (rIdx - (rowCount - 1) / 2) * lineGap + 0.28 * S;
        row.forEach((l) => {
          const w = measureChar(l.ch) * S;
          l.tx = x + w / 2;
          l.ty = y;
          l.x = l.tx;
          l.y = l.ty;
          l.tw = w;
          x += w;
        });
      });
      eng.S = S;
    };

    const resize = () => {
      const rect = cv.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      eng.W = rect.width;
      eng.H = rect.height;
      eng.dpr = dpr;
      cv.width = Math.round(rect.width * dpr);
      cv.height = Math.round(rect.height * dpr);
      layoutLetters();
    };

    const strokeRange = (P: Vec[], a: number, b: number, col: string, w: number) => {
      const n = P.length - 1;
      const ia = a * n;
      const ib = b * n;
      const lerp = (t: number): Vec => {
        const i = Math.min(n - 1, Math.floor(t));
        const f = t - i;
        return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f];
      };
      const pts: Vec[] = [lerp(ia)];
      for (let i = Math.floor(ia) + 1; i < ib; i++) pts.push(P[i]);
      pts.push(lerp(ib));
      if (pts.length >= 2) {
        g.beginPath();
        drawSmoothPath(g, pts, false);
        g.strokeStyle = col;
        g.lineWidth = w;
        g.lineCap = "round";
        g.lineJoin = "round";
        g.stroke();
      }
    };

    const drawThorn = (P: Vec[], u: number, s: number, S: number, col: string) => {
      const [p, a] = at(P, u);
      const d = a + s * 2.3;
      const L = S * 0.045;
      g.beginPath();
      drawSmoothPath(g, [p, [p[0] + Math.cos(d) * L, p[1] + Math.sin(d) * L]], false);
      g.strokeStyle = col;
      g.lineWidth = S * 0.022;
      g.lineCap = "round";
      g.stroke();
    };

    const drawLeaf = (bx: number, by: number, a: number, L: number, bend: number, tk: GardenThemeTokens) => {
      if (L < 0.5) return;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = -sa;
      const py = ca;
      const ax = (u: number): Vec => {
        const b = Math.sin(Math.PI * u) * bend * 0.15 * L;
        return [bx + ca * u * L + px * b, by + sa * u * L + py * b];
      };
      const hw = (u: number) => L * 0.18 * Math.sin(Math.PI * Math.pow(u, 0.8));
      const N = 12;
      const s1: Vec[] = [];
      const s2: Vec[] = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const c = ax(u);
        const w = hw(u);
        s1.push([c[0] + px * w, c[1] + py * w]);
        s2.push([c[0] - px * w, c[1] - py * w]);
      }
      const tip = ax(1);
      const base = ax(0);
      g.beginPath();
      drawSmoothPath(g, [base, ...s1.slice(1, N), tip, tip, ...s2.slice(1, N).reverse(), base], true);
      g.fillStyle = tk.vine;
      g.fill();
      if (L > 6) {
        const v: Vec[] = [];
        for (let i = 0; i <= 8; i++) v.push(ax(0.08 + (0.72 * i) / 8));
        g.beginPath();
        drawSmoothPath(g, v, false);
        g.strokeStyle = tk.bg;
        g.lineWidth = Math.max(0.8, L * 0.03);
        g.lineCap = "round";
        g.stroke();
      }
    };

    const drawRose = (
      cx: number,
      cy: number,
      R: number,
      rot: number,
      e: BloomEl,
      age: number,
      tl: [number, number] | null,
      tk: GardenThemeTokens
    ) => {
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const tm = tl ? Math.hypot(tl[0], tl[1]) : 0;
      const ux = tm ? tl![0] / tm : 0;
      const uy = tm ? tl![1] / tm : 0;
      const sq = -0.28 * tm;
      const T = (x: number, y: number, z = 0): Vec => {
        let dx = x * cr - y * sr;
        let dy = x * sr + y * cr;
        if (tm) {
          const k = (dx * ux + dy * uy) * sq;
          dx += k * ux + tl![0] * R * z;
          dy += k * uy + tl![1] * R * z;
        }
        return [cx + dx, cy + dy];
      };
      const P: number[][] = [
        [0, -0.36, 0.56, 0.54, 0, 0, 0],
        [-0.5, -0.06, 0.6, 0.6, -0.35, 0, 0],
        [0.52, -0.06, 0.6, 0.6, 0.35, 0, 0],
        [-0.42, 0.3, 0.62, 0.48, 0.2, 0.12, 1],
        [0.47, 0.3, 0.62, 0.48, -0.2, 0.12, 1],
        [0.05, 0.42, 0.56, 0.38, 0, 0.14, 0],
      ];
      const ax0 = 0;
      const ay0 = 0.5;
      const lw = Math.max(0.8, R * 0.045);
      const st = 85;
      P.forEach((q, i) => {
        const s = eng.reducedMotion ? 1 : spr((age - i * st) / 1000, 8, 14);
        if (s <= 0.001) return;
        const open = (1 - Math.min(1, s)) * (q[0] < 0 ? 0.5 : -0.5);
        const ang = q[4] + open;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pt = (th: number): Vec => {
          const rr = 1 + 0.08 * Math.sin(3 * th + e.ph1 + i) + 0.04 * Math.sin(5 * th + e.ph2);
          const lx = Math.cos(th) * q[2] * rr;
          const ly = Math.sin(th) * q[3] * rr;
          const px = q[0] + lx * ca - ly * sa;
          const py = q[1] + lx * sa + ly * ca;
          return T((ax0 + (px - ax0) * s) * R, (ay0 + (py - ay0) * s) * R, q[5]);
        };
        const pts: Vec[] = [];
        for (let k = 0; k < 26; k++) pts.push(pt((k / 26) * Math.PI * 2));
        g.beginPath();
        drawSmoothPath(g, pts, true);
        g.fillStyle = tk.flower;
        g.fill();
        if (q[6] && R >= 12 && s > 0.4) {
          const arc: Vec[] = [];
          for (let k = 0; k <= 14; k++) arc.push(pt(Math.PI * (1.18 + (0.64 * k) / 14)));
          strokeRange(arc, 0, Math.min(1, (s - 0.4) / 0.5), tk.highlight, lw * 0.8);
        }
      });

      const fr = eng.reducedMotion ? 1 : eo((age - P.length * st - 80) / 520);
      if (fr > 0 && R > 3) {
        const sp: Vec[] = [];
        const scl: Vec[] = [];
        const turns = R < 20 ? Math.min(e.turns, 1.3) : R < 32 ? e.turns * 0.8 : e.turns;
        for (let i = 0; i <= 70; i++) {
          const u = i / 70;
          const th = e.ph1 + u * turns * Math.PI * 2;
          const rr = R * (0.08 + 0.57 * u);
          sp.push(T(Math.cos(th) * rr * 1.05, Math.sin(th) * rr * 0.72 - 0.12 * R, 0.34 - 0.24 * u));
        }
        strokeRange(sp, 0, fr, tk.highlight, lw);
        if (R >= 14) {
          for (let i = 0; i <= 36; i++) {
            const u = i / 36;
            scl.push(T((-0.72 + 1.5 * u) * R, 0.36 * R + 0.16 * R * Math.abs(Math.sin(u * Math.PI * 3)), 0.18));
          }
          strokeRange(scl, 0, fr, tk.highlight, lw);
        }
      }
    };

    // Layered ruffled Marigold (genda) flower — Punjab connection!
    const drawMarigold = (
      cx: number,
      cy: number,
      R: number,
      rot: number,
      e: BloomEl,
      age: number,
      tl: [number, number] | null,
      tk: GardenThemeTokens
    ) => {
      const rings = [
        { count: 14, r: 0.98, inner: 0.58, fill: tk.flower, lw: 0.05 },
        { count: 11, r: 0.74, inner: 0.42, fill: tk.highlight, lw: 0.045 },
        { count: 8, r: 0.48, inner: 0.22, fill: tk.accent, lw: 0.04 },
      ];
      rings.forEach((ring, rIdx) => {
        const sc = eng.reducedMotion ? 1 : spr((age - rIdx * 95) / 900, 8, 13);
        if (sc <= 0.01) return;
        const pts: Vec[] = [];
        const samples = ring.count * 4;
        for (let i = 0; i < samples; i++) {
          const th = rot + e.ph1 + rIdx * 0.45 + (i / samples) * Math.PI * 2;
          const ruffle = Math.abs(Math.sin((th - rot - e.ph1) * (ring.count / 2)));
          const rad = R * sc * (ring.inner + (ring.r - ring.inner) * (0.45 + 0.55 * ruffle));
          const ox = tl ? tl[0] * R * 0.14 * rIdx : 0;
          const oy = tl ? tl[1] * R * 0.14 * rIdx : 0;
          pts.push([cx + ox + Math.cos(th) * rad, cy + oy + Math.sin(th) * rad]);
        }
        g.beginPath();
        drawSmoothPath(g, pts, true);
        g.fillStyle = ring.fill;
        g.fill();
        g.strokeStyle = tk.bg;
        g.lineWidth = Math.max(0.8, R * ring.lw * 0.55);
        g.stroke();
      });

      const dotSc = eng.reducedMotion ? 1 : eo((age - 280) / 300);
      if (dotSc > 0) {
        g.beginPath();
        g.arc(cx, cy, Math.max(2, R * 0.18 * dotSc), 0, Math.PI * 2);
        g.fillStyle = tk.flower;
        g.fill();
      }
    };

    const drawButterfly = (x: number, y: number, s: number, ang: number, o: number, tk: GardenThemeTokens) => {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const T = (px: number, py: number): Vec => [x + (px * ca - py * sa) * s, y + (px * sa + py * ca) * s];
      const wing = (cx: number, cy: number, rx: number, ry: number, a: number, side: number): Vec[] => {
        const pts: Vec[] = [];
        const c = Math.cos(a);
        const sn = Math.sin(a);
        for (let k = 0; k < 22; k++) {
          const th = (k / 22) * Math.PI * 2;
          const r = 1 + 0.08 * Math.sin(th * 3);
          const lx = Math.cos(th) * rx * r;
          const ly = Math.sin(th) * ry * r;
          pts.push(T(side * (cx + lx * c - ly * sn) * (0.12 + 0.88 * o), cy + lx * sn + ly * c));
        }
        return pts;
      };
      for (const sd of [-1, 1]) {
        g.beginPath();
        drawSmoothPath(g, wing(0.46, 0.28, 0.36, 0.3, 0.5, sd), true);
        g.fillStyle = tk.text;
        g.fill();
        g.beginPath();
        drawSmoothPath(g, wing(0.55, -0.32, 0.55, 0.36, -0.55, sd), true);
        g.fillStyle = tk.text;
        g.fill();
        if (o > 0.35) {
          g.beginPath();
          drawSmoothPath(g, wing(0.66, -0.4, 0.13, 0.11, 0, sd), true);
          g.fillStyle = tk.accent;
          g.fill();
        }
      }
      const body: Vec[] = [];
      for (let k = 0; k < 18; k++) {
        const th = (k / 18) * Math.PI * 2;
        body.push(T(Math.cos(th) * 0.08, Math.sin(th) * 0.48));
      }
      g.beginPath();
      drawSmoothPath(g, body, true);
      g.fillStyle = tk.vine;
      g.fill();
      const lw = Math.max(0.8, s * 0.05);
      for (const sgn of [-1, 1]) {
        g.beginPath();
        drawSmoothPath(g, [T(0, -0.42), T(sgn * 0.14, -0.72), T(sgn * 0.24, -0.86)], false);
        g.strokeStyle = tk.vine;
        g.lineWidth = lw;
        g.stroke();
      }
    };

    const faceTurn = (e: BloomEl, x: number, y: number): [number, number] => {
      if (eng.reducedMotion) return [0, 0];
      let wx = 0;
      let wy = 0;
      if (eng.mx != null && eng.my != null) {
        const dx = eng.mx - x;
        const dy = eng.my - y;
        const d = Math.hypot(dx, dy);
        const reach = 320;
        if (d < reach && d > 0.001) {
          const w = 1 - d / reach;
          const s = w * w * (3 - 2 * w) * Math.min(1, d / 40);
          wx = (dx / d) * s;
          wy = (dy / d) * s;
        }
      }
      const c = eng.fa[e.id] || [0, 0];
      c[0] += (wx - c[0]) * 0.09;
      c[1] += (wy - c[1]) * 0.09;
      eng.fa[e.id] = c;
      return c;
    };

    const warpPoint = (l: GardenLetter, x: number, y: number, now: number, S: number): Vec => {
      if (eng.reducedMotion) return [x, y];
      const hh = Math.min(2.6, Math.max(0, (l.y - y) / S));
      const breeze = Math.sin((now / 1000) * 1.1 + l.x * 0.004 + hh * 0.9) * S * 0.016 * hh;
      x += breeze;

      const pt = (now - l.hoverPulse) / 1000;
      if (pt > 0 && pt < 2.2) {
        const dmp = Math.exp(-pt * 2.8);
        const dir = l.id % 2 ? 1 : -1;
        x += S * 0.07 * hh * dmp * Math.sin(pt * 10.5) * dir;
        y += S * 0.03 * hh * dmp * Math.sin(pt * 10.5 + 1.1);
      }

      const f = hh * hh * 0.5 + hh * 0.5;
      x += l.lean[0] * S * 0.12 * f;
      y += l.lean[1] * S * 0.055 * f;
      return [x, y];
    };

    const frame = () => {
      const now = performance.now();
      const dt = Math.min(48, now - (eng.lastFrame || now));
      eng.lastFrame = now;
      const tk = tokensRef.current;
      const fStyle = flowerRef.current;
      const S = eng.S;

      g.setTransform(eng.dpr, 0, 0, eng.dpr, 0, 0);
      g.fillStyle = tk.bg;
      g.fillRect(0, 0, eng.W, eng.H);

      eng.perch = [];
      const f = eng.reducedMotion ? 0 : Math.floor(now / 120);
      const amp = eng.reducedMotion ? 0 : Math.max(0.8, S * 0.0085);

      if (!eng.reducedMotion && now >= eng.nextFlockAt) {
        spawnAmbientFlock();
        eng.nextFlockAt = now + 7500 + Math.random() * 4500;
      }

      for (const l of eng.letters) {
        if (l.ch === " " || eng.reducedMotion) continue;
        let tx = 0;
        let ty = 0;
        let hovered = false;
        if (eng.mx != null && eng.my != null) {
          const dx = eng.mx - l.x;
          const dy = eng.my - (l.y - S * 0.45);
          const d = Math.hypot(dx, dy);
          hovered = Math.abs(dx) < Math.max(24, l.tw * 0.65) && Math.abs(dy) < S * 0.68;
          const reach = Math.max(260, S * 3.2);
          if (d < reach && d > 1) {
            const w = 1 - d / reach;
            const s = w * w * (3 - 2 * w);
            tx = (dx / d) * s;
            ty = (dy / d) * s;
          }
        }
        if (hovered && !l.wasHovered) {
          l.hoverPulse = now;
        }
        l.wasHovered = hovered;
        l.lean[0] += (tx - l.lean[0]) * 0.08;
        l.lean[1] += (ty - l.lean[1]) * 0.08;
      }

      const drawLayer = (layer: number) => {
        for (const l of eng.letters) {
          if (l.ch === " " || !l.els.length) continue;
          const age = eng.reducedMotion ? 1e6 : now - l.birth;
          for (const e of l.els) {
            if (e.t === "stem") {
              const fr = eng.reducedMotion ? 1 : eo((age - e.d0) / e.dur);
              if (fr <= 0) continue;
              const j = jit(e.id, f, amp);
              const P = e.pts.map((p) => warpPoint(l, l.x + p[0] * S + j[0], l.y + p[1] * S + j[1], now, S));
              for (const sg of e.segs) {
                if (sg.layer !== layer) continue;
                const b = Math.min(sg.u1, fr);
                if (b <= sg.u0) continue;
                strokeRange(P, sg.u0, b, tk.vine, S * 0.022 * (e.w || 1));
              }
              for (const th of e.thorns) {
                if (fr > th.u && layerAt(e.segs, th.u) === layer) drawThorn(P, th.u, th.s, S, tk.vine);
              }
            } else if (e.layer === layer) {
              const j = jit(e.id, f, amp);
              const p = warpPoint(l, l.x + e.x * S + j[0], l.y + e.y * S + j[1], now, S);
              if (e.t === "leaf") {
                const sc = eng.reducedMotion ? 1 : spr((age - e.d0) / 1000, 7, 15);
                if (sc <= 0) continue;
                drawLeaf(p[0], p[1], e.a + j[2], e.L * S * sc, e.bend, tk);
              } else {
                const a = age - e.d0;
                if (a < 0) continue;
                const tl = faceTurn(e, p[0], p[1]);
                if (a > 650 || eng.reducedMotion) {
                  eng.perch.push({ id: e.id, x: p[0], y: p[1], R: e.R * S });
                }
                if (fStyle === "marigold") {
                  drawMarigold(p[0], p[1], e.R * S, e.rot + j[2], e, a, tl, tk);
                } else {
                  drawRose(p[0], p[1], e.R * S, e.rot + j[2] + tl[0] * 0.22, e, a, tl, tk);
                }
              }
            }
          }
        }
      };

      drawLayer(0);
      g.font = `700 ${S}px ${FONT_STACK}`;
      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      g.fillStyle = tk.text;
      for (const l of eng.letters) {
        if (l.ch === " ") continue;
        const enter = eng.reducedMotion ? 1 : eo((now - l.birth + 120) / 480);
        g.globalAlpha = enter;
        g.fillText(l.ch, l.x, l.y + (1 - enter) * 14);
      }
      g.globalAlpha = 1;
      drawLayer(1);

      // Butterflies (automatic flock + click-a-flower spawns)
      if (!eng.reducedMotion) {
        const bdt = Math.min(48, now - (eng.lastFlyTick || now));
        eng.lastFlyTick = now;
        const byId: Record<number, Perch> = {};
        for (const p of eng.perch) byId[p.id] = p;
        eng.flies = eng.flies.filter((bf) => {
          const t = (now - bf.t0) / 1000;
          if (t < 0) return true;
          if (t > bf.life && bf.st !== "leave") {
            bf.st = "leave";
            bf.ex = bf.x < eng.W / 2 ? -90 : eng.W + 90;
            bf.ey = Math.max(-90, bf.y - eng.H * 0.35);
          }

          let tx = bf.hx;
          let ty = bf.hy;
          if (bf.st === "sit" || bf.st === "fly") {
            const p = bf.pid != null ? byId[bf.pid] : null;
            if (!p) {
              bf.st = "leave";
              bf.ex = bf.x < eng.W / 2 ? -90 : eng.W + 90;
              bf.ey = bf.y - eng.H * 0.3;
            } else {
              tx = p.x + p.R * 0.05;
              ty = p.y - p.R * 0.52;
            }
          }
          if (bf.st === "circle") {
            tx = bf.hx + Math.cos(t * 0.95 + bf.seed) * 190;
            ty = bf.hy + Math.sin(t * 1.45 + bf.seed) * 85;
          }
          if (bf.st === "leave") {
            tx = bf.ex ?? eng.W + 90;
            ty = bf.ey ?? -90;
          }

          if (bf.st === "sit") {
            bf.x += (tx - bf.x) * 0.35;
            bf.y += (ty - bf.y) * 0.35;
            bf.ang *= 0.85;
            bf.ph += bdt * 0.004;
            const burst = Math.sin((now / 1000) * 0.9 + bf.seed) > 0.75;
            bf.open = burst
              ? 0.2 + 0.8 * Math.abs(Math.cos((now / 1000) * 9 + bf.seed))
              : 0.25 + 0.15 * Math.sin(bf.ph);
          } else {
            const dx = tx - bf.x;
            const dy = ty - bf.y;
            const d = Math.hypot(dx, dy) || 1;
            const sp = bf.st === "leave" ? 0.38 : Math.min(0.28, 0.06 + d * 0.0014);
            const flut = Math.sin(t * 7 + bf.seed) * 0.1;
            const wob = Math.cos(t * 4.3 + bf.seed) * 0.08;
            bf.vx += ((dx / d) * sp + wob - bf.vx) * 0.06 * (bdt / 16);
            bf.vy += ((dy / d) * sp + flut - bf.vy) * 0.06 * (bdt / 16);
            bf.x += bf.vx * bdt;
            bf.y += bf.vy * bdt + Math.sin(t * 12 + bf.seed) * 0.55;
            bf.ang += (Math.max(-0.5, Math.min(0.5, bf.vx * 1.4)) - bf.ang) * 0.1;
            bf.open = Math.abs(Math.cos(t * 16 + bf.seed));
            if (bf.st === "fly" && d < 6) {
              bf.st = "sit";
              bf.ph = 0;
            }
            if (bf.st === "leave" && (bf.x < -100 || bf.x > eng.W + 100 || bf.y < -100)) {
              return false;
            }
          }
          drawButterfly(bf.x, bf.y, bf.sz, bf.ang, bf.open, tk);
          return true;
        });
      }

      if (!eng.reducedMotion) {
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    buildLetters();
    if (document.fonts) {
      document.fonts
        .load(`700 100px ${FONT_STACK}`)
        .then(() => {
          eng.cache = {};
          layoutLetters();
          if (eng.reducedMotion) frame();
        })
        .catch(() => {});
    }
    window.addEventListener("resize", resize);
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      media?.removeEventListener?.("change", onMotionChange);
    };
  }, [headline, seed, density, spawnAmbientFlock]);

  const handleCanvasClick = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if click landed on a flower -> spawn a butterfly to sit directly on it!
    let hitFlower: Perch | null = null;
    let bestDist = Infinity;
    for (const p of engineRef.current.perch) {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d <= Math.max(24, p.R * 1.15) && d < bestDist) {
        bestDist = d;
        hitFlower = p;
      }
    }

    if (hitFlower) {
      spawnFlyToPerch(hitFlower);
    } else {
      // Click anywhere else -> regrow a fresh garden!
      regrow();
    }
  };

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden select-none flex flex-col justify-between"
      style={{ backgroundColor: activeTokens.bg, color: activeTokens.text }}
    >
      <canvas
        ref={canvasRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          engineRef.current.mx = e.clientX - rect.left;
          engineRef.current.my = e.clientY - rect.top;
        }}
        onPointerLeave={() => {
          engineRef.current.mx = null;
          engineRef.current.my = null;
        }}
        onPointerDown={handleCanvasClick}
        className="absolute inset-0 w-full h-full cursor-pointer block"
      />

      {/* Left-Edge Tab: Matching Main Portfolio Hero */}
      {showPortfolioChrome && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20 hidden sm:block">
          <a
            href="https://zanqir.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white text-black py-10 px-4 text-[10px] font-black uppercase tracking-[0.5em] shadow-2xl rounded-r-3xl border-r border-y border-zinc-200 cursor-pointer hover:px-5 transition-all"
          >
            <span className="block [writing-mode:vertical-rl] rotate-0">
              {profile.availabilityText}
            </span>
          </a>
        </div>
      )}

      {/* Quiet Eyebrow Pill Above Headline */}
      <div className="pointer-events-none relative z-10 pt-28 sm:pt-32 flex justify-center px-6">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono-code text-[11px] uppercase tracking-[0.26em] backdrop-blur-sm"
          style={{
            borderColor: `${activeTokens.accent}55`,
            color: activeTokens.text,
            backgroundColor: `${activeTokens.bg}bb`,
          }}
        >
          <Sparkles className="w-3.5 h-3.5" style={{ color: activeTokens.accent }} />
          <span>{eyebrow}</span>
        </span>
      </div>

      {/* Bottom Area: Portfolio-Native Controls + Hairline + Location + View Resume Pill */}
      <div className="relative z-20 w-full max-w-[105rem] mx-auto px-6 md:px-20 pb-10 sm:pb-12 space-y-5">
        {showControls && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-zinc-500 dark:text-[hsl(0,0%,65%)]">
              Click a flower for a butterfly · Click elsewhere to regrow
            </p>

            <div className="inline-flex items-center gap-1 rounded-full border border-black/10 dark:border-white/15 bg-white/80 dark:bg-black/60 p-1 backdrop-blur-md shadow-sm">
              {(["rose", "marigold"] as const).map((style) => {
                const active = localFlower === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() =>
                      setOverrideFlower((prev) => ({ ...prev, [theme]: style }))
                    }
                    className={`rounded-full px-3.5 py-1.5 font-mono-code text-[10px] font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${
                      active
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {style}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={regrow}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-code text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Regrow</span>
              </button>
            </div>
          </div>
        )}

        {showPortfolioChrome && (
          <div className="flex items-center gap-6">
            <div className="flex-1 h-[1px] bg-black/10 dark:bg-white/10" />

            <span className="text-xs font-bold tracking-[0.3em] text-zinc-500 dark:text-[hsl(0,0%,65%)] whitespace-nowrap uppercase">
              {profile.location} — 2026
            </span>

            <Link
              href="/resume"
              aria-label="View Resume"
              className="group h-12 w-12 hover:w-44 bg-black text-white dark:bg-white dark:text-black rounded-full shadow-xl flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 px-3.5 shrink-0"
            >
              <span className="hidden group-hover:inline-block whitespace-nowrap text-[11px] font-bold uppercase tracking-widest">
                View Resume
              </span>
              <ArrowDownRight className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
