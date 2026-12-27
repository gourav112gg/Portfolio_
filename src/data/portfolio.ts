export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  category: string;
  realm: "Artificial Intelligence" | "Software Architecture" | "More";
  year: string;
  status: "done" | "ongoing";
  shortDescription: string;
  description: string;
  role: string;
  timeline: string;
  team: string;
  techStack: string[];
  gradient: string;
  accentColor: string;
  githubUrl: string;
  liveUrl?: string;
  missionBrief: string;
  keyFeatures: string[];
  challenges: { title: string; solution: string }[];
  installation: { title: string; command: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "zanqir",
    index: "01",
    slug: "zanqir",
    title: "Zanqir",
    category: "Campus Marketplace",
    realm: "Software Architecture",
    year: "2026",
    status: "ongoing",
    shortDescription:
      "Verified campus marketplace to buy, sell, rent, exchange, and borrow directly with trusted students.",
    description:
      "Currently building Zanqir — a verified campus marketplace empowering students to buy, sell, rent, exchange, and borrow securely.",
    role: "Founder & Full-Stack Builder",
    timeline: "2026 – Present",
    team: "Core Builder",
    techStack: ["React", "Kotlin", "Rust", "PostgreSQL", "Firebase"],
    gradient: "from-emerald-950 via-zinc-900 to-black",
    accentColor: "#22c55e",
    githubUrl: "https://github.com/gourav112gg",
    liveUrl: "https://zanqir.online/",
    missionBrief:
      "Zanqir makes peer-to-peer campus commerce safe and fast with verified student accounts, supporting buy, sell, rent, exchange, and borrow flows.",
    keyFeatures: [
      "Verified student marketplace for buying, selling, renting, exchanging, and borrowing.",
      "High-performance Rust + PostgreSQL backend architecture.",
      "Cross-platform Kotlin + React experience backed by Firebase.",
    ],
    challenges: [
      {
        title: "Trust & Verification in P2P Commerce",
        solution:
          "Designed campus-verified onboarding so every listing and exchange stays confined to trusted peers.",
      },
    ],
    installation: [
      {
        title: "Live Platform",
        command: "https://zanqir.online/",
      },
    ],
  },
  {
    id: "1",
    index: "02",
    slug: "vendoros",
    title: "VendorOS",
    category: "AI Operations SaaS",
    realm: "Software Architecture",
    year: "2026",
    status: "done",
    shortDescription:
      "AI-powered operations platform for small manufacturers, built in a six-person team.",
    description:
      "AI-powered operations platform for small manufacturers built in a six-person team at ReadyNest Corp. Owned the Super Admin Portal and security layer; contributed PRD, TRD, and landing pages.",
    role: "Full-Stack & Security Engineer (Intern)",
    timeline: "15 Jun 2026 – 24 Jul 2026",
    team: "Team of 6 (ReadyNest Corp.)",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB Atlas",
      "Firebase Auth",
      "Razorpay",
      "Google Gemini",
    ],
    gradient: "from-sky-950 via-zinc-900 to-black",
    accentColor: "#38bdf8",
    githubUrl: "https://github.com/gourav112gg",
    liveUrl: "https://vendor-os-rho.vercel.app",
    missionBrief:
      "Owned the Super Admin Portal and security layer while contributing the PRD, TRD, and landing pages for VendorOS — a production AI-powered operations platform serving small manufacturers.",
    keyFeatures: [
      "JWT authentication paired with granular Role-Based Access Control (RBAC).",
      "AES-256-GCM encryption for sensitive operational records.",
      "Verified Razorpay webhook signature handling for billing reliability.",
      "Google Gemini-driven operational assistance inside the Super Admin Portal.",
    ],
    challenges: [
      {
        title: "Production Authentication Outage",
        solution:
          "Root-caused and resolved a live outage triggered by an unplanned Firestore-to-MongoDB migration through phased debugging, restoring login for all users.",
      },
      {
        title: "Multi-Tenant Security Hardening",
        solution:
          "Enforced strict RBAC policies, encrypted payloads with AES-256-GCM, and validated all payment webhooks cryptographically.",
      },
    ],
    installation: [
      {
        title: "Install Dependencies",
        command: "npm install",
      },
      {
        title: "Start Local Dev Server",
        command: "npm run dev",
      },
    ],
  },
  {
    id: "2",
    index: "02",
    slug: "oppmap-bi",
    title: "OppMap BI",
    category: "Geospatial Analytics",
    realm: "Software Architecture",
    year: "2026",
    status: "done",
    shortDescription:
      "Competitive-intelligence dashboard with an interactive Leaflet map of Bathinda F&B businesses.",
    description:
      "Full-stack competitive-intelligence dashboard with an interactive Leaflet map of food & beverage businesses in Bathinda to surface digital-presence gaps and local market opportunities.",
    role: "Full-Stack Developer",
    timeline: "2026",
    team: "Personal Project",
    techStack: ["TypeScript", "React", "Leaflet", "Vercel"],
    gradient: "from-emerald-950 via-zinc-900 to-black",
    accentColor: "#22c55e",
    githubUrl: "https://github.com/gourav112gg",
    liveUrl: "https://opp-map.vercel.app",
    missionBrief:
      "Maps local food & beverage businesses across Bathinda to reveal underserved zones, digital-presence gaps, and actionable market expansion opportunities.",
    keyFeatures: [
      "Interactive Leaflet geospatial map with layered business filters.",
      "Digital-presence gap scoring across local F&B listings.",
      "Responsive competitive intelligence dashboard deployed on Vercel.",
    ],
    challenges: [
      {
        title: "Dense Local Marker Clustering",
        solution:
          "Implemented structured zoom-aware rendering and category filters so dense street corridors remain fast and readable.",
      },
    ],
    installation: [
      {
        title: "Run Locally",
        command: "npm install && npm run dev",
      },
    ],
  },
  {
    id: "3",
    index: "03",
    slug: "forewise-bi-intel",
    title: "Forewise / BI-Intel",
    category: "Business Intelligence",
    realm: "Artificial Intelligence",
    year: "2026",
    status: "done",
    shortDescription:
      "Predictive-analytics BI dashboard built with transparent, honest forecasting methodology.",
    description:
      "Predictive-analytics dashboard for business intelligence that explicitly documents the methodological limit that genuine forecasting requires two time-separated data snapshots rather than presenting unsupported predictions.",
    role: "Data & Frontend Engineer",
    timeline: "2026",
    team: "Personal Project",
    techStack: ["TypeScript", "Analytics Dashboard", "React"],
    gradient: "from-violet-950 via-zinc-900 to-black",
    accentColor: "#a855f7",
    githubUrl: "https://github.com/gourav112gg",
    liveUrl: "https://github.com/gourav112gg",
    missionBrief:
      "Delivers decision-ready business intelligence visuals while prioritizing analytical honesty over fabricated trendlines.",
    keyFeatures: [
      "KPI breakdown cards and comparative snapshot diagnostics.",
      "Explicit methodological guardrails preventing unsupported single-snapshot forecasting.",
      "Clean, executive-ready interactive visualizations.",
    ],
    challenges: [
      {
        title: "Communicating Statistical Uncertainty",
        solution:
          "Built clear in-dashboard notices explaining why longitudinal snapshots are required before enabling trend forecasts.",
      },
    ],
    installation: [
      {
        title: "Run Locally",
        command: "npm install && npm run dev",
      },
    ],
  },
  {
    id: "4",
    index: "04",
    slug: "satquery-ai",
    title: "SatQuery AI",
    category: "Vision-Language AI",
    realm: "Artificial Intelligence",
    year: "2026",
    status: "done",
    shortDescription:
      "Agentic vision-language assistant answering plain-English questions about satellite imagery.",
    description:
      "Agentic vision-language assistant that answers plain-English questions about satellite imagery; Smart India Hackathon (SIH) 2026 entry as team Ravikishan_Phantoms.",
    role: "AI / ML Engineer",
    timeline: "2026",
    team: "Team Ravikishan_Phantoms (SIH 2026)",
    techStack: ["Vision-Language Models", "Agentic AI", "Python"],
    gradient: "from-amber-950 via-zinc-900 to-black",
    accentColor: "#eab308",
    githubUrl: "https://github.com/gourav112gg",
    liveUrl: "https://github.com/gourav112gg",
    missionBrief:
      "Turns complex earth-observation satellite imagery into natural-language insights via an agentic VLM reasoning pipeline built for Smart India Hackathon 2026.",
    keyFeatures: [
      "Natural-language Q&A directly over satellite imagery.",
      "Agentic multi-step reasoning workflow for scene verification.",
      "Designed for rapid disaster, agriculture, and land-use interpretation.",
    ],
    challenges: [
      {
        title: "High-Resolution Imagery Grounding",
        solution:
          "Paired tiled visual inspection with agentic query decomposition to keep spatial context accurate.",
      },
    ],
    installation: [
      {
        title: "Setup Python Environment",
        command: "pip install -r requirements.txt && python app.py",
      },
    ],
  },
  {
    id: "5",
    index: "05",
    slug: "neuroscan",
    title: "NeuroScan",
    category: "Medical Computer Vision",
    realm: "Artificial Intelligence",
    year: "2026",
    status: "done",
    shortDescription:
      "Brain-cancer detection app using Hiera Vision Transformer with Grad-CAM explainability.",
    description:
      "Brain-cancer detection app built on a pretrained Hiera vision transformer with Grad-CAM explainability overlays showing which regions drive each prediction.",
    role: "Computer Vision Engineer",
    timeline: "2026",
    team: "Showcase Project",
    techStack: ["Python", "Hiera Vision Transformer", "Grad-CAM"],
    gradient: "from-rose-950 via-zinc-900 to-black",
    accentColor: "#ef4444",
    githubUrl: "https://github.com/gourav112gg",
    missionBrief:
      "Combines modern hierarchical vision transformers with transparent Grad-CAM saliency maps so predictions are visually explainable.",
    keyFeatures: [
      "Pretrained Hiera Vision Transformer inference pipeline.",
      "Grad-CAM heatmap overlays highlighting key tumor regions.",
      "Built as an interactive showcase for explainable medical AI.",
    ],
    challenges: [
      {
        title: "Model Interpretability",
        solution:
          "Integrated Grad-CAM feature-attribution overlays directly alongside classification outputs.",
      },
    ],
    installation: [
      {
        title: "Run Inference App",
        command: "pip install -r requirements.txt && python app.py",
      },
    ],
  },
  {
    id: "6",
    index: "06",
    slug: "airqr",
    title: "AirQR",
    category: "Offline-First P2P",
    realm: "More",
    year: "2026",
    status: "done",
    shortDescription:
      "Fully offline peer-to-peer file transfer using fountain-coded animated QR codes.",
    description:
      "Fully offline peer-to-peer file transfer (no Wi-Fi, Bluetooth, or cloud) using fountain-coded animated QR codes so files transfer reliably even when frames are dropped.",
    role: "Systems & Frontend Developer",
    timeline: "2026",
    team: "Personal Project",
    techStack: ["Vite", "React", "TypeScript", "BC-UR", "Capacitor"],
    gradient: "from-teal-950 via-zinc-900 to-black",
    accentColor: "#14b8a6",
    githubUrl: "https://github.com/gourav112gg",
    liveUrl: "https://air-qr-three.vercel.app",
    missionBrief:
      "Enables air-gapped, zero-network file sharing between devices using fountain-coded animated QR streams that recover seamlessly from missed camera frames.",
    keyFeatures: [
      "100% offline — zero Wi-Fi, Bluetooth, or cloud dependency.",
      "BC-UR fountain coding for reliable recovery despite dropped frames.",
      "Cross-platform packaging with Vite, React, and Capacitor.",
    ],
    challenges: [
      {
        title: "Camera Frame Drops & Glare",
        solution:
          "Used fountain-coded animated QR frames so any sufficient subset of captured frames reconstructs the exact original payload.",
      },
    ],
    installation: [
      {
        title: "Start Local Dev",
        command: "npm install && npm run dev",
      },
    ],
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  period: string;
  year: string;
  organization: string;
  category: "Journey" | "Experience" | "Education";
  description: string;
  highlights: string[];
  tags: string[];
  imageGradient: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Summer Intern – Full-Stack & Data Analytics",
    period: "15 Jun 2026 – 24 Jul 2026",
    year: "2026",
    organization: "ReadyNest Corp. · Mohali, Punjab (Hybrid)",
    category: "Journey",
    description:
      "Part of a six-person team that built VendorOS, an AI-powered operations platform for small manufacturers, owning the Super Admin Portal and security layer; contributed the PRD, TRD, and landing pages. Received official Letter of Recommendation (Ref: RN/LOR/2026/DA029).",
    highlights: [
      "Hardened the platform with JWT auth, role-based access control (RBAC), AES-256-GCM encryption, and Razorpay webhook signature verification.",
      "Root-caused and fixed a production authentication outage triggered by an unplanned Firestore-to-MongoDB migration through phased debugging.",
    ],
    tags: ["VendorOS", "React", "TypeScript", "Node.js", "MongoDB", "RBAC"],
    imageGradient: "from-sky-900/40 to-zinc-900",
  },
  {
    id: "exp-2",
    role: "Graphic Designer → Content Lead → Marketing Lead",
    period: "24 Aug 2026 – Present",
    year: "2026",
    organization: "CodeZen Community · Sahibzada Ajit Singh Nagar, Punjab (Hybrid)",
    category: "Journey",
    description:
      "Progressed from Graphic Designer to Content Lead and officially promoted to Marketing Lead (Ref: CZ/PROM/2026/ML008) in recognition of community contribution; own brand strategy, content calendar, and graphic design.",
    highlights: [
      "Own end-to-end brand strategy, content calendar, and graphic design.",
      "Grew reach and community engagement across channels.",
    ],
    tags: ["Leadership", "Brand Strategy", "Content", "Community"],
    imageGradient: "from-purple-900/40 to-zinc-900",
  },
  {
    id: "exp-3",
    role: "Technical Team Member – Web Development",
    period: "Feb 2026 – Present",
    year: "2026",
    organization: "CodeZen Community · India",
    category: "Journey",
    description:
      "Contribute to the community's web platform and Codezen-Ecosystem (TypeScript) codebase alongside the core tech team.",
    highlights: [
      "Collaborated on the Codezen-Ecosystem TypeScript codebase.",
      "Shipped web platform features alongside core engineering members.",
    ],
    tags: ["TypeScript", "Web Development", "Open Source"],
    imageGradient: "from-emerald-900/40 to-zinc-900",
  },
  {
    id: "exp-4",
    role: "Coordinator (Marketing & Project Management)",
    period: "Aug 2025 – Aug 2026",
    year: "2025",
    organization: "Wiztron CGC Jhanjeri · India (Hybrid)",
    category: "Journey",
    description:
      "Coordinated campus tech events — including the hands-on Robotics Workshop — and marketing campaigns, managing timelines, volunteers, and deliverables.",
    highlights: [
      "Coordinated the Robotics Workshop and cross-functional event timelines.",
      "Executed campus-wide marketing campaigns for tech initiatives.",
    ],
    tags: ["Robotics Workshop", "Project Management", "Marketing", "Campus Events"],
    imageGradient: "from-amber-900/40 to-zinc-900",
  },
  {
    id: "exp-5",
    role: "Content Development Intern",
    period: "1 Sep 2025 – Jan 2026",
    year: "2025",
    organization: "JEEsociety (Freelance, Remote) · Howrah / Punjab, India",
    category: "Journey",
    description:
      "Produced research-backed educational content and documentation directly with Founder Sreyash Gupta using Canva and structured writing workflows.",
    highlights: [
      "Created research-backed educational documentation and visuals.",
      "Streamlined structured remote content workflows with Canva.",
    ],
    tags: ["Documentation", "Canva", "Technical Writing"],
    imageGradient: "from-teal-900/40 to-zinc-900",
  },
  {
    id: "exp-6",
    role: "B.Tech in Computer Science (AI & Data Science)",
    period: "Aug 2025 – Jun 2029",
    year: "2025",
    organization: "Chandigarh Engineering College, CGC Jhanjeri · Mohali, Punjab",
    category: "Education",
    description:
      "Undergraduate degree specializing in Artificial Intelligence & Data Science with a 9.0 / 10 CGPA.",
    highlights: [
      "CGPA: 9.0 / 10",
      "Active leader and technical contributor in CodeZen Community & Wiztron.",
    ],
    tags: ["AI & Data Science", "CGPA 9.0/10", "Computer Science"],
    imageGradient: "from-blue-900/40 to-zinc-900",
  },
  {
    id: "exp-6b",
    role: "Senior Secondary (Class XII — PCM)",
    period: "",
    year: "2025",
    organization: "",
    category: "Education",
    description:
      "Senior Secondary education in Physics, Chemistry, and Mathematics (PCM).",
    highlights: [],
    tags: ["Class XII", "PCM"],
    imageGradient: "from-indigo-900/40 to-zinc-900",
  },
  {
    id: "exp-7",
    role: "Matriculation (Class X)",
    period: "Apr 2022 – Mar 2023",
    year: "2023",
    organization: "DAV Schools Network",
    category: "Education",
    description:
      "Completed Matriculation (Class X) with focus on Science and Mathematics.",
    highlights: ["NCC \"A\" Certificate"],
    tags: ["Academics", "Science"],
    imageGradient: "from-zinc-800 to-zinc-950",
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: "certification" | "award" | "competition";
  credentialId: string;
  accent: string;
  image?: string;
  verifyUrl?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "award-matlab",
    title: "3rd Position — MATLAB & Simulink Project Competition",
    issuer: "CGC University, Mohali · IEEE Student Branch & Electrovision Club",
    date: "2026",
    type: "award",
    credentialId: "Roll 2547061 · AIDS",
    accent: "#eab308",
    image: "/certificates/matlab-3rd-place.jpg",
  },
  {
    id: "cert-nitj-drone",
    title: "Build2Fly – Drone Assembly & Integration Bootcamp (28/30)",
    issuer: "NIT Jalandhar × CGC University, Mohali (MeitY)",
    date: "SEP 2026",
    type: "certification",
    credentialId: "NITJ/BOOTCAMP/28/2026/020",
    accent: "#38bdf8",
    image: "/certificates/nitj-build2fly.jpg",
  },
  {
    id: "cert-infosys-java",
    title: "Java Programming Fundamentals",
    issuer: "Infosys Springboard",
    date: "SEP 2026",
    type: "certification",
    credentialId: "Verified on Wingspan",
    accent: "#0ea5e9",
    image: "/certificates/infosys-java.jpg",
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    id: "cert-tensorik-api",
    title: "Real-World API Integration using Java",
    issuer: "Tensorik Technologies Pvt. Ltd.",
    date: "MAY 2026",
    type: "certification",
    credentialId: "tensorik.in/verify/17556f",
    accent: "#2563eb",
    image: "/certificates/tensorik-java-api.jpg",
    verifyUrl: "https://www.tensorik.in/verify/17556f",
  },
  {
    id: "cert-coord-genai",
    title: "Certificate of Coordination — Python Meets Generative AI",
    issuer: "CodeZen Club & Dept. of Applied Sciences, CGC University",
    date: "OCT 2026",
    type: "certification",
    credentialId: "Student Coordinator",
    accent: "#a855f7",
    image: "/certificates/codezen-python-genai.jpg",
  },
  {
    id: "cert-coord-java-api",
    title: "Certificate of Coordination — Real-World API Integration Using Java",
    issuer: "CodeZen Club & Dept. of Applied Sciences, CGC University",
    date: "MAY 2026",
    type: "certification",
    credentialId: "Coordination Award",
    accent: "#ef4444",
    image: "/certificates/codezen-java-api.jpg",
  },
  {
    id: "cert-coord-python",
    title: "Certificate of Coordination — Hands-on Python Bootcamp",
    issuer: "CodeZen Club, CGC University, Mohali",
    date: "APR 2026",
    type: "certification",
    credentialId: "Student Coordinator",
    accent: "#f97316",
    image: "/certificates/python-bootcamp.jpg",
  },
  {
    id: "cert-coord-bugbounty",
    title: "Certificate of Coordinator — Bug Bounty & Web App Security",
    issuer: "Dept. of CSE, CGC University, Mohali",
    date: "MAR 2026",
    type: "certification",
    credentialId: "Event Coordinator",
    accent: "#dc2626",
    image: "/certificates/bug-bounty.jpg",
  },
  {
    id: "cert-ibm-data",
    title: "Data Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "2026",
    type: "certification",
    credentialId: "IBM Digital Credential",
    accent: "#ec4899",
    image: "/certificates/ibm-data-fundamentals.png",
  },
  {
    id: "cert-ibm-genai",
    title: "Supercharge Your Data Analytics with Generative AI",
    issuer: "IBM SkillsBuild",
    date: "2026",
    type: "certification",
    credentialId: "IBM Digital Credential",
    accent: "#db2777",
    image: "/certificates/ibm-genai-analytics.png",
  },
  {
    id: "award-codezen-promo",
    title: "Letter of Promotion — Content Lead to Marketing Lead",
    issuer: "CodeZen Community",
    date: "AUG 2026",
    type: "award",
    credentialId: "CZ/PROM/2026/ML008",
    accent: "#22c55e",
    image: "/certificates/codezen-promotion.jpg",
  },
  {
    id: "award-readynest-lor",
    title: "Letter of Recommendation — Data Analytics Intern",
    issuer: "ReadyNest Corp.",
    date: "AUG 2026",
    type: "award",
    credentialId: "RN/LOR/2026/DA029",
    accent: "#14b8a6",
    image: "/certificates/readynest-lor.jpg",
  },
  {
    id: "comp-sih-2026",
    title: "Smart India Hackathon (SIH) 2026 (Result Pending)",
    issuer: "Ministry of Education Innovation Cell",
    date: "2026",
    type: "competition",
    credentialId: "Team Ravikishan_Phantoms · Result Pending",
    accent: "#eab308",
  },
  {
    id: "cert-ncc",
    title: "NCC \"A\" Certificate",
    issuer: "National Cadet Corps (India)",
    date: "2023",
    type: "certification",
    credentialId: "NCC-A-CERT",
    accent: "#22c55e",
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: "Applied AI" | "Software Dev" | "About Me" | "More";
  date: string;
  featured?: boolean;
  cardTheme: "crimson" | "yellow" | "teal";
  readTime: string;
  content: {
    heading: string;
    body: string;
    bullets?: { label: string; text: string }[];
  }[];
  quote: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "building-vendoros",
    title: "Shipping VendorOS: Security, RBAC & Debugging a Live Migration",
    subtitle:
      "Lessons from owning the Super Admin Portal, AES-256-GCM encryption, and fixing a production auth outage at ReadyNest Corp.",
    category: "Software Dev",
    date: "2026-07-28",
    featured: true,
    cardTheme: "crimson",
    readTime: "6 min read",
    content: [
      {
        heading: "Designing the Security Layer",
        body: "Building software for small manufacturers meant every admin action, payment event, and tenant boundary had to be rock-solid from day one.",
        bullets: [
          { label: "Auth & RBAC", text: "JWT authentication paired with strict role-based access control." },
          { label: "Encryption", text: "AES-256-GCM encryption safeguarding sensitive payloads." },
          { label: "Billing Integrity", text: "Cryptographic Razorpay webhook signature verification." },
        ],
      },
      {
        heading: "Debugging Under Pressure",
        body: "When an unplanned Firestore-to-MongoDB migration triggered a production auth outage, phased debugging let us isolate the mismatch and restore logins across all users.",
      },
    ],
    quote: "Shipping fast matters — recovering cleanly and hardening systems matters more.",
  },
  {
    slug: "airqr-fountain-codes",
    title: "AirQR: Offline P2P File Transfer with Fountain-Coded QR Streams",
    subtitle:
      "How BC-UR fountain codes let devices exchange files reliably with zero Wi-Fi, Bluetooth, or cloud servers.",
    category: "Applied AI",
    date: "2026-05-14",
    cardTheme: "teal",
    readTime: "5 min read",
    content: [
      {
        heading: "Why Fountain Codes?",
        body: "Traditional animated QR loops stall whenever a camera drops a single frame. Fountain coding lets the receiver reconstruct the original file from any sufficient subset of frames.",
      },
    ],
    quote: "Resilience in offline protocols comes from expecting loss, not wishing it away.",
  },
  {
    slug: "honest-bi-forewise",
    title: "Why Forewise Refuses to Fake Forecasts",
    subtitle:
      "Documenting methodological limits in predictive business intelligence instead of presenting unsupported trendlines.",
    category: "About Me",
    date: "2026-04-02",
    cardTheme: "yellow",
    readTime: "4 min read",
    content: [
      {
        heading: "Two Snapshots Minimum",
        body: "Genuine forecasting requires at least two time-separated snapshots. In Forewise / BI-Intel, we explicitly surfaced that limit rather than extrapolating noise.",
      },
    ],
    quote: "Honest analytics earn more trust than flashy guesses.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g-1",
    title: "VendorOS Portal",
    tag: "ReadyNest Corp.",
    type: "photo" as const,
    year: "2026",
    aspect: "aspect-[4/5]",
    gradient: "from-sky-950 via-zinc-900 to-black",
  },
  {
    id: "g-2",
    title: "CodeZen Community",
    tag: "Leadership",
    type: "photo" as const,
    year: "2026",
    aspect: "aspect-[4/3]",
    gradient: "from-purple-950 via-zinc-900 to-black",
  },
  {
    id: "g-3",
    title: "SatQuery AI (SIH 2026)",
    tag: "Hackathon",
    type: "photo" as const,
    year: "2026",
    aspect: "aspect-[3/4]",
    gradient: "from-amber-950 via-zinc-900 to-black",
  },
  {
    id: "g-4",
    title: "NeuroScan Grad-CAM",
    tag: "Computer Vision",
    type: "photo" as const,
    year: "2026",
    aspect: "aspect-square",
    gradient: "from-rose-950 via-zinc-900 to-black",
  },
  {
    id: "g-5",
    title: "OppMap BI Bathinda",
    tag: "Geospatial",
    type: "photo" as const,
    year: "2026",
    aspect: "aspect-[4/5]",
    gradient: "from-emerald-950 via-zinc-900 to-black",
  },
  {
    id: "g-6",
    title: "AirQR Demo",
    tag: "Offline P2P",
    type: "video" as const,
    year: "2026",
    aspect: "aspect-[16/10]",
    gradient: "from-teal-950 via-zinc-900 to-black",
  },
  {
    id: "g-7",
    title: "Wiztron CGC Jhanjeri",
    tag: "Campus Tech",
    type: "photo" as const,
    year: "2025",
    aspect: "aspect-[4/3]",
    gradient: "from-indigo-950 via-zinc-900 to-black",
  },
  {
    id: "g-8",
    title: "Gourav Garg",
    tag: "Punjab, India",
    type: "photo" as const,
    year: "2026",
    aspect: "aspect-[3/4]",
    gradient: "from-zinc-800 via-zinc-900 to-black",
  },
];

