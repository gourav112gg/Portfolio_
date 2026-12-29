"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Box,
  Briefcase,
  Check,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderGit2,
  Image as ImageIcon,
  Layers,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Sun,
  Moon,
  Trash2,
  User,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useApp } from "@/context/AppContext";
import { useContent } from "@/context/ContentContext";
import type {
  BlogPost,
  CertificateItem,
  ExperienceItem,
  ProjectItem,
} from "@/data/portfolio";
import type { FeatureCubeItem, GalleryItem, SectionVisibility } from "@/lib/cms-types";

type AdminTab =
  | "sections"
  | "profile"
  | "projects"
  | "experience"
  | "certificates"
  | "blog"
  | "gallery"
  | "cubes";

interface TabDef {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabDef[] = [
  { id: "sections", label: "Sections & Visibility", icon: Layers },
  { id: "profile", label: "Profile & Links", icon: User },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "certificates", label: "Certificates & Awards", icon: Award },
  { id: "blog", label: "Blog Posts", icon: FileText },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "cubes", label: "3D Feature Cubes", icon: Box },
];

const SECTION_ITEMS: {
  key: keyof SectionVisibility;
  label: string;
  description: string;
}[] = [
  {
    key: "preloader",
    label: "Preloader",
    description: "Initial animated intro curtain on page load.",
  },
  {
    key: "hero",
    label: "Hero",
    description: "Main 3-row editorial hero with availability badge & links.",
  },
  {
    key: "coreFocus",
    label: "Core Focus",
    description: "Sticky red-bordered Core Focus editorial statement.",
  },
  {
    key: "statsAndAbout",
    label: "Stats & About Me",
    description: "Horizontal scrubbed statistics track & About Me curtain.",
  },
  {
    key: "featureCubes",
    label: "3D Feature Cubes",
    description: "Interactive 3D rotating feature cubes showcase.",
  },
  {
    key: "featuredProjects",
    label: "Featured Projects",
    description: "500vh sticky project spotlight section.",
  },
  {
    key: "journey",
    label: "Professional Journey",
    description: "Horizontal scroll-scrubbed career timeline.",
  },
  {
    key: "certifications",
    label: "Certifications",
    description: "3-column vertical scrolling certification masonry.",
  },
  {
    key: "telemetry",
    label: "Telemetry",
    description: "Live GitHub, Kaggle, and WakaTime telemetry cards.",
  },
  {
    key: "architectingBox",
    label: "Architecting 3D Box",
    description: "3D open box centerpiece with floating role pills.",
  },
  {
    key: "gallery",
    label: "Journal & Insights Gallery",
    description: "300vh zoom parallax 7-photo collage.",
  },
  {
    key: "latestStories",
    label: "Latest Stories / Blog",
    description: "Featured blog cards carousel underlay.",
  },
  {
    key: "ctaAndMarquees",
    label: "Crossed Marquees & CTA",
    description: "X-crossed diagonal marquees with Hire Me & Resume CTA.",
  },
  {
    key: "footer",
    label: "Footer",
    description: "Document-bottom footer with social links & drawer.",
  },
];

function slugify(value: string): string {
  
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `item-${Date.now()}`
  );
}

const INPUT_CLASS =
  "w-full rounded-xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-white/[0.04] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40";

const LABEL_CLASS =
  "block font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5";

