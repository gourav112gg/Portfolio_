"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Code2,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCode2,
  FileText,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Lightbulb,
  MessageSquare,
  Network,
  RefreshCw,
  Search,
  Sparkles,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillsGraphHero from "@/components/SkillsGraphHero";
import { useApp } from "@/context/AppContext";

interface OrbitalTech {
  id: string;
  name: string;
  short: string;
  color: string;
  angle: number;
  ring: "inner" | "outer";
  icon: LucideIcon;
}

const ORBITAL_TECHS: OrbitalTech[] = [
  {
    id: "python",
    name: "Python",
    short: "PY",
    color: "#3776ab",
    angle: 0,
    ring: "outer",
    icon: Terminal,
  },
  {
    id: "react",
    name: "React",
    short: "RE",
    color: "#61dafb",
    angle: 72,
    ring: "outer",
    icon: Globe,
  },
  {
    id: "pytorch",
    name: "PyTorch",
    short: "PT",
    color: "#ee4c2c",
    angle: 144,
    ring: "outer",
    icon: Flame,
  },
  {
    id: "nodejs",
    name: "Node.js",
    short: "NJ",
    color: "#68a063",
    angle: 216,
    ring: "outer",
    icon: Cpu,
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    short: "TF",
    color: "#ff6f00",
    angle: 288,
    ring: "outer",
    icon: Brain,
  },
  {
    id: "nextjs",
    name: "Next.js",
    short: "NX",
    color: "#a1a1aa",
    angle: 36,
    ring: "inner",
    icon: Layers,
  },
  {
    id: "opencv",
    name: "OpenCV",
    short: "CV",
    color: "#5c3ee8",
    angle: 108,
    ring: "inner",
    icon: Eye,
  },
  {
    id: "typescript",
    name: "TypeScript",
    short: "TS",
    color: "#3178c6",
    angle: 180,
    ring: "inner",
    icon: FileCode2,
  },
  {
    id: "pandas",
    name: "Pandas",
    short: "PD",
    color: "#150458",
    angle: 252,
    ring: "inner",
    icon: TrendingUp,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    short: "PG",
    color: "#336791",
    angle: 324,
    ring: "inner",
    icon: Database,
  },
];

interface DirectiveItem {
  num: string;
  titleEn: string;
  titleId: string;
  descEn: string;
  descId: string;
  icon: LucideIcon;
}

const STRATEGIC_DIRECTIVES: DirectiveItem[] = [
  {
    num: "#01",
    titleEn: "Problem Solving",
    titleId: "Pemecahan Masalah",
    descEn:
      "Decomposing ambiguous engineering bottlenecks into deterministic, testable execution steps.",
    descId:
      "Mengurai hambatan rekayasa yang kompleks menjadi langkah eksekusi yang terukur.",
    icon: Wrench,
  },
  {
    num: "#02",
    titleEn: "Systemic Thinking",
    titleId: "Berpikir Sistemik",
    descEn:
      "Designing architectures with full awareness of downstream dependencies, latency, and scale.",
    descId:
      "Merancang arsitektur dengan kesadaran penuh terhadap dependensi, latensi, dan skalabilitas.",
    icon: Network,
  },
  {
    num: "#03",
    titleEn: "Critical Thinking",
    titleId: "Berpikir Kritis",
    descEn:
      "Evaluating model outputs, trade-offs, and technical assumptions through empirical evidence.",
    descId:
      "Mengevaluasi output model, trade-off, dan asumsi teknis berbasis bukti empiris.",
    icon: Compass,
  },
  {
    num: "#04",
    titleEn: "Continuous Learning",
    titleId: "Pembelajaran Berkelanjutan",
    descEn:
      "Rapidly internalizing emerging AI papers, frameworks, and distributed systems patterns.",
    descId:
      "Mengadopsi riset AI terbaru, framework, dan pola sistem terdistribusi dengan cepat.",
    icon: Sparkles,
  },
  {
    num: "#05",
    titleEn: "Analytical Thinking",
    titleId: "Berpikir Analitis",
    descEn:
      "Extracting signal from noisy telemetry, datasets, and production logs to guide decisions.",
    descId:
      "Menarik wawasan dari telemetri, dataset, dan log produksi untuk keputusan tepat.",
    icon: TrendingUp,
  },
  {
    num: "#06",
    titleEn: "Adaptability",
    titleId: "Adaptabilitas",
    descEn:
      "Pivoting seamlessly across research labs, full-stack sprints, and shifting product scopes.",
    descId:
      "Beradaptasi mulus antara riset laboratorium, sprint full-stack, dan kebutuhan produk.",
    icon: RefreshCw,
  },
  {
    num: "#07",
    titleEn: "Leadership",
    titleId: "Kepemimpinan",
    descEn:
      "Guiding cross-functional teams and mentoring junior researchers from ideation to delivery.",
    descId:
      "Memimpin tim lintas fungsi dan membimbing anggota lab dari ide hingga implementasi.",
    icon: Lightbulb,
  },
  {
    num: "#08",
    titleEn: "Communication",
    titleId: "Komunikasi",
    descEn:
      "Translating complex ML architectures and trade-offs into clear alignment for stakeholders.",
    descId:
      "Menerjemahkan arsitektur ML yang kompleks menjadi komunikasi yang jelas bagi tim.",
    icon: MessageSquare,
  },
  {
    num: "#09",
    titleEn: "Teamwork",
    titleId: "Kerja Sama Tim",
    descEn:
      "Collaborating tightly across frontend, backend, and research workflows with high ownership.",
    descId:
      "Berkolaborasi erat lintas frontend, backend, dan riset dengan rasa tanggung jawab tinggi.",
    icon: Users,
  },
  {
    num: "#10",
    titleEn: "Research Skills",
    titleId: "Kemampuan Riset",
    descEn:
      "Conducting literature reviews, ablation studies, and reproducible benchmark evaluations.",
    descId:
      "Melakukan tinjauan literatur, studi ablasi, dan evaluasi benchmark yang dapat direproduksi.",
    icon: Search,
  },
];

