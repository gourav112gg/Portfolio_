import {
  BLOG_POSTS,
  BlogPost,
  CERTIFICATES,
  CertificateItem,
  EXPERIENCES,
  ExperienceItem,
  GALLERY_ITEMS,
  PROJECTS,
  ProjectItem,
  SOCIAL_LINKS,
} from "@/data/portfolio";

export interface ProfileContent {
  name: string;
  brandTitle: string;
  roleTitle: string;
  location: string;
  email: string;
  bioLeft: string;
  bioRight: string;
  availabilityText: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  xUrl: string;
  discordHandle: string;
  spotifyUrl: string;
  workspaceUrl: string;
}

export interface SectionVisibility {
  preloader: boolean;
  hero: boolean;
  coreFocus: boolean;
  statsAndAbout: boolean;
  featureCubes: boolean;
  featuredProjects: boolean;
  journey: boolean;
  certifications: boolean;
  telemetry: boolean;
  architectingBox: boolean;
  gallery: boolean;
  latestStories: boolean;
  ctaAndMarquees: boolean;
  footer: boolean;
}

export type GalleryItem = {
  id: string;
  title: string;
  tag: string;
  type: "photo" | "video";
  year: string;
  aspect: string;
  gradient: string;
};

export interface FeatureCubeItem {
  id: string;
  number: string;
  title: string;
  description: string;
  skills: string[];
  wipeColor: string;
  cubeSide: "left" | "right";
  faceLabels: [string, string, string, string, string, string];
}

export const DEFAULT_FEATURE_CUBES: FeatureCubeItem[] = [
  {
    id: "zanqir",
    number: "01",
    title: "Zanqir",
    description:
      "Verified campus marketplace to buy, sell, rent, exchange, and borrow directly with trusted students on campus.",
    skills: [
      "Verified Campus",
      "Buy & Sell",
      "Rent & Borrow",
      "Exchange",
      "Rust + Postgres",
      "Kotlin + Firebase",
    ],
    wipeColor: "bg-emerald-500",
    cubeSide: "left",
    faceLabels: ["ZANQIR", "REACT", "KOTLIN", "RUST", "POSTGRES", "FIREBASE"],
  },
  {
    id: "vendoros",
    number: "02",
    title: "VendorOS",
    description:
      "AI-powered operations platform for small manufacturers, built in a six-person team. Owned the Super Admin Portal and security layer.",
    skills: [
      "Super Admin Portal",
      "JWT & RBAC",
      "AES-256-GCM",
      "Razorpay Webhooks",
      "Google Gemini",
      "PRD & TRD",
    ],
    wipeColor: "bg-sky-500",
    cubeSide: "right",
    faceLabels: ["VENDOROS", "REACT", "NODE", "MONGODB", "GEMINI", "RBAC"],
  },
  {
    id: "airqr",
    number: "03",
    title: "AirQR",
    description:
      "Fully offline peer-to-peer file transfer through fountain-coded animated QR codes with SHA-256 integrity verification.",
    skills: [
      "100% Offline",
      "Fountain Codes",
      "Animated QR",
      "SHA-256 Integrity",
      "Vite + React",
      "Capacitor",
    ],
    wipeColor: "bg-amber-500",
    cubeSide: "left",
    faceLabels: ["AIRQR", "OFFLINE", "REACT", "VITE", "BC-UR", "SHA-256"],
  },
];

export const DEFAULT_PRELOADER_GREETINGS: string[] = [
  "नमस्ते",
  "Hello",
  "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ",
];

export type HeroVariant = "classic" | "garden";
export type GardenFlowerStyle = "rose" | "marigold";

export interface GardenThemeTokens {
  bg: string;
  text: string;
  flower: string;
  highlight: string;
  vine: string;
  accent: string;
}

export interface GardenSettings {
  headline: string;
  flowerStyle: GardenFlowerStyle;
  darkFlowerStyle: GardenFlowerStyle;
  lightFlowerStyle: GardenFlowerStyle;
  dark: GardenThemeTokens;
  light: GardenThemeTokens;
}