export default function AdminPage() {
  const { setTheme } = useApp();
  const { content, updateContent, saveContent, resetContent } = useContent();
  const [activeTab, setActiveTab] = useState<AdminTab>("sections");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [authState, setAuthState] = useState<"checking" | "locked" | "unlocked">("checking");
  const [passkeyInput, setPasskeyInput] = useState("");
  const [showPasskey, setShowPasskey] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((res) => res.json())
      .then((data: { authenticated?: boolean }) => {
        setAuthState(data.authenticated ? "unlocked" : "locked");
      })
      .catch(() => {
        setAuthState("locked");
      });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSubmitting(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passkey: passkeyInput }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setAuthError(data?.error || "Invalid passkey. Please try again.");
        return;
      }
      setPasskeyInput("");
      setAuthState("unlocked");
    } catch {
      setAuthError("Unable to verify passkey. Please try again.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthState("locked");
  };

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    content.projects[0]?.id ?? ""
  );
  const [newGreeting, setNewGreeting] = useState("");
  const [gardenHeadlineDraft, setGardenHeadlineDraft] = useState(
    content.garden.headline
  );

  useEffect(() => {
    setGardenHeadlineDraft(content.garden.headline);
  }, [content.garden.headline]);
  const [selectedExpId, setSelectedExpId] = useState<string>(
    content.experiences[0]?.id ?? ""
  );
  const [selectedCertId, setSelectedCertId] = useState<string>(
    content.certificates[0]?.id ?? ""
  );
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string>(
    content.blogPosts[0]?.slug ?? ""
  );
  const [selectedGalleryId, setSelectedGalleryId] = useState<string>(
    content.galleryItems[0]?.id ?? ""
  );
  const [selectedCubeId, setSelectedCubeId] = useState<string>(
    content.featureCubes[0]?.id ?? ""
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await saveContent(content);
      if (!res.ok) {
        showToast(res.error ?? "Failed to save changes.");
        if (res.error?.includes("Session locked")) setAuthState("locked");
        return;
      }
      showToast(
        res.persisted === "disk"
          ? "Saved to disk & localStorage!"
          : "Saved to browser storage (client-only)!"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-content.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported portfolio-content.json");
  };

  const handleReset = async () => {
    await resetContent();
    showToast("Reset all content to defaults");
  };

  const toggleSection = async (key: keyof SectionVisibility) => {
    const nextValue = !content.sectionVisibility[key];
    const next = {
      ...content,
      sectionVisibility: {
        ...content.sectionVisibility,
        [key]: nextValue,
      },
    };
    const res = await saveContent(next);
    if (!res.ok) {
      showToast(res.error ?? "Please unlock Admin to save.");
      if (res.error?.includes("Session locked")) setAuthState("locked");
      return;
    }
    showToast(`${key} ${nextValue ? "enabled" : "hidden"} & saved live!`);
  };

  const setAllSections = async (value: boolean) => {
    const nextVisibility = { ...content.sectionVisibility };
    for (const item of SECTION_ITEMS) {
      nextVisibility[item.key] = value;
    }
    const next = {
      ...content,
      sectionVisibility: nextVisibility,
    };
    const res = await saveContent(next);
    if (!res.ok) {
      showToast(res.error ?? "Please unlock Admin to save.");
      if (res.error?.includes("Session locked")) setAuthState("locked");
      return;
    }
    showToast(
      value
        ? "All sections enabled & saved live!"
        : "All sections hidden & saved live!"
    );
  };

  // --- Projects helpers ---
  const activeProject =
    content.projects.find((p) => p.id === selectedProjectId) ??
    content.projects[0];

  const addProject = () => {
    const nextIdx = String(content.projects.length + 1).padStart(2, "0");
    const newId = `proj-${Date.now()}`;
    const title = `New Project ${nextIdx}`;
    const created: ProjectItem = {
      id: newId,
      index: nextIdx,
      slug: slugify(title),
      title,
      category: "AI & Automation",
      realm: "Artificial Intelligence",
      year: String(new Date().getFullYear()),
      status: "done",
      shortDescription: "Short summary of the project.",
      description: "Detailed description of the project.",
      role: "Lead Engineer",
      timeline: "2026",
      team: "Personal Project",
      techStack: ["Next.js", "TypeScript"],
      gradient: "from-sky-950 via-zinc-900 to-black",
      accentColor: "#38bdf8",
      githubUrl: content.profile.githubUrl,
      missionBrief: "Project mission brief.",
      keyFeatures: ["Modular architecture"],
      challenges: [],
      installation: [],
    };
    updateContent((prev) => ({
      ...prev,
      projects: [...prev.projects, created],
    }));
    setSelectedProjectId(newId);
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== id) return p;
        const updated = { ...p, ...patch };
        if (patch.title !== undefined) {
          updated.slug = slugify(patch.title);
        }
        return updated;
      }),
    }));
  };

  const deleteProject = (id: string) => {
    updateContent((prev) => {
      const filtered = prev.projects
        .filter((p) => p.id !== id)
        .map((p, idx) => ({
          ...p,
          index: String(idx + 1).padStart(2, "0"),
        }));
      return { ...prev, projects: filtered };
    });
  };

  // --- Experience helpers ---
  const activeExp =
    content.experiences.find((e) => e.id === selectedExpId) ??
    content.experiences[0];

  const addExperience = () => {
    const newId = `exp-${Date.now()}`;
    const created: ExperienceItem = {
      id: newId,
      role: "New Engineering Role",
      period: "2026 - Present",
      year: "2026",
      organization: "Organization Name",
      category: "Journey",
      description: "Key responsibilities and impact.",
      highlights: ["Delivered scalable systems"],
      tags: ["AI", "TypeScript"],
      imageGradient: "from-sky-950 via-zinc-900 to-black",
    };
    updateContent((prev) => ({
      ...prev,
      experiences: [created, ...prev.experiences],
    }));
    setSelectedExpId(newId);
  };

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    updateContent((prev) => ({
      ...prev,
      experiences: prev.experiences.map((e) =>
        e.id === id ? { ...e, ...patch } : e
      ),
    }));
  };

  const deleteExperience = (id: string) => {
    updateContent((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
  };

  // --- Certificates helpers ---
  const activeCert =
    content.certificates.find((c) => c.id === selectedCertId) ??
    content.certificates[0];

  const addCertificate = () => {
    const newId = `cert-${Date.now()}`;
    const created: CertificateItem = {
      id: newId,
      title: "New Certification",
      issuer: "Issuing Organization",
      date: "2026",
      type: "certification",
      credentialId: `CERT-${Math.floor(1000 + Math.random() * 9000)}`,
      accent: "#38bdf8",
    };
    updateContent((prev) => ({
      ...prev,
      certificates: [created, ...prev.certificates],
    }));
    setSelectedCertId(newId);
  };

  const updateCertificate = (id: string, patch: Partial<CertificateItem>) => {
    updateContent((prev) => ({
      ...prev,
      certificates: prev.certificates.map((c) =>
        c.id === id ? { ...c, ...patch } : c
      ),
    }));
  };

  const deleteCertificate = (id: string) => {
    updateContent((prev) => ({
      ...prev,
      certificates: prev.certificates.filter((c) => c.id !== id),
    }));
  };

  // --- Blog helpers ---
  const activeBlog =
    content.blogPosts.find((b) => b.slug === selectedBlogSlug) ??
    content.blogPosts[0];

  const addBlog = () => {
    const title = `New Article ${content.blogPosts.length + 1}`;
    const slug = slugify(title);
    const created: BlogPost = {
      slug,
      title,
      subtitle: "Concise subtitle describing the article.",
      category: "Applied AI",
      date: new Date().toISOString().slice(0, 10),
      featured: true,
      cardTheme: "crimson",
      readTime: "5 min read",
      content: [
        {
          heading: "Introduction",
          body: "Write your technical insights here.",
        },
      ],
      quote: "Engineering is turning complexity into clarity.",
    };
    updateContent((prev) => ({
      ...prev,
      blogPosts: [created, ...prev.blogPosts],
    }));
    setSelectedBlogSlug(slug);
  };

  const updateBlog = (slug: string, patch: Partial<BlogPost>) => {
    updateContent((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.map((b) =>
        b.slug === slug ? { ...b, ...patch } : b
      ),
    }));
  };

  const deleteBlog = (slug: string) => {
    updateContent((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.filter((b) => b.slug !== slug),
    }));
  };

  // --- Gallery helpers ---
  const activeGallery =
    content.galleryItems.find((g) => g.id === selectedGalleryId) ??
    content.galleryItems[0];

  const addGalleryItem = () => {
    const newId = `g-${Date.now()}`;
    const created: GalleryItem = {
      id: newId,
      title: "New Moment",
      tag: "Engineering",
      type: "photo",
      year: "2026",
      aspect: "aspect-[4/5]",
      gradient: "from-zinc-800 via-zinc-900 to-black",
    };
    updateContent((prev) => ({
      ...prev,
      galleryItems: [...prev.galleryItems, created],
    }));
    setSelectedGalleryId(newId);
  };

  const updateGalleryItem = (id: string, patch: Partial<GalleryItem>) => {
    updateContent((prev) => ({
      ...prev,
      galleryItems: prev.galleryItems.map((g) =>
        g.id === id ? { ...g, ...patch } : g
      ),
    }));
  };

  const deleteGalleryItem = (id: string) => {
    updateContent((prev) => ({
      ...prev,
      galleryItems: prev.galleryItems.filter((g) => g.id !== id),
    }));
  };

  if (authState !== "unlocked") {
    return (
      <div className="min-h-screen bg-white dark:bg-[#050507] text-zinc-950 dark:text-white flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-5 pt-24 pb-16">
          <div className="w-full max-w-md rounded-3xl border border-zinc-200 dark:border-white/15 bg-zinc-50/90 dark:bg-[#0b0b0f] p-8 shadow-2xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">Admin Passkey</h1>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Protected portfolio CMS access
                </p>
              </div>
            </div>

            {authState === "checking" ? (
              <p className="font-mono-code text-xs uppercase tracking-widest text-zinc-500 py-4 text-center">
                Checking session...
              </p>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className={LABEL_CLASS}>Enter Passkey</label>
                  <div className="relative">
                    <input
                      type={showPasskey ? "text" : "password"}
                      value={passkeyInput}
                      onChange={(e) => setPasskeyInput(e.target.value)}
                      placeholder="Enter your admin passkey"
                      required
                      autoFocus
                      className={`${INPUT_CLASS} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasskey((prev) => !prev)}
                      aria-label={showPasskey ? "Hide passkey" : "Show passkey"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                    >
                      {showPasskey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {authError && (
                  <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-600 dark:text-rose-400">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 py-3 font-mono-code text-xs font-semibold uppercase tracking-widest hover:scale-[1.01] transition-transform disabled:opacity-60"
                >
                  {authSubmitting ? "Verifying..." : "Unlock Admin Panel"}
                </button>

                <div className="pt-2 text-center">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Portfolio</span>
                  </Link>
                </div>
              </form>
            )}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#050507] text-zinc-950 dark:text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20">
        {/* Top Header & Action Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-200 dark:border-white/10 pb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Portfolio CMS &amp; Admin
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Manage section visibility, profile details, projects, experience,
              certifications, blog posts, and gallery items dynamically.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/15 px-4 py-2.5 font-mono-code text-xs uppercase tracking-wider hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 text-rose-600 dark:text-rose-400 px-4 py-2.5 font-mono-code text-xs uppercase tracking-wider hover:bg-rose-500/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Defaults</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-2.5 font-mono-code text-xs font-semibold uppercase tracking-wider hover:scale-[1.02] transition-transform disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Lock Admin Panel"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/15 px-4 py-2.5 font-mono-code text-xs uppercase tracking-wider hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Toast Banner */}
        {toast && (
          <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
            <Check className="w-4 h-4 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-zinc-200 dark:border-white/10 pb-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
  
  return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-semibold"
                    : "border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: SECTIONS & VISIBILITY */}
        {activeTab === "sections" && (
          <section className="mt-8 space-y-6">
            {/* Active Hero Style Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-white/[0.02] p-5">
              <div>
                <h2 className="text-lg font-bold">Active Hero</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Switch between your Classic 3-Row Hero and Type Garden Hero.{" "}
                  <Link
                    href="/garden-preview"
                    className="underline underline-offset-2 text-zinc-900 dark:text-white hover:opacity-80"
                  >
                    Preview Garden
                  </Link>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {(
                  [
                    { id: "classic", label: "Current (3-Row)" },
                    { id: "garden", label: "Type Garden" },
                  ] as const
                ).map((variant) => {
                  const active = (content.heroVariant ?? "classic") === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={async () => {
                        const res = await saveContent({
                          ...content,
                          heroVariant: variant.id,
                        });
                        if (!res.ok) {
                          showToast(res.error ?? "Please unlock Admin to save.");
                          if (res.error?.includes("Session locked")) setAuthState("locked");
                          return;
                        }
                        showToast(`Active hero switched to "${variant.label}" & saved!`);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer ${
                        active
                          ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white"
                          : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" />}
                      <span>{variant.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Type Garden Customization (Headline, Flower Style, Dark/Light 6-Token Themes & Presets) */}
            <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-white/[0.02] p-5 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">Type Garden Hero Settings</h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Customize the blooming headline, flower style, and 6-token Dark &amp; Light palettes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const res = await saveContent({
                      ...content,
                      garden: {
                        headline: "Gourav",
                        flowerStyle: "rose",
                        darkFlowerStyle: "rose",
                        lightFlowerStyle: "rose",
                        dark: {
                          bg: "#0A0A0A",
                          text: "#F5F2EC",
                          flower: "#FF6B81",
                          highlight: "#FFC2A8",
                          vine: "#7FA58A",
                          accent: "#E8B931",
                        },
                        light: {
                          bg: "#F3F0E9",
                          text: "#171717",
                          flower: "#B8324F",
                          highlight: "#E2725B",
                          vine: "#3F6B4A",
                          accent: "#5A4ED1",
                        },
                      },
                    });
                    if (!res.ok) {
                      showToast(res.error ?? "Please unlock Admin to save.");
                      if (res.error?.includes("Session locked")) setAuthState("locked");
                      return;
                    }
                    showToast("Garden defaults restored & saved!");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-white/15 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="space-y-1.5">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-500">
                    Garden Headline (Space &amp; Enter supported)
                  </span>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <textarea
                      rows={2}
                      value={gardenHeadlineDraft}
                      onChange={(e) => setGardenHeadlineDraft(e.target.value)}
                      onBlur={async () => {
                        if (gardenHeadlineDraft === content.garden.headline) return;
                        const res = await saveContent({
                          ...content,
                          garden: {
                            ...content.garden,
                            headline: gardenHeadlineDraft,
                          },
                        });
                        if (!res.ok) {
                          showToast(res.error ?? "Please unlock Admin to save.");
                        }
                      }}
                      placeholder={"Gourav\nGarg"}
                      className={`${INPUT_CLASS} resize-y min-h-[68px]`}
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await saveContent({
                          ...content,
                          garden: {
                            ...content.garden,
                            headline: gardenHeadlineDraft,
                          },
                        });
                        if (!res.ok) {
                          showToast(res.error ?? "Please unlock Admin to save.");
                          return;
                        }
                        showToast("Garden headline saved!");
                      }}
                      className="self-start sm:self-stretch rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                </label>

                <div className="space-y-1.5">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 block">
                    Flower Style
                  </span>
                  <div className="flex items-center gap-2">
                    {(
                      [
                        { id: "rose", label: "Spiral Rose" },
                        { id: "marigold", label: "Marigold (Genda)" },
                      ] as const
                    ).map((f) => {
                      const active = content.garden.flowerStyle === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={async () => {
                            const res = await saveContent({
                              ...content,
                              garden: { ...content.garden, flowerStyle: f.id },
                            });
                            if (!res.ok) {
                              showToast(res.error ?? "Please unlock Admin to save.");
                              return;
                            }
                            showToast(`Flower style set to "${f.label}" & saved!`);
                          }}
                          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white"
                              : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400"
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Two Side-by-Side Independent Mode Boxes: Dark Mode | Light Mode */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {(
                  [
                    {
                      key: "dark" as const,
                      label: "Dark Mode",
                      sub: "Shown when site is in Dark theme",
                      presets: [
                        {
                          name: "Rose noir",
                          tokens: { bg: "#0A0A0A", text: "#F5F2EC", flower: "#FF6B81", highlight: "#FFC2A8", vine: "#7FA58A", accent: "#E8B931" },
                        },
                        {
                          name: "Midnight",
                          tokens: { bg: "#0D1B4C", text: "#FFFFFF", flower: "#FF5A4E", highlight: "#FFD6CF", vine: "#9FB4FF", accent: "#FFD23F" },
                        },
                        {
                          name: "Citrus",
                          tokens: { bg: "#0E1A12", text: "#FFF6E8", flower: "#FF8A00", highlight: "#FFE2B8", vine: "#1FA463", accent: "#FFD23F" },
                        },
                        {
                          name: "Orchid",
                          tokens: { bg: "#140A1F", text: "#FFFFFF", flower: "#E63CFF", highlight: "#F9D1FF", vine: "#2FB8A6", accent: "#F9D1FF" },
                        },
                        {
                          name: "Moss",
                          tokens: { bg: "#133A2A", text: "#F6F1E7", flower: "#FFB7C5", highlight: "#FFFFFF", vine: "#7FD18B", accent: "#E8B931" },
                        },
                      ],
                    },
                    {
                      key: "light" as const,
                      label: "Light Mode",
                      sub: "Shown when site is in Light theme",
                      presets: [
                        {
                          name: "Paper",
                          tokens: { bg: "#F3F0E9", text: "#171717", flower: "#B8324F", highlight: "#E2725B", vine: "#3F6B4A", accent: "#5A4ED1" },
                        },
                        {
                          name: "Blush",
                          tokens: { bg: "#FAD4D8", text: "#1A1A1A", flower: "#C8102E", highlight: "#FFE3E6", vine: "#274690", accent: "#C8102E" },
                        },
                        {
                          name: "Butter",
                          tokens: { bg: "#FFE9A8", text: "#1A1A1A", flower: "#E4002B", highlight: "#FFC2C2", vine: "#0F5132", accent: "#0F5132" },
                        },
                        {
                          name: "Mono Light",
                          tokens: { bg: "#FFFFFF", text: "#111111", flower: "#111111", highlight: "#71717A", vine: "#52525B", accent: "#111111" },
                        },
                        {
                          name: "Sage",
                          tokens: { bg: "#EDF3EE", text: "#13261A", flower: "#C44569", highlight: "#F8A5C2", vine: "#2E6F40", accent: "#2E6F40" },
                        },
                      ],
                    },
                  ]
                ).map((modeObj) => {
                  const tokens = content.garden[modeObj.key];
                  const isDefaultMode = content.defaultTheme === modeObj.key;
                  const flowerFieldKey =
                    modeObj.key === "dark" ? "darkFlowerStyle" : "lightFlowerStyle";
                  const activeFlower =
                    content.garden[flowerFieldKey] ?? content.garden.flowerStyle;

                  return (
                    <div
                      key={modeObj.key}
                      className={`rounded-2xl border p-4 space-y-4 transition-colors ${
                        isDefaultMode
                          ? "border-zinc-950/35 dark:border-white/35 bg-white dark:bg-black/45 shadow-sm"
                          : "border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-black/25"
                      }`}
                    >
                      {/* Mode Header + Default Mode Toggle */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200/80 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-zinc-900">
                            {modeObj.key === "dark" ? (
                              <Moon className="w-3.5 h-3.5" />
                            ) : (
                              <Sun className="w-3.5 h-3.5" />
                            )}
                          </span>
                          <div>
                            <p className="font-mono-code text-xs font-bold uppercase tracking-wider">
                              {modeObj.label}
                            </p>
                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                              {modeObj.sub}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={async () => {
                            setTheme(modeObj.key);
                            const res = await saveContent({
                              ...content,
                              defaultTheme: modeObj.key,
                            });
                            if (!res.ok) {
                              showToast(res.error ?? "Please unlock Admin to save.");
                              return;
                            }
                            showToast(
                              `${modeObj.label} set as Default Site Mode & saved!`
                            );
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-code text-[10px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                            isDefaultMode
                              ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white"
                              : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400 hover:border-zinc-500 dark:hover:border-white/35"
                          }`}
                        >
                          {isDefaultMode && <Check className="w-3 h-3" />}
                          <span>{isDefaultMode ? "Default Mode" : "Set Default"}</span>
                        </button>
                      </div>

                      {/* Flower Choice for THIS Mode */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500">
                          Flower Style ({modeObj.label})
                        </span>
                        <div className="inline-flex items-center gap-1 rounded-full border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-zinc-900 p-0.5">
                          {(["rose", "marigold"] as const).map((style) => {
                            const active = activeFlower === style;
                            return (
                              <button
                                key={style}
                                type="button"
                                onClick={async () => {
                                  const res = await saveContent({
                                    ...content,
                                    garden: {
                                      ...content.garden,
                                      [flowerFieldKey]: style,
                                    },
                                  });
                                  if (!res.ok) {
                                    showToast(res.error ?? "Please unlock Admin to save.");
                                    return;
                                  }
                                  showToast(
                                    `${modeObj.label} flower set to "${style}" & saved!`
                                  );
                                }}
                                className={`rounded-full px-3 py-1 font-mono-code text-[10px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                                  active
                                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                                    : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                                }`}
                              >
                                {style}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Live Mini Theme Preview Strip */}
                      <div
                        className="rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 flex items-center justify-between gap-3"
                        style={{ backgroundColor: tokens.bg, color: tokens.text }}
                      >
                        <span className="font-editorial font-bold text-lg tracking-tight">
                          {content.garden.headline || "Gourav"}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {(["flower", "highlight", "vine", "accent"] as const).map((k) => (
                            <span
                              key={k}
                              title={k}
                              className="h-4 w-4 rounded-full border border-black/15"
                              style={{ backgroundColor: tokens[k] }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Theme Presets scoped STRICTLY to this Mode */}
                      <div className="space-y-2">
                        <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500 block">
                          Choose {modeObj.label} Theme Preset
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {modeObj.presets.map((preset) => {
                            const isActivePreset =
                              tokens.bg.toLowerCase() === preset.tokens.bg.toLowerCase() &&
                              tokens.flower.toLowerCase() === preset.tokens.flower.toLowerCase();
                            return (
                              <button
                                key={preset.name}
                                type="button"
                                onClick={async () => {
                                  const res = await saveContent({
                                    ...content,
                                    garden: {
                                      ...content.garden,
                                      [modeObj.key]: preset.tokens,
                                    },
                                  });
                                  if (!res.ok) {
                                    showToast(res.error ?? "Please unlock Admin to save.");
                                    return;
                                  }
                                  showToast(
                                    `${modeObj.label} theme set to "${preset.name}" & saved!`
                                  );
                                }}
                                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                                  isActivePreset
                                    ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                                    : "border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-500 dark:hover:border-white/40"
                                }`}
                              >
                                <span
                                  className="h-3 w-3 rounded-full border border-black/20"
                                  style={{ backgroundColor: preset.tokens.bg }}
                                />
                                <span
                                  className="h-2 w-2 rounded-full -ml-2.5"
                                  style={{ backgroundColor: preset.tokens.flower }}
                                />
                                <span>{preset.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 6 Editable Color Tokens */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 border-t border-zinc-200/80 dark:border-white/10">
                        {(
                          [
                            ["bg", "Background"],
                            ["text", "Text"],
                            ["flower", "Flower"],
                            ["highlight", "Highlight"],
                            ["vine", "Vine / Leaf"],
                            ["accent", "Accent"],
                          ] as const
                        ).map(([tok, label]) => (
                          <label key={tok} className="space-y-1">
                            <span className="text-[10px] font-mono-code uppercase tracking-wider text-zinc-500">
                              {label}
                            </span>
                            <div className="flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-white/15 bg-white dark:bg-zinc-900 px-2 py-1">
                              <input
                                type="color"
                                value={tokens[tok]}
                                onChange={(e) =>
                                  saveContent({
                                    ...content,
                                    garden: {
                                      ...content.garden,
                                      [modeObj.key]: {
                                        ...tokens,
                                        [tok]: e.target.value,
                                      },
                                    },
                                  })
                                }
                                className="h-5 w-5 rounded border-0 bg-transparent p-0 cursor-pointer shrink-0"
                              />
                              <input
                                type="text"
                                value={tokens[tok]}
                                onChange={(e) =>
                                  saveContent({
                                    ...content,
                                    garden: {
                                      ...content.garden,
                                      [modeObj.key]: {
                                        ...tokens,
                                        [tok]: e.target.value,
                                      },
                                    },
                                  })
                                }
                                className="w-full bg-transparent font-mono-code text-[11px] uppercase focus:outline-none"
                              />
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Synced Portfolio Stats (Landing Page + Projects Page) */}
            <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-white/[0.02] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold">Portfolio Stats (Synced)</h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Single source of truth synced across the Landing Page and <code>/projects</code>. Currently{" "}
                    <strong>{content.projects.length}</strong> projects in archive.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {(
                  [
                    { key: "projectsCount", label: "Projects Count", placeholder: "15+" },
                    { key: "yearsExperience", label: "Years Experience", placeholder: "1+" },
                    { key: "toolsCount", label: "Tools & Tech", placeholder: "40+" },
                    { key: "cgpa", label: "CGPA (/10)", placeholder: "9.0" },
                    { key: "activeDeployments", label: "Active Deployments", placeholder: "4+" },
                  ] as const
                ).map((field) => (
                  <label key={field.key} className="space-y-1">
                    <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500">
                      {field.label}
                    </span>
                    <input
                      type="text"
                      value={content.stats?.[field.key] ?? ""}
                      placeholder={field.placeholder}
                      onChange={(e) =>
                        saveContent({
                          ...content,
                          stats: {
                            ...content.stats,
                            [field.key]: e.target.value,
                          },
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Default Site Theme Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-white/[0.02] p-5">
              <div>
                <h2 className="text-lg font-bold">Default Site Theme</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Choose whether visitors see Black (Dark) or White (Light) theme by default.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {(["dark", "light"] as const).map((mode) => {
                  const active = content.defaultTheme === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={async () => {
                        setTheme(mode);
                        const res = await saveContent({
                          ...content,
                          defaultTheme: mode,
                        });
                        if (!res.ok) {
                          showToast(res.error ?? "Please unlock Admin to save.");
                          if (res.error?.includes("Session locked")) setAuthState("locked");
                          return;
                        }
                        showToast(
                          `Default theme set to ${mode === "dark" ? "Black (Dark)" : "White (Light)"} & saved!`
                        );
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-xs font-semibold uppercase tracking-wider border transition-all ${
                        active
                          ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white"
                          : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                      }`}
                    >
                      {mode === "dark" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                      <span>{mode === "dark" ? "Black (Dark)" : "White (Light)"}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preloader Greetings Manager (Pick 1 Active) */}
            <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-white/[0.02] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">Preloader Greeting</h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Click one greeting to display on the loading screen. Only the selected greeting is shown.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const defaults = ["नमस्ते", "Hello", "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ"];
                    const res = await saveContent({
                      ...content,
                      preloaderGreetings: defaults,
                      activePreloaderGreeting: defaults[0],
                    });
                    if (!res.ok) {
                      showToast(res.error ?? "Please unlock Admin to save.");
                      if (res.error?.includes("Session locked")) setAuthState("locked");
                      return;
                    }
                    showToast("Preloader greetings reset to defaults & saved!");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-white/15 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {(content.preloaderGreetings ?? []).map((word, idx) => {
                  const isActive =
                    (content.activePreloaderGreeting || content.preloaderGreetings?.[0]) === word;
                  return (
                    <div
                      key={`${word}-${idx}`}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white shadow-sm"
                          : "border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-500 dark:hover:border-white/35"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={async () => {
                          const res = await saveContent({
                            ...content,
                            activePreloaderGreeting: word,
                          });
                          if (!res.ok) {
                            showToast(res.error ?? "Please unlock Admin to save.");
                            if (res.error?.includes("Session locked")) setAuthState("locked");
                            return;
                          }
                          showToast(`Active preloader set to "${word}" & saved!`);
                        }}
                        className="inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {isActive && <Check className="w-3.5 h-3.5" />}
                        <span>{word}</span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${word}`}
                        onClick={async () => {
                          const nextList = (content.preloaderGreetings ?? []).filter(
                            (_, i) => i !== idx
                          );
                          if (nextList.length === 0) {
                            showToast("Keep at least one preloader greeting.");
                            return;
                          }
                          const nextActive =
                            content.activePreloaderGreeting === word
                              ? nextList[0]
                              : content.activePreloaderGreeting;
                          const res = await saveContent({
                            ...content,
                            preloaderGreetings: nextList,
                            activePreloaderGreeting: nextActive,
                          });
                          if (!res.ok) {
                            showToast(res.error ?? "Please unlock Admin to save.");
                            if (res.error?.includes("Session locked")) setAuthState("locked");
                            return;
                          }
                          showToast(`Removed "${word}" & saved!`);
                        }}
                        className={`ml-1 transition-colors ${
                          isActive
                            ? "text-white/60 hover:text-white dark:text-zinc-500 dark:hover:text-zinc-950"
                            : "text-zinc-400 hover:text-red-500"
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const trimmed = newGreeting.trim();
                  if (!trimmed) return;
                  const nextList = [...(content.preloaderGreetings ?? []), trimmed];
                  const res = await saveContent({
                    ...content,
                    preloaderGreetings: nextList,
                  });
                  if (!res.ok) {
                    showToast(res.error ?? "Please unlock Admin to save.");
                    if (res.error?.includes("Session locked")) setAuthState("locked");
                    return;
                  }
                  setNewGreeting("");
                  showToast(`Added "${trimmed}" & saved!`);
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="text"
                  value={newGreeting}
                  onChange={(e) => setNewGreeting(e.target.value)}
                  placeholder="Add greeting option (e.g. Bonjour, ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ)"
                  className="flex-1 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-900 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-4 py-2 text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Option</span>
                </button>
              </form>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Section Visibility</h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Toggle any homepage section on or off without affecting its
                  layout or design.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAllSections(true)}
                  className="rounded-full border border-zinc-200 dark:border-white/15 px-3.5 py-1.5 font-mono-code text-[11px] uppercase tracking-wider hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  Enable All
                </button>
                <button
                  type="button"
                  onClick={() => setAllSections(false)}
                  className="rounded-full border border-zinc-200 dark:border-white/15 px-3.5 py-1.5 font-mono-code text-[11px] uppercase tracking-wider hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  Hide All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SECTION_ITEMS.map((item) => {
                const enabled = content.sectionVisibility[item.key];
  
  return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-white/[0.02] p-5"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {enabled ? (
                          <Eye className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-zinc-400" />
                        )}
                        <h3 className="font-semibold text-sm sm:text-base">
                          {item.label}
                        </h3>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => toggleSection(item.key)}
                      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                        enabled
                          ? "bg-emerald-500"
                          : "bg-zinc-300 dark:bg-zinc-700"
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                          enabled ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: PROFILE & LINKS */}
        {activeTab === "profile" && (
          <section className="mt-8 rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-white/[0.02] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold">Profile &amp; Social Links</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Updates Hero bio blurbs, availability badge, footer copyright,
                and social links.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={LABEL_CLASS}>Full Name</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={content.profile.name}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, name: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Brand Title</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={content.profile.brandTitle}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, brandTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Role Title</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={content.profile.roleTitle}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, roleTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Location</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={content.profile.location}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, location: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Email</label>
                <input
                  type="email"
                  className={INPUT_CLASS}
                  value={content.profile.email}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, email: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Availability Badge Text</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={content.profile.availabilityText}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        availabilityText: e.target.value,
                      },
                    }))
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={LABEL_CLASS}>Hero Bio Left</label>
                <textarea
                  rows={3}
                  className={INPUT_CLASS}
                  value={content.profile.bioLeft}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, bioLeft: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Hero Bio Right</label>
                <textarea
                  rows={3}
                  className={INPUT_CLASS}
                  value={content.profile.bioRight}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, bioRight: e.target.value },
                    }))
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-zinc-200 dark:border-white/10">
              <div>
                <label className={LABEL_CLASS}>GitHub URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={content.profile.githubUrl}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, githubUrl: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>LinkedIn URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={content.profile.linkedinUrl}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, linkedinUrl: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Instagram URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={content.profile.instagramUrl}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        instagramUrl: e.target.value,
                      },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Workspace URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={content.profile.workspaceUrl}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        workspaceUrl: e.target.value,
                      },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>X (Twitter) URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={content.profile.xUrl}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        xUrl: e.target.value,
                      },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Discord Username</label>
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={content.profile.discordHandle}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        discordHandle: e.target.value,
                      },
                    }))
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Spotify URL</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={content.profile.spotifyUrl}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        spotifyUrl: e.target.value,
                      },
                    }))
                  }
                />
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: PROJECTS MANAGER */}
        {activeTab === "projects" && (
          <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Projects ({content.projects.length})
                </h2>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-2">
                {content.projects.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedProjectId(p.id)}
                    className={`cursor-pointer rounded-2xl border p-4 transition-colors flex items-center justify-between gap-2 ${
                      activeProject?.id === p.id
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-zinc-200 dark:border-white/10 hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono-code text-[10px] text-zinc-500">
                        {p.index} // {p.year}
                      </span>
                      <p className="font-semibold text-sm truncate">
                        {p.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteProject(p.id);
                      }}
                      aria-label={`Delete ${p.title}`}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              {activeProject ? (
                <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-white/[0.02] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">
                      Edit Project ({activeProject.index})
                    </h3>
                    <span className="font-mono-code text-xs text-zinc-500">
                      slug: {activeProject.slug}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Title</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeProject.title}
                        onChange={(e) =>
                          updateProject(activeProject.id, {
                            title: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Category</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeProject.category}
                        onChange={(e) =>
                          updateProject(activeProject.id, {
                            category: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Realm</label>
                      <select
                        className={INPUT_CLASS}
                        value={activeProject.realm}
                        onChange={(e) =>
                          updateProject(activeProject.id, {
                            realm: e.target.value as ProjectItem["realm"],
                          })
                        }
                      >
                        <option value="Artificial Intelligence">
                          Artificial Intelligence
                        </option>
                        <option value="Software Architecture">
                          Software Architecture
                        </option>
                        <option value="More">More</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Year</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeProject.year}
                        onChange={(e) =>
                          updateProject(activeProject.id, {
                            year: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Status</label>
                      <select
                        className={INPUT_CLASS}
                        value={activeProject.status}
                        onChange={(e) =>
                          updateProject(activeProject.id, {
                            status: e.target.value as ProjectItem["status"],
                          })
                        }
                      >
                        <option value="done">done</option>
                        <option value="ongoing">ongoing</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Accent Color (Hex)</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeProject.accentColor}
                        onChange={(e) =>
                          updateProject(activeProject.id, {
                            accentColor: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Short Description</label>
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={activeProject.shortDescription}
                      onChange={(e) =>
                        updateProject(activeProject.id, {
                          shortDescription: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Description</label>
                    <textarea
                      rows={3}
                      className={INPUT_CLASS}
                      value={activeProject.description}
                      onChange={(e) =>
                        updateProject(activeProject.id, {
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>
                        Tech Stack (comma separated)
                      </label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeProject.techStack.join(", ")}
                        onChange={(e) =>
                          updateProject(activeProject.id, {
                            techStack: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>GitHub URL</label>
                      <input
                        type="url"
                        className={INPUT_CLASS}
                        value={activeProject.githubUrl}
                        onChange={(e) =>
                          updateProject(activeProject.id, {
                            githubUrl: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  No projects yet. Click Add to create one.
                </p>
              )}
            </div>
          </section>
        )}

        {/* TAB 4: EXPERIENCE MANAGER */}
        {activeTab === "experience" && (
          <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Experience ({content.experiences.length})
                </h2>
                <button
                  type="button"
                  onClick={addExperience}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-2">
                {content.experiences.map((exp) => (
                  <div
                    key={exp.id}
                    onClick={() => setSelectedExpId(exp.id)}
                    className={`cursor-pointer rounded-2xl border p-4 transition-colors flex items-center justify-between gap-2 ${
                      activeExp?.id === exp.id
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-zinc-200 dark:border-white/10 hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono-code text-[10px] text-zinc-500">
                        {exp.category} • {exp.period}
                      </span>
                      <p className="font-semibold text-sm truncate">
                        {exp.role}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteExperience(exp.id);
                      }}
                      aria-label={`Delete ${exp.role}`}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              {activeExp ? (
                <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-white/[0.02] p-6 space-y-4">
                  <h3 className="text-lg font-bold">Edit Role</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Role</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeExp.role}
                        onChange={(e) =>
                          updateExperience(activeExp.id, {
                            role: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Organization</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeExp.organization}
                        onChange={(e) =>
                          updateExperience(activeExp.id, {
                            organization: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Period</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeExp.period}
                        onChange={(e) =>
                          updateExperience(activeExp.id, {
                            period: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Category</label>
                      <select
                        className={INPUT_CLASS}
                        value={activeExp.category}
                        onChange={(e) =>
                          updateExperience(activeExp.id, {
                            category: e.target.value as ExperienceItem["category"],
                          })
                        }
                      >
                        <option value="Journey">Journey</option>
                        <option value="Experience">Experience</option>
                        <option value="Education">Education</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Description</label>
                    <textarea
                      rows={3}
                      className={INPUT_CLASS}
                      value={activeExp.description}
                      onChange={(e) =>
                        updateExperience(activeExp.id, {
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={activeExp.tags.join(", ")}
                      onChange={(e) =>
                        updateExperience(activeExp.id, {
                          tags: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  No experience entries yet.
                </p>
              )}
            </div>
          </section>
        )}

        {/* TAB 5: CERTIFICATES & AWARDS MANAGER */}
        {activeTab === "certificates" && (
          <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Certificates ({content.certificates.length})
                </h2>
                <button
                  type="button"
                  onClick={addCertificate}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-2">
                {content.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    onClick={() => setSelectedCertId(cert.id)}
                    className={`cursor-pointer rounded-2xl border p-4 transition-colors flex items-center justify-between gap-2 ${
                      activeCert?.id === cert.id
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-zinc-200 dark:border-white/10 hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono-code text-[10px] text-zinc-500">
                        {cert.type} • {cert.date}
                      </span>
                      <p className="font-semibold text-sm truncate">
                        {cert.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCertificate(cert.id);
                      }}
                      aria-label={`Delete ${cert.title}`}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              {activeCert ? (
                <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-white/[0.02] p-6 space-y-4">
                  <h3 className="text-lg font-bold">
                    Edit Certification / Award
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Title</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeCert.title}
                        onChange={(e) =>
                          updateCertificate(activeCert.id, {
                            title: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Issuer</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeCert.issuer}
                        onChange={(e) =>
                          updateCertificate(activeCert.id, {
                            issuer: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Date</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeCert.date}
                        onChange={(e) =>
                          updateCertificate(activeCert.id, {
                            date: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Type</label>
                      <select
                        className={INPUT_CLASS}
                        value={activeCert.type}
                        onChange={(e) =>
                          updateCertificate(activeCert.id, {
                            type: e.target.value as CertificateItem["type"],
                          })
                        }
                      >
                        <option value="certification">certification</option>
                        <option value="award">award</option>
                        <option value="competition">competition</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Credential ID</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeCert.credentialId}
                        onChange={(e) =>
                          updateCertificate(activeCert.id, {
                            credentialId: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Accent Color (Hex)</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeCert.accent}
                        onChange={(e) =>
                          updateCertificate(activeCert.id, {
                            accent: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  No certifications yet.
                </p>
              )}
            </div>
          </section>
        )}

        {/* TAB 6: BLOG POSTS MANAGER */}
        {activeTab === "blog" && (
          <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Blog Posts ({content.blogPosts.length})
                </h2>
                <button
                  type="button"
                  onClick={addBlog}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-2">
                {content.blogPosts.map((post) => (
                  <div
                    key={post.slug}
                    onClick={() => setSelectedBlogSlug(post.slug)}
                    className={`cursor-pointer rounded-2xl border p-4 transition-colors flex items-center justify-between gap-2 ${
                      activeBlog?.slug === post.slug
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-zinc-200 dark:border-white/10 hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono-code text-[10px] text-zinc-500">
                        {post.category} • {post.date}
                      </span>
                      <p className="font-semibold text-sm truncate">
                        {post.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteBlog(post.slug);
                      }}
                      aria-label={`Delete ${post.title}`}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              {activeBlog ? (
                <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-white/[0.02] p-6 space-y-4">
                  <h3 className="text-lg font-bold">Edit Article</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Title</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeBlog.title}
                        onChange={(e) =>
                          updateBlog(activeBlog.slug, {
                            title: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Category</label>
                      <select
                        className={INPUT_CLASS}
                        value={activeBlog.category}
                        onChange={(e) =>
                          updateBlog(activeBlog.slug, {
                            category: e.target.value as BlogPost["category"],
                          })
                        }
                      >
                        <option value="Applied AI">Applied AI</option>
                        <option value="Software Dev">Software Dev</option>
                        <option value="About Me">About Me</option>
                        <option value="More">More</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Date</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeBlog.date}
                        onChange={(e) =>
                          updateBlog(activeBlog.slug, { date: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Read Time</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeBlog.readTime}
                        onChange={(e) =>
                          updateBlog(activeBlog.slug, {
                            readTime: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Card Theme</label>
                      <select
                        className={INPUT_CLASS}
                        value={activeBlog.cardTheme}
                        onChange={(e) =>
                          updateBlog(activeBlog.slug, {
                            cardTheme: e.target.value as BlogPost["cardTheme"],
                          })
                        }
                      >
                        <option value="crimson">crimson</option>
                        <option value="yellow">yellow</option>
                        <option value="teal">teal</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Quote</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeBlog.quote}
                        onChange={(e) =>
                          updateBlog(activeBlog.slug, { quote: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Subtitle</label>
                    <textarea
                      rows={2}
                      className={INPUT_CLASS}
                      value={activeBlog.subtitle}
                      onChange={(e) =>
                        updateBlog(activeBlog.slug, {
                          subtitle: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              ) : (
                <p className="text-sm text-zinc-500">No blog posts yet.</p>
              )}
            </div>
          </section>
        )}

        {/* TAB 7: GALLERY MANAGER */}
        {activeTab === "gallery" && (
          <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Gallery ({content.galleryItems.length})
                </h2>
                <button
                  type="button"
                  onClick={addGalleryItem}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3.5 py-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-2">
                {content.galleryItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedGalleryId(item.id)}
                    className={`cursor-pointer rounded-2xl border p-4 transition-colors flex items-center justify-between gap-2 ${
                      activeGallery?.id === item.id
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-zinc-200 dark:border-white/10 hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono-code text-[10px] text-zinc-500">
                        {item.tag} • {item.year}
                      </span>
                      <p className="font-semibold text-sm truncate">
                        {item.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteGalleryItem(item.id);
                      }}
                      aria-label={`Delete ${item.title}`}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              {activeGallery ? (
                <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-white/[0.02] p-6 space-y-4">
                  <h3 className="text-lg font-bold">Edit Gallery Item</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Title</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeGallery.title}
                        onChange={(e) =>
                          updateGalleryItem(activeGallery.id, {
                            title: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Tag</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeGallery.tag}
                        onChange={(e) =>
                          updateGalleryItem(activeGallery.id, {
                            tag: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Type</label>
                      <select
                        className={INPUT_CLASS}
                        value={activeGallery.type}
                        onChange={(e) =>
                          updateGalleryItem(activeGallery.id, {
                            type: e.target.value as GalleryItem["type"],
                          })
                        }
                      >
                        <option value="photo">photo</option>
                        <option value="video">video</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Year</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeGallery.year}
                        onChange={(e) =>
                          updateGalleryItem(activeGallery.id, {
                            year: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Aspect Ratio Class</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeGallery.aspect}
                        onChange={(e) =>
                          updateGalleryItem(activeGallery.id, {
                            aspect: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Gradient Class</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeGallery.gradient}
                        onChange={(e) =>
                          updateGalleryItem(activeGallery.id, {
                            gradient: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  No gallery items yet.
                </p>
              )}
            </div>
          </section>
        )}
        {/* TAB 8: 3D FEATURE CUBES MANAGER */}
        {activeTab === "cubes" && (() => {
          const activeCube =
            content.featureCubes.find((c) => c.id === selectedCubeId) ??
            content.featureCubes[0];

          const addCube = () => {
            const nextNum = String(content.featureCubes.length + 1).padStart(2, "0");
            const id = `cube-${Date.now()}`;
            const created: FeatureCubeItem = {
              id,
              number: nextNum,
              title: "New Featured Pillar",
              description: "Describe this capability or featured project highlight.",
              skills: ["React", "TypeScript", "Python", "AI / ML", "Node.js", "Cloud"],
              wipeColor: "bg-emerald-500",
              cubeSide: content.featureCubes.length % 2 === 0 ? "left" : "right",
              faceLabels: ["APP", "AI", "CODE", "DATA", "CLOUD", "UI"],
            };
            updateContent((prev) => ({
              ...prev,
              featureCubes: [...prev.featureCubes, created],
            }));
            setSelectedCubeId(id);
          };

          const updateCube = (id: string, patch: Partial<FeatureCubeItem>) => {
            updateContent((prev) => ({
              ...prev,
              featureCubes: prev.featureCubes.map((c) =>
                c.id === id ? { ...c, ...patch } : c
              ),
            }));
          };

          const deleteCube = (id: string) => {
            updateContent((prev) => ({
              ...prev,
              featureCubes: prev.featureCubes.filter((c) => c.id !== id),
            }));
          };

          return (
            <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-3">
                <button
                  type="button"
                  onClick={addCube}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-dashed border-zinc-300 dark:border-white/20 py-3 font-mono-code text-xs uppercase tracking-wider hover:border-zinc-950 dark:hover:border-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Feature Cube</span>
                </button>
                <div className="space-y-2">
                  {content.featureCubes.map((cube) => {
                    const isSelected = activeCube?.id === cube.id;
                    return (
                      <button
                        key={cube.id}
                        type="button"
                        onClick={() => setSelectedCubeId(cube.id)}
                        className={`w-full text-left rounded-2xl border p-4 transition-all ${
                          isSelected
                            ? "border-zinc-950 dark:border-white bg-zinc-100 dark:bg-white/10"
                            : "border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/25"
                        }`}
                      >
                        <p className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-500">
                          FEATURE — {cube.number} · {cube.cubeSide}
                        </p>
                        <p className="font-bold text-sm mt-1 truncate">{cube.title}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-8 rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-white/[0.02] p-6 space-y-5">
                {activeCube ? (
                  <>
                    <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
                      <div>
                        <h2 className="text-lg font-bold">Edit Feature Cube</h2>
                        <p className="text-xs text-zinc-500">
                          Customize text, cube side, 6 face labels, and 6 hover badges. Remember to click Save Changes.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteCube(activeCube.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 text-rose-600 dark:text-rose-400 px-3 py-1.5 font-mono-code text-[11px] uppercase hover:bg-rose-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className={LABEL_CLASS}>Feature Number</label>
                        <input
                          type="text"
                          className={INPUT_CLASS}
                          value={activeCube.number}
                          onChange={(e) => updateCube(activeCube.id, { number: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Cube Side</label>
                        <select
                          className={INPUT_CLASS}
                          value={activeCube.cubeSide}
                          onChange={(e) =>
                            updateCube(activeCube.id, {
                              cubeSide: e.target.value === "right" ? "right" : "left",
                            })
                          }
                        >
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Badge Wipe Color</label>
                        <select
                          className={INPUT_CLASS}
                          value={activeCube.wipeColor}
                          onChange={(e) => updateCube(activeCube.id, { wipeColor: e.target.value })}
                        >
                          <option value="bg-emerald-500">Emerald</option>
                          <option value="bg-sky-500">Sky Blue</option>
                          <option value="bg-amber-500">Amber</option>
                          <option value="bg-rose-500">Rose</option>
                          <option value="bg-violet-500">Violet</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className={LABEL_CLASS}>Title</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeCube.title}
                        onChange={(e) => updateCube(activeCube.id, { title: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS}>Description</label>
                      <textarea
                        rows={3}
                        className={INPUT_CLASS}
                        value={activeCube.description}
                        onChange={(e) => updateCube(activeCube.id, { description: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS}>6 Cube Face Labels (comma-separated)</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeCube.faceLabels.join(", ")}
                        onChange={(e) => {
                          const parts = e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean);
                          const padded: [string, string, string, string, string, string] = [
                            parts[0] || "AI",
                            parts[1] || "NN",
                            parts[2] || "LLM",
                            parts[3] || "DATA",
                            parts[4] || "CODE",
                            parts[5] || "ML",
                          ];
                          updateCube(activeCube.id, { faceLabels: padded });
                        }}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS}>Skill / Highlight Badges (comma-separated)</label>
                      <input
                        type="text"
                        className={INPUT_CLASS}
                        value={activeCube.skills.join(", ")}
                        onChange={(e) =>
                          updateCube(activeCube.id, {
                            skills: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-zinc-500">No feature cubes yet. Click Add Feature Cube to create one.</p>
                )}
              </div>
            </section>
          );
        })()}
      </main>
    </div>
  );
}