interface ToolBadge {
  name: string;
  category: string;
  accent: string;
}

const TOOLS_ROW_1: ToolBadge[] = [
  { name: "GitHub", category: "Code Hosting", accent: "#a1a1aa" },
  { name: "VS Code", category: "IDE", accent: "#38bdf8" },
  { name: "Jupyter", category: "Notebooks", accent: "#f97316" },
  { name: "Google Colab", category: "Cloud GPU", accent: "#eab308" },
  { name: "Figma", category: "Design", accent: "#ec4899" },
];

const TOOLS_ROW_2: ToolBadge[] = [
  { name: "Git", category: "Version Control", accent: "#f43f5e" },
  { name: "Docker", category: "Containers", accent: "#0ea5e9" },
  { name: "Conda", category: "Environments", accent: "#22c55e" },
  { name: "Linux", category: "OS & Shell", accent: "#f59e0b" },
  { name: "Postman", category: "API Testing", accent: "#fb923c" },
];

export default function SkillsPage() {
  const { t } = useApp();

  const row1Loop = [...TOOLS_ROW_1, ...TOOLS_ROW_1, ...TOOLS_ROW_1];
  const row2Loop = [...TOOLS_ROW_2, ...TOOLS_ROW_2, ...TOOLS_ROW_2];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />

      <main className="pt-20">
        {/* HERO: Interactive Floating Undirected Skill Graph */}
        <SkillsGraphHero />

        {/* STRATEGIC DIRECTIVES (#01 - #10) */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mb-12 max-w-2xl">
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
              {t("Core Competencies", "Kompetensi Inti")}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              {t("Strategic Directives", "Arahan Strategis")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {t(
                "Interpersonal capabilities engineered for high-impact leadership and systemic problem solving in complex environments.",
                "Kapabilitas interpersonal yang dirancang untuk kepemimpinan berdampak tinggi dan pemecahan masalah sistemik di lingkungan kompleks."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STRATEGIC_DIRECTIVES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-black/25 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-white/25"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code text-xs font-semibold tracking-widest text-zinc-500 dark:text-zinc-400">
                        {item.num}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-black/[0.03] text-zinc-700 transition-colors group-hover:bg-zinc-900 group-hover:text-white dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300 dark:group-hover:bg-white dark:group-hover:text-black">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-5 text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                      {t(item.titleEn, item.titleId)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {t(item.descEn, item.descId)}
                    </p>
                  </div>

                  <div className="mt-5 h-px w-full bg-black/5 transition-colors group-hover:bg-black/20 dark:bg-white/5 dark:group-hover:bg-white/20" />
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* DUAL HORIZONTAL TOOLS MARQUEE */}
        <section className="relative overflow-hidden border-y border-black/10 bg-zinc-50/60 py-16 dark:border-white/10 dark:bg-zinc-950/50 md:py-20">
          <div className="mx-auto mb-10 max-w-6xl px-6">
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
              {t("Daily Environment", "Lingkungan Kerja")}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
              {t("Tools & Infrastructure", "Alat & Infrastruktur")}
            </h2>
          </div>

          {/* Edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-primary)] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-primary)] to-transparent sm:w-28"
          />

          <div className="space-y-4">
            {/* Row 1: Leftward */}
            <div className="overflow-hidden">
              <div className="animate-marquee-left gap-4">
                {row1Loop.map((tool, index) => (
                  <div
                    key={`r1-${tool.name}-${index}`}
                    className="mx-2 flex w-[230px] shrink-0 items-center gap-4 rounded-2xl border border-black/10 bg-white px-5 py-4 shadow-sm dark:border-white/10 dark:bg-zinc-900/80"
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: tool.accent }}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-950 dark:text-white">
                        {tool.name}
                      </p>
                      <p className="font-mono-code truncate text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {tool.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2: Rightward */}
            <div className="overflow-hidden">
              <div className="animate-marquee-right gap-4">
                {row2Loop.map((tool, index) => (
                  <div
                    key={`r2-${tool.name}-${index}`}
                    className="mx-2 flex w-[230px] shrink-0 items-center gap-4 rounded-2xl border border-black/10 bg-white px-5 py-4 shadow-sm dark:border-white/10 dark:bg-zinc-900/80"
                  >
                    <GitBranch
                      className="h-4 w-4 shrink-0"
                      style={{ color: tool.accent }}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-950 dark:text-white">
                        {tool.name}
                      </p>
                      <p className="font-mono-code truncate text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {tool.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-zinc-950 px-8 py-14 text-center text-white dark:border-white/15 md:px-14 md:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                {t("Engineering the Future", "Merancang Masa Depan")}
              </h2>
              <p className="font-mono-code mt-4 text-xs uppercase tracking-[0.2em] text-zinc-400 sm:text-sm">
                AI Engineer • Software Engineer | Bridging Technical Innovation
                with Strategic Execution
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-transform duration-200 hover:scale-[1.03]"
                >
                  {t("View Projects", "Lihat Proyek")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/15"
                >
                  <FileText className="h-4 w-4" />
                  {t("My Resume", "Resume Saya")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
