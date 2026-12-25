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
    id: "1",
    index: "01",
    slug: "browser-automation-agent",
    title: "Browser Automation Agent",
    category: "AI & Automation",
    realm: "Artificial Intelligence",
    year: "2026",
    status: "done",
    shortDescription: "AI-driven browser interaction & testing engine.",
    description:
      "A command-line interface (CLI) tool for AI-driven browser automation.",
    role: "AI Engineer",
    timeline: "April 2026",
    team: "Personal Project",
    techStack: ["Python 3.11+", "browser-use", "Gemini", "Groq"],
    gradient: "from-sky-950 via-zinc-900 to-black",
    accentColor: "#38bdf8",
    githubUrl: "https://github.com/Arfazrll/Browser-Automation-Agent",
    liveUrl: "https://github.com/Arfazrll/Browser-Automation-Agent",
    missionBrief:
      "Browser Automation Agent is an autonomous CLI engine built to execute complex, multi-step web interactions, UI testing, and data extraction using multimodal LLMs and Playwright.",
    keyFeatures: [
      "Autonomous DOM & visual element grounding with Gemini and Groq.",
      "Multi-step workflow execution with self-healing selector recovery.",
      "Structured JSON extraction and session replay logging.",
      "Pluggable Playwright & browser-use runtime adapters.",
    ],
    challenges: [
      {
        title: "Dynamic SPA Element Stability",
        solution:
          "Implemented semantic DOM pruning paired with coordinate-fallback visual verification so agents never lose track of hydrated UI nodes.",
      },
      {
        title: "Low-Latency Reasoning Loops",
        solution:
          "Routed fast planning turns through Groq while reserving Gemini multimodal vision for complex layout disambiguation.",
      },
    ],
    installation: [
      {
        title: "Clone Repository",
        command:
          "git clone https://github.com/Arfazrll/Browser-Automation-Agent.git && cd Browser-Automation-Agent",
      },
      {
        title: "Install Dependencies",
        command: "pip install -r requirements.txt && playwright install chromium",
      },
      {
        title: "Run Agent CLI",
        command: 'python main.py --task "Inspect target workflow"',
      },
    ],
  },
  {
    id: "2",
    index: "02",
    slug: "swarm-ai-blog-writer",
    title: "Swarm AI Blog Writer",
    category: "AI & Content",
    realm: "Artificial Intelligence",
    year: "2025",
    status: "done",
    shortDescription: "Multi-agent orchestration for research-backed content.",
    description:
      "Autonomous multi-agent content orchestration system for high-performance blog drafting and research.",
    role: "AI Systems Architect",
    timeline: "November 2025",
    team: "Personal Project",
    techStack: ["Python", "OpenAI Swarm", "Vue", "FastAPI"],
    gradient: "from-emerald-950 via-zinc-900 to-black",
    accentColor: "#22c55e",
    githubUrl: "https://github.com/Arfazrll/Swarm-Agent-Orchestrator",
    missionBrief:
      "Coordinates specialized Researcher, Outliner, Writer, and Fact-Checker agents to produce deeply researched, citation-backed technical articles.",
    keyFeatures: [
      "Deterministic handoff protocol between specialized Swarm agents.",
      "Automated web-citation verification and deduplication.",
      "Markdown + MDX export with SEO metadata synthesis.",
    ],
    challenges: [
      {
        title: "Context Drift Across Handoffs",
        solution:
          "Introduced a shared structured state schema passed between agents to preserve citations and tone constraints.",
      },
    ],
    installation: [
      {
        title: "Clone & Setup",
        command:
          "git clone https://github.com/Arfazrll/Swarm-Agent-Orchestrator.git",
      },
    ],
  },
  {
    id: "3",
    index: "03",
    slug: "creative-portfolio-website",
    title: "Creative Portfolio Website",
    category: "Creative Tech",
    realm: "Software Architecture",
    year: "2025",
    status: "done",
    shortDescription: "Immersive 3D portfolio with WebGL shaders.",
    description:
      "Immersive 3D creative portfolio featuring scroll-choreographed tracks, Lenis smooth scrolling, and live developer telemetry.",
    role: "Full Stack & Creative Developer",
    timeline: "December 2025",
    team: "Personal Project",
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "GSAP", "Lenis"],
    gradient: "from-violet-950 via-zinc-900 to-black",
    accentColor: "#a855f7",
    githubUrl: "https://github.com/Arfazrll/PersonalBlog",
    liveUrl: "https://www.syahrilarfianalmazril.my.id",
    missionBrief:
      "A high-craft digital flagship combining Swiss editorial typography, 3D interactive feature cubes, and live authenticated GitHub, Kaggle, and WakaTime telemetry.",
    keyFeatures: [
      "5-track sticky scroll choreography with 3D rotating feature cubes.",
      "Bilingual EN/ID switcher and dark/light theme engine.",
      "Live GitHub, Kaggle, and WakaTime API integrations.",
    ],
    challenges: [
      {
        title: "60fps Sticky Scroll Choreography",
        solution:
          "Synchronized Lenis smooth scroll with GPU-composited transforms and minimal layout thrashing.",
      },
    ],
    installation: [
      {
        title: "Install & Run",
        command: "npm install && npm run dev",
      },
    ],
  },
  {
    id: "4",
    index: "04",
    slug: "snbtin-platform",
    title: "SNBTIn Platform",
    category: "EdTech",
    realm: "Software Architecture",
    year: "2025",
    status: "done",
    shortDescription: "Leading e-learning platform for SNBT preparation.",
    description:
      "Comprehensive Indonesian university entrance (SNBT) preparation platform with adaptive tryouts and analytics.",
    role: "Full Stack Engineer",
    timeline: "August 2025",
    team: "Team of 4",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind"],
    gradient: "from-amber-950 via-zinc-900 to-black",
    accentColor: "#eab308",
    githubUrl: "https://github.com/Arfazrll",
    missionBrief:
      "Empowers thousands of students preparing for SNBT with IRT-scored mock exams, weakness diagnostics, and personalized study roadmaps.",
    keyFeatures: [
      "Item Response Theory (IRT) scoring engine.",
      "Real-time exam timer and anti-cheat session state.",
      "Interactive performance breakdown per subtest.",
    ],
    challenges: [
      {
        title: "Concurrent Tryout Traffic Spikes",
        solution:
          "Used edge-cached question payloads with optimistic answer batching.",
      },
    ],
    installation: [
      {
        title: "Start Local Dev",
        command: "npm install && npx prisma generate && npm run dev",
      },
    ],
  },
  {
    id: "5",
    index: "05",
    slug: "terraflow-platform",
    title: "Terraflow Platform",
    category: "IoT & Embedded",
    realm: "More",
    year: "2025",
    status: "done",
    shortDescription: "Enterprise IoT solution for precision agriculture.",
    description:
      "Real-time telemetry, soil-sensor fusion, and automated irrigation orchestration for precision agriculture.",
    role: "IoT & Backend Engineer",
    timeline: "July 2025",
    team: "CPS Lab Team",
    techStack: ["Python", "MQTT", "InfluxDB", "Next.js", "Docker"],
    gradient: "from-teal-950 via-zinc-900 to-black",
    accentColor: "#14b8a6",
    githubUrl: "https://github.com/Arfazrll",
    missionBrief:
      "Bridges field-deployed ESP32/LoRaWAN sensor nodes with cloud anomaly detection and automated valve actuation.",
    keyFeatures: [
      "Sub-second MQTT telemetry ingestion pipeline.",
      "Predictive soil moisture & evapotranspiration forecasting.",
      "Role-based farm zone control dashboard.",
    ],
    challenges: [
      {
        title: "Intermittent Rural Connectivity",
        solution:
          "Implemented local edge ring-buffering with idempotent sync replay on reconnect.",
      },
    ],
    installation: [
      {
        title: "Docker Compose Up",
        command: "docker compose up -d",
      },
    ],
  },
  {
    id: "6",
    index: "06",
    slug: "security-automation-genai",
    title: "Security Automation with GenAI",
    category: "AI & Cybersecurity",
    realm: "Artificial Intelligence",
    year: "2025",
    status: "done",
    shortDescription:
      "Transformers & Attention Mechanisms for automated threat detection.",
    description:
      "Deep Learning and Generative AI for automated cybersecurity threat detection covering SQLi, DDoS, and Network Intrusion.",
    role: "AI Security Researcher",
    timeline: "November 2025",
    team: "HUMIC Engineering",
    techStack: ["PyTorch", "Transformers", "Jupyter", "Scikit-Learn"],
    gradient: "from-red-950 via-zinc-900 to-black",
    accentColor: "#ef4444",
    githubUrl: "https://github.com/Arfazrll/Security-Automation-GenAI",
    missionBrief:
      "Adaptive attention models trained on CICIDS and SOC logs for real-time intrusion classification.",
    keyFeatures: [
      "Multi-class threat classification (SQLi, DDoS, Malware).",
      "Explainable attention weight heatmaps for SOC analysts.",
    ],
    challenges: [
      {
        title: "Severe Class Imbalance",
        solution: "Applied focal loss and stratified synthetic oversampling.",
      },
    ],
    installation: [
      {
        title: "Run Notebook",
        command: "jupyter lab",
      },
    ],
  },
  {
    id: "7",
    index: "07",
    slug: "polabdc-saas",
    title: "POLABDC Dental SaaS",
    category: "Healthcare AI",
    realm: "Software Architecture",
    year: "2025",
    status: "done",
    shortDescription: "AI-assisted dental clinic management SaaS.",
    description:
      "Pondok Labu Dental Care management platform powered by Next.js, Express, Prisma, Supabase, and Google Gemini AI.",
    role: "Full Stack Engineer",
    timeline: "2025",
    team: "Client Project",
    techStack: ["TypeScript", "Next.js", "Express", "Prisma", "Gemini AI"],
    gradient: "from-cyan-950 via-zinc-900 to-black",
    accentColor: "#06b6d4",
    githubUrl: "https://github.com/Arfazrll/POLABDC",
    missionBrief:
      "Streamlines patient scheduling, odontogram charting, and Gemini-assisted clinical note summarization.",
    keyFeatures: [
      "Interactive odontogram charting & treatment history.",
      "Gemini AI clinical assistant for diagnosis drafting.",
    ],
    challenges: [
      {
        title: "Strict Multi-Role Access",
        solution: "Enforced row-level security with Supabase & JWT claims.",
      },
    ],
    installation: [{ title: "Dev Server", command: "npm run dev" }],
  },
  {
    id: "8",
    index: "08",
    slug: "digilibzx",
    title: "Digilibzx Digital Library",
    category: "Full Stack",
    realm: "Software Architecture",
    year: "2025",
    status: "done",
    shortDescription: "Spring Boot + Next.js digital library with AI summaries.",
    description:
      "Modern Full-Stack Digital Library System built with Java Spring Boot and TypeScript Next.js with Gemini book summarization.",
    role: "Full Stack Engineer",
    timeline: "2025",
    team: "Team Project",
    techStack: ["Java Spring Boot", "Next.js", "TypeScript", "Docker", "Gemini"],
    gradient: "from-indigo-950 via-zinc-900 to-black",
    accentColor: "#6366f1",
    githubUrl: "https://github.com/Arfazrll/Digilibzx",
    missionBrief:
      "Combines enterprise Spring Boot APIs with an AI-enhanced Next.js reading & borrowing experience.",
    keyFeatures: [
      "AI-powered book summarization via Gemini.",
      "Smart borrowing cart & Dockerized microservices.",
    ],
    challenges: [
      {
        title: "Cross-Service Auth",
        solution: "Unified stateless JWT verification across Spring & Next.js.",
      },
    ],
    installation: [{ title: "Run Stack", command: "docker compose up --build" }],
  },
  {
    id: "9",
    index: "09",
    slug: "docsinsight-engine",
    title: "DocsInsight Engine",
    category: "RAG & NLP",
    realm: "Artificial Intelligence",
    year: "2025",
    status: "ongoing",
    shortDescription: "High-precision enterprise RAG knowledge engine.",
    description:
      "Retrieval-Augmented Generation pipeline with hybrid BM25 + dense vector reranking for technical documentation.",
    role: "AI Engineer",
    timeline: "2025",
    team: "Personal Project",
    techStack: ["Python", "LangChain", "Qdrant", "FastAPI"],
    gradient: "from-blue-950 via-zinc-900 to-black",
    accentColor: "#3b82f6",
    githubUrl: "https://github.com/Arfazrll",
    missionBrief:
      "Zero-hallucination citation-grounded QA over large engineering PDFs and codebases.",
    keyFeatures: [
      "Hybrid sparse + dense retrieval with cross-encoder reranking.",
      "Inline page-level citation highlighting.",
    ],
    challenges: [
      {
        title: "Complex Table Extraction",
        solution: "Used layout-aware PDF chunking before embedding.",
      },
    ],
    installation: [{ title: "Run API", command: "uvicorn app:app --reload" }],
  },
  {
    id: "10",
    index: "10",
    slug: "web3-guestbook-dapp",
    title: "Web3 Guestbook DApp",
    category: "Blockchain",
    realm: "More",
    year: "2024",
    status: "done",
    shortDescription: "Decentralized on-chain guestbook with Solidity.",
    description:
      "Smart contract-backed guestbook DApp featuring wallet auth, gas-optimized storage, and real-time event indexing.",
    role: "Web3 Developer",
    timeline: "2024",
    team: "Personal Project",
    techStack: ["Solidity", "Next.js", "Wagmi", "Hardhat"],
    gradient: "from-orange-950 via-zinc-900 to-black",
    accentColor: "#f97316",
    githubUrl: "https://github.com/Arfazrll",
    missionBrief:
      "Demonstrates clean Web3 UX patterns with optimistic transaction feedback.",
    keyFeatures: [
      "EIP-712 typed signature verification.",
      "Real-time contract event subscription.",
    ],
    challenges: [
      {
        title: "Wallet UX Friction",
        solution: "Added clear gas estimation and fallback read-only RPCs.",
      },
    ],
    installation: [{ title: "Run Frontend", command: "npm run dev" }],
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
    role: "Research Assistant",
    period: "August 2025 - Present",
    year: "2025",
    organization: "Cyber Physical Systems Laboratory",
    category: "Journey",
    description:
      "Serving in a dual capacity as Research Assistant and Mentor at the Cyber Physical System (CPS) Laboratory, contributing to applied research initiatives while guiding junior members across AI & Data, Computer Vision, and intelligent cyber-physical applications.",
    highlights: [
      "Co-led applied AI & Computer Vision research projects.",
      "Mentored junior lab members on ML pipelines and embedded telemetry.",
    ],
    tags: ["AI & Data", "Computer Vision", "Cyber-Physical Systems", "Mentoring"],
    imageGradient: "from-sky-900/40 to-zinc-900",
  },
  {
    id: "exp-2",
    role: "AI Developer Intern",
    period: "September 2025 - December 2025",
    year: "2025",
    organization: "HUMIC Engineering",
    category: "Journey",
    description:
      "Developed and deployed AI-driven threat detection systems within a research-focused environment at HUMIC Engineering Research Center, specializing in Deep Learning and Transformer-based architectures for cybersecurity applications.",
    highlights: [
      "Built Transformer & Attention models for SQLi and DDoS detection.",
      "Achieved high precision across multi-class network intrusion benchmarks.",
    ],
    tags: ["Deep Learning", "Transformers", "Cybersecurity", "PyTorch"],
    imageGradient: "from-emerald-900/40 to-zinc-900",
  },
  {
    id: "exp-3",
    role: "Computer Network Practicum Assistant",
    period: "September 2025 - January 2026",
    year: "2025",
    organization: "Informatics Laboratory, Telkom University",
    category: "Journey",
    description:
      "Serving as a Practicum Assistant for the Computer Network course at Informatics Laboratory, Telkom University, responsible for teaching, mentoring, and evaluating students across practical networking sessions.",
    highlights: [
      "Guided 60+ undergraduate students through routing, switching, and socket programming.",
      "Designed and graded hands-on lab assessments.",
    ],
    tags: ["Computer Networks", "Teaching", "TCP/IP", "Linux"],
    imageGradient: "from-amber-900/40 to-zinc-900",
  },
  {
    id: "exp-4",
    role: "Chief Committee",
    period: "October 2025 - December 2025",
    year: "2025",
    organization: "Digistar Club by Telkom Indonesia",
    category: "Journey",
    description:
      "Leading end-to-end execution of digital talent development programs under Digistar Club by Telkom Indonesia, overseeing the full project lifecycle from strategic planning to post-event analysis.",
    highlights: [
      "Directed cross-functional committees for national digital talent workshops.",
      "Managed stakeholder alignment and post-event impact reporting.",
    ],
    tags: ["Leadership", "Program Management", "Community"],
    imageGradient: "from-purple-900/40 to-zinc-900",
  },
  {
    id: "exp-5",
    role: "Data Entry Assistant",
    period: "July - September 2025",
    year: "2025",
    organization: "Food and Agriculture Office of Bandung City",
    category: "Journey",
    description:
      "Supported data lifecycle and reporting functions at the Bandung City Office of Food and Agriculture, ensuring data integrity and delivering actionable insights for operational decision-making.",
    highlights: [
      "Audited and normalized municipal agricultural datasets.",
      "Delivered structured reporting dashboards for leadership.",
    ],
    tags: ["Data Integrity", "Analytics", "Reporting"],
    imageGradient: "from-teal-900/40 to-zinc-900",
  },
  {
    id: "exp-6",
    role: "Machine Learning Engineer",
    period: "2026",
    year: "2026",
    organization: "FlyRank AI",
    category: "Experience",
    description:
      "Engineered LLM ranking, semantic retrieval, and evaluation pipelines for production AI workflows.",
    highlights: [
      "Optimized embedding retrieval latency and relevance scoring.",
    ],
    tags: ["LLM", "RAG", "Python", "MLOps"],
    imageGradient: "from-blue-900/40 to-zinc-900",
  },
  {
    id: "exp-7",
    role: "Data Engineer",
    period: "2026",
    year: "2026",
    organization: "BiruLangit",
    category: "Experience",
    description:
      "Designed resilient ETL pipelines and analytical data warehouses for environmental telemetry.",
    highlights: [
      "Built automated ingestion & validation workflows.",
    ],
    tags: ["ETL", "SQL", "Python", "Data Pipelines"],
    imageGradient: "from-cyan-900/40 to-zinc-900",
  },
  {
    id: "exp-8",
    role: "B.Sc. in Informatics",
    period: "2023 - Present",
    year: "2023",
    organization: "Telkom University",
    category: "Education",
    description:
      "Undergraduate studies in Informatics with a 3.62/4.00 GPA, focusing on Artificial Intelligence, Data Engineering, and Distributed Systems.",
    highlights: [
      "Current GPA: 3.62 / 4.00",
      "Active in Cyber Physical Systems Lab & Informatics Lab.",
    ],
    tags: ["Informatics", "AI", "Software Engineering"],
    imageGradient: "from-red-900/40 to-zinc-900",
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
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Data Analytics on Google Cloud",
    issuer: "Google Cloud",
    date: "MAY 2025",
    type: "certification",
    credentialId: "GCP-DA-2025",
    accent: "#38bdf8",
  },
  {
    id: "cert-2",
    title: "Deep Learning Beginner",
    issuer: "Dicoding Indonesia",
    date: "APR 2025",
    type: "certification",
    credentialId: "DCD-DL-2025",
    accent: "#22c55e",
  },
  {
    id: "cert-3",
    title: "Docker, Kubernetes dan DevOps",
    issuer: "Udemy",
    date: "MAR 2025",
    type: "certification",
    credentialId: "UDM-DK-2025",
    accent: "#0ea5e9",
  },
  {
    id: "cert-4",
    title: "Fullstack Programming Untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "FEB 2025",
    type: "certification",
    credentialId: "DCD-FS-2025",
    accent: "#a855f7",
  },
  {
    id: "cert-5",
    title: "Introduction to Generative AI",
    issuer: "Google Cloud / AWS",
    date: "JAN 2025",
    type: "certification",
    credentialId: "GAI-2025-01",
    accent: "#eab308",
  },
  {
    id: "cert-6",
    title: "Machine Learning Foundations",
    issuer: "AWS Academy",
    date: "DEC 2024",
    type: "certification",
    credentialId: "AWS-MLF-2024",
    accent: "#f97316",
  },
  {
    id: "cert-7",
    title: "Mastering Smart Contract",
    issuer: "Skilvul",
    date: "NOV 2024",
    type: "certification",
    credentialId: "SKV-SC-2024",
    accent: "#ec4899",
  },
  {
    id: "cert-8",
    title: "Started with Databases",
    issuer: "Dicoding Indonesia",
    date: "OCT 2024",
    type: "certification",
    credentialId: "DCD-DB-2024",
    accent: "#14b8a6",
  },
  {
    id: "cert-9",
    title: "Supervised Machine Learning Regression and Classification",
    issuer: "DeepLearning.AI",
    date: "SEP 2024",
    type: "certification",
    credentialId: "DLAI-SML-2024",
    accent: "#ef4444",
  },
  {
    id: "cert-10",
    title: "elevAIte with Dicoding Program 2025",
    issuer: "Microsoft & Dicoding",
    date: "MAY 2025",
    type: "certification",
    credentialId: "ELV-2025",
    accent: "#3b82f6",
  },
  {
    id: "award-1",
    title: "4th Place - Business Case Competition",
    issuer: "National Competition",
    date: "NOV 2024",
    type: "award",
    credentialId: "Verified Credential",
    accent: "#eab308",
  },
  {
    id: "award-2",
    title: "Top 15/90 - Data Mining ADIKARA 2024",
    issuer: "ADIKARA",
    date: "OCT 2024",
    type: "award",
    credentialId: "Verified Credential",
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
    slug: "future-of-ai-agents",
    title: "The Future of AI Agents in Enterprise",
    subtitle:
      "How autonomous agents are redefining software architecture and decision-making processes.",
    category: "Applied AI",
    date: "2026-03-20",
    featured: true,
    cardTheme: "crimson",
    readTime: "6 min read",
    content: [
      {
        heading: "The Rise of Autonomous Agents",
        body: "Enterprise software is shifting from deterministic CRUD workflows to goal-driven agentic loops capable of reasoning, tool invocation, and self-correction.",
      },
      {
        heading: "Architecting for Autonomy",
        body: "Reliable production agents require explicit boundaries across three foundational pillars:",
        bullets: [
          {
            label: "Memory",
            text: "Tiered short-term working context paired with vector-backed episodic recall.",
          },
          {
            label: "Tools",
            text: "Strictly typed, idempotent API contracts with sandboxed execution.",
          },
          {
            label: "Planning",
            text: "Decomposable task graphs with human-in-the-loop checkpoints.",
          },
        ],
      },
      {
        heading: "Redefining Decision Making",
        body: "Teams that combine deterministic guardrails with probabilistic reasoning unlock order-of-magnitude gains in operational velocity.",
      },
    ],
    quote:
      "Autonomy without observability is chaos; autonomy with structured guardrails is leverage.",
  },
  {
    slug: "web3-ux-challenges",
    title: "Overcoming Web3 UX Challenges",
    subtitle:
      "Bridging decentralized protocols with intuitive, human-centered interface design.",
    category: "More",
    date: "2025-11-12",
    cardTheme: "yellow",
    readTime: "5 min read",
    content: [
      {
        heading: "Why Users Bounce",
        body: "Gas jargon, opaque hex hashes, and multi-step wallet popups create massive friction for mainstream users.",
      },
      {
        heading: "Designing for Clarity",
        body: "Account abstraction, optimistic UI states, and human-readable transaction previews bring Web3 closer to Web2 expectations.",
      },
    ],
    quote: "The best decentralized UX is the one that feels effortless.",
  },
  {
    slug: "mastering-nextjs-performance",
    title: "Mastering Next.js Performance",
    subtitle:
      "Practical patterns for Server Components, streaming Suspense, and 60fps scroll animations.",
    category: "Software Dev",
    date: "2025-10-04",
    cardTheme: "teal",
    readTime: "7 min read",
    content: [
      {
        heading: "Server-First Rendering",
        body: "Keeping heavy data fetching and markdown parsing on the server slashes client JavaScript bundles.",
      },
      {
        heading: "GPU-Composited Motion",
        body: "Pair Lenis smooth scrolling with transform/opacity animations to maintain rock-solid frame pacing.",
      },
    ],
    quote: "Performance is a design feature, not an afterthought.",
  },
  {
    slug: "the-architects-manifesto",
    title: "The Architect's Manifesto",
    subtitle: "Principles for building resilient, maintainable systems at scale.",
    category: "About Me",
    date: "2025-09-18",
    cardTheme: "crimson",
    readTime: "4 min read",
    content: [
      {
        heading: "Simplicity Scales",
        body: "Every abstraction carries a cognitive tax. Earn complexity only when measurable bottlenecks demand it.",
      },
    ],
    quote: "Build systems that outlive the hype.",
  },
  {
    slug: "ai-driven-security",
    title: "AI-Driven Cybersecurity",
    subtitle:
      "Deploying Transformer and Attention architectures for real-time SOC anomaly detection.",
    category: "Applied AI",
    date: "2025-08-29",
    cardTheme: "teal",
    readTime: "6 min read",
    content: [
      {
        heading: "Beyond Static Signatures",
        body: "Attention-based sequence models catch polymorphic payloads and zero-day traffic patterns.",
      },
    ],
    quote: "Defense at machine speed requires intelligence at the edge.",
  },
  {
    slug: "llm-fine-tuning",
    title: "Fine-Tuning LLMs Locally",
    subtitle:
      "QLoRA, dataset curation, and evaluation harnesses on consumer GPUs.",
    category: "Applied AI",
    date: "2025-07-15",
    cardTheme: "yellow",
    readTime: "8 min read",
    content: [
      {
        heading: "Data Quality Beats Parameter Count",
        body: "A clean 2,000-example instruction dataset routinely outperforms noisy 100k dumps.",
      },
    ],
    quote: "Curate your data like you curate your codebase.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g-1",
    title: "Foto Utama",
    tag: "Portrait",
    type: "photo" as const,
    year: "2025",
    aspect: "aspect-[4/5]",
    gradient: "from-zinc-800 via-zinc-900 to-black",
  },
  {
    id: "g-2",
    title: "Computer Network",
    tag: "Informatics Lab",
    type: "photo" as const,
    year: "2025",
    aspect: "aspect-[4/3]",
    gradient: "from-sky-950 via-zinc-900 to-black",
  },
  {
    id: "g-3",
    title: "Research Assistant 1",
    tag: "CPS Laboratory",
    type: "photo" as const,
    year: "2025",
    aspect: "aspect-[3/4]",
    gradient: "from-emerald-950 via-zinc-900 to-black",
  },
  {
    id: "g-4",
    title: "Foto SC3",
    tag: "Digistar Club",
    type: "photo" as const,
    year: "2025",
    aspect: "aspect-square",
    gradient: "from-amber-950 via-zinc-900 to-black",
  },
  {
    id: "g-5",
    title: "Foto SC4",
    tag: "Engineering Summit",
    type: "photo" as const,
    year: "2025",
    aspect: "aspect-[4/5]",
    gradient: "from-purple-950 via-zinc-900 to-black",
  },
  {
    id: "g-6",
    title: "Foto SC5",
    tag: "Workshop Session",
    type: "video" as const,
    year: "2025",
    aspect: "aspect-[16/10]",
    gradient: "from-rose-950 via-zinc-900 to-black",
  },
  {
    id: "g-7",
    title: "Academic Affairs",
    tag: "Telkom University",
    type: "photo" as const,
    year: "2025",
    aspect: "aspect-[4/3]",
    gradient: "from-indigo-950 via-zinc-900 to-black",
  },
  {
    id: "g-8",
    title: "Hygiene Team 2",
    tag: "Field Ops",
    type: "photo" as const,
    year: "2025",
    aspect: "aspect-[3/4]",
    gradient: "from-teal-950 via-zinc-900 to-black",
  },
];

