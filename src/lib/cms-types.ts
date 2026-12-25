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

export interface PortfolioContent {
  profile: ProfileContent;
  sectionVisibility: SectionVisibility;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  certificates: CertificateItem[];
  blogPosts: BlogPost[];
  galleryItems: GalleryItem[];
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
  telemetry: true,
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
  location: "Jakarta, Indonesia",
  email: SOCIAL_LINKS.email.replace(/^mailto:/, ""),
  bioLeft:
    "HI, I'M GOURAV GARG. I BUILD SCALABLE SYSTEMS POWERED BY INTELLIGENCE.",
  bioRight:
    "CRAFTING HIGH-PERFORMANCE SOFTWARE, PREDICTIVE AI MODELS & PRODUCTION DATA PIPELINES.",
  availabilityText: "AVAILABLE FOR OPPORTUNITY",
  githubUrl: SOCIAL_LINKS.github,
  linkedinUrl: SOCIAL_LINKS.linkedin,
  instagramUrl: SOCIAL_LINKS.instagram,
  workspaceUrl: SOCIAL_LINKS.workspace,
};

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  profile: DEFAULT_PROFILE_CONTENT,
  sectionVisibility: DEFAULT_SECTION_VISIBILITY,
  projects: PROJECTS,
  experiences: EXPERIENCES,
  certificates: CERTIFICATES,
  blogPosts: BLOG_POSTS,
  galleryItems: [...GALLERY_ITEMS],
};

export function mergePortfolioContent(
  partial?: Partial<PortfolioContent> | null
): PortfolioContent {
  if (!partial || typeof partial !== "object") {
    return DEFAULT_PORTFOLIO_CONTENT;
  }

  return {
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
  };
}