export const TELEMETRY_DEFAULTS = {
  github: {
    username: "gourav112gg",
    totalContributions: 0,
    yearlyContributions: 0,
    followers: 0,
    repositories: 0,
    badges: [],
    languages: [
      { name: "TYPESCRIPT", percent: 34, color: "#3178c6" },
      { name: "PYTHON", percent: 28, color: "#3572a5" },
      { name: "JAVASCRIPT", percent: 18, color: "#f1e05a" },
      { name: "C++", percent: 12, color: "#f34b7d" },
      { name: "SQL / CSS", percent: 8, color: "#563d7c" },
    ],
    pinnedRepos: [
      {
        name: "VendorOS",
        stars: 12,
        forks: 3,
        language: "TypeScript",
        url: "https://github.com/gourav112gg",
        description:
          "AI-powered operations platform for small manufacturers with JWT/RBAC, AES-256-GCM encryption, Razorpay webhooks, and Google Gemini.",
      },
      {
        name: "OppMap-BI",
        stars: 8,
        forks: 2,
        language: "TypeScript",
        url: "https://github.com/gourav112gg",
        description:
          "Interactive Leaflet geospatial competitive-intelligence dashboard for Bathinda F&B businesses.",
      },
      {
        name: "SatQuery-AI",
        stars: 10,
        forks: 2,
        language: "Python",
        url: "https://github.com/gourav112gg",
        description:
          "Agentic vision-language assistant for satellite imagery (Smart India Hackathon 2026 entry).",
      },
      {
        name: "NeuroScan",
        stars: 9,
        forks: 1,
        language: "Python",
        url: "https://github.com/gourav112gg",
        description:
          "Brain-cancer detection built on Hiera Vision Transformer with Grad-CAM explainability overlays.",
      },
      {
        name: "AirQR",
        stars: 14,
        forks: 3,
        language: "TypeScript",
        url: "https://github.com/gourav112gg",
        description:
          "Fully offline P2P file transfer using BC-UR fountain-coded animated QR codes.",
      },
      {
        name: "Forewise-BI-Intel",
        stars: 6,
        forks: 1,
        language: "TypeScript",
        url: "https://github.com/gourav112gg",
        description:
          "Predictive-analytics BI dashboard with transparent longitudinal forecasting limits.",
      },
    ],
    commits: [
      { repo: "VendorOS", message: "feat: enforce AES-256-GCM encryption & Razorpay webhook verification", ago: "2d ago" },
      { repo: "SatQuery-AI", message: "feat: integrate agentic VLM satellite query pipeline", ago: "5d ago" },
      { repo: "AirQR", message: "perf: optimize BC-UR fountain frame decoding speed", ago: "9d ago" },
      { repo: "OppMap-BI", message: "chore: refine Bathinda F&B Leaflet filter layers", ago: "14d ago" },
    ],
  },
  kaggle: {
    contributions: 0,
    datasetsCount: 0,
    notebooksCount: 0,
    datasets: [
      { title: "Bathinda F&B Geospatial Dataset", date: "2026", votes: 2, size: "4.2 MB" },
      { title: "Brain MRI Showcase Dataset", date: "2026", votes: 3, size: "128.4 MB" },
    ],
    notebooks: [
      { title: "NeuroScan Hiera + Grad-CAM", meta: "2026 · Vision Transformer" },
      { title: "SatQuery VLM Agent Pipeline", meta: "2026 · SIH 2026" },
    ],
    models: [
      { title: "Hiera Vision Transformer (Brain Scan)", meta: "Public Asset" },
    ],
    competitions: [
      { title: "Smart India Hackathon (SIH) 2026", teams: "Ravikishan_Phantoms" },
    ],
  },
  wakatime: {
    totalWeekHrs: 0,
    dailyAvgHrs: 0,
    bestDayHrs: 0,
    allTimeHrs: 0,
  },
};

export const SOCIAL_LINKS = {
  github: "https://github.com/gourav112gg",
  linkedin: "https://www.linkedin.com/in/gourav-garg-418926304",
  instagram: "https://www.instagram.com/var_gouravx",
  x: "https://x.com/ntgourav",
  discord: "510432",
  spotify: "https://open.spotify.com/user/31kl3vddq2meigbwzefkzii5ou2y",
  workspace: "https://gouravsworkplace.vercel.app",
  email: "mailto:garggourav647@gmail.com",
};