export const TELEMETRY_DEFAULTS = {
  github: {
    username: "Arfazrll",
    totalContributions: 1469,
    yearlyContributions: 1813,
    followers: 83,
    repositories: 66,
    badges: [
      "starstruck",
      "pull-shark",
      "arctic-code-vault-contributor",
      "pair-extraordinaire",
      "quickdraw",
      "yolo",
    ],
    languages: [
      { name: "TYPESCRIPT", percent: 20, color: "#3178c6" },
      { name: "JUPYTER NOTEBOOK", percent: 20, color: "#da5b0b" },
      { name: "PYTHON", percent: 14, color: "#3572a5" },
      { name: "JAVASCRIPT", percent: 8, color: "#f1e05a" },
      { name: "CSS", percent: 6, color: "#563d7c" },
    ],
    pinnedRepos: [
      {
        name: "PersonalBlog",
        stars: 67,
        forks: 12,
        language: "TypeScript",
        url: "https://github.com/Arfazrll/PersonalBlog",
        description:
          "Professional portfolio built with Next.js 15, TypeScript, and Tailwind CSS. Features 3D physics (R3F), GSAP animations, and real-time coding stats via WakaTime and GitHub APIs. Support EN/ID.",
      },
      {
        name: "Browser-Automation-Agent",
        stars: 10,
        forks: 2,
        language: "Python",
        url: "https://github.com/Arfazrll/Browser-Automation-Agent",
        description:
          "A robust CLI powering autonomous web agents. Seamlessly integrate Playwright, browser-use, and LangChain to automate your daily web workflows.",
      },
      {
        name: "Security-Automation-GenAI",
        stars: 9,
        forks: 2,
        language: "Jupyter Notebook",
        url: "https://github.com/Arfazrll/Security-Automation-GenAI",
        description:
          "Deep Learning and Generative AI (Transformers & Attention Mechanisms) for automated cybersecurity threat detection, covering SQL Injection, DDoS, Network Intrusion, and Malware analysis.",
      },
      {
        name: "POLABDC",
        stars: 8,
        forks: 15,
        language: "TypeScript",
        url: "https://github.com/Arfazrll/POLABDC",
        description:
          "POLABDC (Pondok Labu Dental Care) Dental Clinic Management System (SaaS) powered by AI. Built with Typescript Next.js, Express, Prisma, Supabase, and Google Gemini AI for assistance.",
      },
      {
        name: "Digilibzx",
        stars: 12,
        forks: 2,
        language: "TypeScript",
        url: "https://github.com/Arfazrll/Digilibzx",
        description:
          "Modern Full-Stack Digital Library System built with Java Spring Boot and TypeScript Next.js. Features AI-powered book summarization (Gemini), smart borrowing cart, and Dockerized deployment.",
      },
      {
        name: "Swarm-Agent-Orchestrator",
        stars: 10,
        forks: 5,
        language: "Vue",
        url: "https://github.com/Arfazrll/Swarm-Agent-Orchestrator",
        description:
          "Autonomous multi-agent content orchestration system for high-performance blog drafting and research. Powered by OpenAI Swarm architecture.",
      },
    ],
    commits: [
      { repo: "Claim-Analyst-Agent-Workflow", message: "feat: refine multi-agent claim verification pipeline", ago: "1d ago" },
      { repo: "OpenDrive-Games", message: "perf: optimize telemetry sync frame loop", ago: "5d ago" },
      { repo: "OpenDrive-Games", message: "fix: resolve collision bounds edge case", ago: "8d ago" },
      { repo: "Sessionmesh-Harness", message: "chore: update session state serializer", ago: "22d ago" },
    ],
  },
  kaggle: {
    contributions: 29,
    datasetsCount: 10,
    notebooksCount: 9,
    datasets: [
      { title: "Insurance Company Dataset", date: "Mar 4, 2026", votes: 0, size: "0.0 MB" },
      { title: "SOC Analysis Datasey", date: "Mar 4, 2026", votes: 0, size: "19.4 MB" },
      { title: "Tugas 3 Deep Learning - Video", date: "Mar 2, 2026", votes: 2, size: "1834.8 MB" },
      { title: "Tugas 3 Deep Learning - Picture", date: "Mar 2, 2026", votes: 0, size: "6889.5 MB" },
      { title: "National Solar Radiation Database (NSRDB)", date: "Mar 1, 2026", votes: 1, size: "0.3 MB" },
      { title: "Tugas 3 Deep Learning - Voice", date: "Feb 28, 2026", votes: 0, size: "4266.6 MB" },
      { title: "SQL Injection Dataset", date: "Jan 18, 2026", votes: 1, size: "0.4 MB" },
      { title: "Network Intrusion Detection Systems Dataset", date: "Jan 12, 2026", votes: 2, size: "11.9 MB" },
      { title: "DatasetBook", date: "Dec 20, 2025", votes: 0, size: "0.1 MB" },
      { title: "DDOS Dataset", date: "Dec 14, 2025", votes: 1, size: "1.7 MB" },
    ],
    notebooks: [
      { title: "Churn Prediction", meta: "2 months ago · 3 Votes · Score: 0.91404" },
      { title: "renewable energy prediction model", meta: "2 months ago · 0 Votes · Private" },
      { title: "DDoSDetection_AdaptiveAttention", meta: "2 months ago · 0 Votes · 0 comments" },
      { title: "Mushroom Classification", meta: "2 months ago · 0 Votes · 1 comment" },
      { title: "IrisProject.Rmd", meta: "2 months ago · 0 Votes · 0 comments" },
    ],
    models: [
      { title: "Deep Sequential Learning for Fraud Detection", meta: "Public Asset · 0 Votes" },
      { title: "MobileNetv2", meta: "Public Asset · 0 Votes" },
      { title: "Violence Recognition System", meta: "Dec 25, 2026 · 0 Votes · Public Asset" },
    ],
    competitions: [
      { title: "Predict Customer Churn", teams: "4142 Teams" },
      { title: "Tugas 2 Machine learning", teams: "6 Teams" },
      { title: "March Machine Learning Mania 2026", teams: "3462 Teams" },
      { title: "ADIKARA 2025 - Indonesian Credit Score", teams: "49 Teams" },
      { title: "Seleksi Data Science Academy COMPFEST 17", teams: "260 Teams" },
      { title: "Penyisihan Data Mining Adikara 2024", teams: "23 Teams" },
      { title: "Housing Prices Competition", teams: "4433 Teams" },
    ],
  },
  wakatime: {
    totalWeekHrs: 1675,
    dailyAvgHrs: 222,
    bestDayHrs: 809,
    allTimeHrs: 1078,
  },
};

export const SOCIAL_LINKS = {
  github: "https://github.com/Arfazrll",
  linkedin: "https://linkedin.com/in/syahril-arfian-almazril",
  instagram: "https://instagram.com/arfazrll",
  workspace: "https://arfazrllworkspace.vercel.app/",
  email: "mailto:azril4974@gmail.com",
};