export const DEFAULT_GARDEN_DARK: GardenThemeTokens = {
  bg: "#0A0A0A",
  text: "#F5F2EC",
  flower: "#FF6B81",
  highlight: "#FFC2A8",
  vine: "#7FA58A",
  accent: "#E8B931",
};

export const DEFAULT_GARDEN_LIGHT: GardenThemeTokens = {
  bg: "#F3F0E9",
  text: "#171717",
  flower: "#B8324F",
  highlight: "#E2725B",
  vine: "#3F6B4A",
  accent: "#5A4ED1",
};

export const DEFAULT_GARDEN_SETTINGS: GardenSettings = {
  headline: "Gourav",
  flowerStyle: "rose",
  darkFlowerStyle: "rose",
  lightFlowerStyle: "rose",
  dark: DEFAULT_GARDEN_DARK,
  light: DEFAULT_GARDEN_LIGHT,
};

export interface PortfolioStats {
  cgpa: string;
  projectsCount: string;
  yearsExperience: string;
  toolsCount: string;
  activeDeployments: string;
}

export const DEFAULT_PORTFOLIO_STATS: PortfolioStats = {
  cgpa: "9.0",
  projectsCount: "15+",
  yearsExperience: "1+",
  toolsCount: "40+",
  activeDeployments: "4+",
};

export interface PortfolioContent {
  defaultTheme: "dark" | "light";
  heroVariant: HeroVariant;
  garden: GardenSettings;
  stats: PortfolioStats;
  activePreloaderGreeting: string;
  preloaderGreetings: string[];
  profile: ProfileContent;
  sectionVisibility: SectionVisibility;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  certificates: CertificateItem[];
  blogPosts: BlogPost[];
  galleryItems: GalleryItem[];
  featureCubes: FeatureCubeItem[];
}

export const DEFAULT_SECTION_VISIBILITY: SectionVisibility = {
  preloader: true,
  hero: true,
  coreFocus: true,
  statsAndAbout: true,
  featureCubes: true,
  featuredProjects: true,
  journey: true,
  certifications: true,
  telemetry: false,
  architectingBox: true,
  gallery: true,
  latestStories: true,
  ctaAndMarquees: true,
  footer: true,
};

export const DEFAULT_PROFILE_CONTENT: ProfileContent = {
  name: "Gourav Garg",
  brandTitle: "Gourav Garg",
  roleTitle: "AI & Software Engineer",
  location: "Punjab, India",
  email: "garggourav647@gmail.com",
  bioLeft:
    "HI, I'M GOURAV GARG. B.TECH CS (AI & DS) STUDENT SHIPPING FULL-STACK & AI PRODUCTS.",
  bioRight:
    "B.Tech student building AI products and full-stack apps, from first sketch to live deployment. Currently building Zanqir.",
  availabilityText: "BUILDING ZANQIR",
  githubUrl: "https://github.com/gourav112gg",
  linkedinUrl: "https://www.linkedin.com/in/gourav-garg-418926304",
  instagramUrl: "https://www.instagram.com/var_gouravx",
  xUrl: "https://x.com/ntgourav",
  discordHandle: "510432",
  spotifyUrl: "https://open.spotify.com/user/31kl3vddq2meigbwzefkzii5ou2y",
  workspaceUrl: "https://gouravsworkplace.vercel.app",
};

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  defaultTheme: "dark",
  heroVariant: "garden",
  garden: DEFAULT_GARDEN_SETTINGS,
  stats: DEFAULT_PORTFOLIO_STATS,
  activePreloaderGreeting: DEFAULT_PRELOADER_GREETINGS[0],
  preloaderGreetings: DEFAULT_PRELOADER_GREETINGS,
  profile: DEFAULT_PROFILE_CONTENT,
  sectionVisibility: DEFAULT_SECTION_VISIBILITY,
  projects: PROJECTS,
  experiences: EXPERIENCES,
  certificates: CERTIFICATES,
  blogPosts: BLOG_POSTS,
  galleryItems: [...GALLERY_ITEMS],
  featureCubes: DEFAULT_FEATURE_CUBES,
};

export function mergePortfolioContent(
  partial?: Partial<PortfolioContent> | null
): PortfolioContent {
  if (!partial || typeof partial !== "object") {
    return DEFAULT_PORTFOLIO_CONTENT;
  }

  const mergedGreetings =
    Array.isArray(partial.preloaderGreetings) &&
    partial.preloaderGreetings.some((g) => typeof g === "string" && g.trim())
      ? partial.preloaderGreetings
          .filter((g) => typeof g === "string" && g.trim())
          .map((g) => g.trim())
      : DEFAULT_PRELOADER_GREETINGS;

  const activeGreeting =
    typeof partial.activePreloaderGreeting === "string" &&
    partial.activePreloaderGreeting.trim() &&
    mergedGreetings.includes(partial.activePreloaderGreeting.trim())
      ? partial.activePreloaderGreeting.trim()
      : mergedGreetings[0];

  const mergedGarden: GardenSettings = {
    headline:
      typeof partial.garden?.headline === "string" &&
      partial.garden.headline.replace(/\s+/g, "").length > 0
        ? partial.garden.headline.replace(/\r\n/g, "\n")
        : DEFAULT_GARDEN_SETTINGS.headline,
    flowerStyle: partial.garden?.flowerStyle === "marigold" ? "marigold" : "rose",
    darkFlowerStyle:
      partial.garden?.darkFlowerStyle === "marigold"
        ? "marigold"
        : partial.garden?.darkFlowerStyle === "rose"
        ? "rose"
        : partial.garden?.flowerStyle === "marigold"
        ? "marigold"
        : "rose",
    lightFlowerStyle:
      partial.garden?.lightFlowerStyle === "marigold"
        ? "marigold"
        : partial.garden?.lightFlowerStyle === "rose"
        ? "rose"
        : partial.garden?.flowerStyle === "marigold"
        ? "marigold"
        : "rose",
    dark: {
      ...DEFAULT_GARDEN_DARK,
      ...(partial.garden?.dark ?? {}),
    },
    light: {
      ...DEFAULT_GARDEN_LIGHT,
      ...(partial.garden?.light ?? {}),
    },
  };

  return {
    defaultTheme: partial.defaultTheme === "light" ? "light" : "dark",
    heroVariant: partial.heroVariant === "classic" ? "classic" : "garden",
    garden: mergedGarden,
    stats: {
      ...DEFAULT_PORTFOLIO_STATS,
      ...(partial.stats ?? {}),
    },
    activePreloaderGreeting: activeGreeting,
    preloaderGreetings: mergedGreetings,
    profile: {
      ...DEFAULT_PROFILE_CONTENT,
      ...(partial.profile ?? {}),
    },
    sectionVisibility: {
      ...DEFAULT_SECTION_VISIBILITY,
      ...(partial.sectionVisibility ?? {}),
    },
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : DEFAULT_PORTFOLIO_CONTENT.projects,
    experiences: Array.isArray(partial.experiences)
      ? partial.experiences
      : DEFAULT_PORTFOLIO_CONTENT.experiences,
    certificates: Array.isArray(partial.certificates)
      ? partial.certificates
      : DEFAULT_PORTFOLIO_CONTENT.certificates,
    blogPosts: Array.isArray(partial.blogPosts)
      ? partial.blogPosts
      : DEFAULT_PORTFOLIO_CONTENT.blogPosts,
    galleryItems: Array.isArray(partial.galleryItems)
      ? partial.galleryItems
      : DEFAULT_PORTFOLIO_CONTENT.galleryItems,
    featureCubes: Array.isArray(partial.featureCubes)
      ? partial.featureCubes
      : DEFAULT_PORTFOLIO_CONTENT.featureCubes,
  };
}
