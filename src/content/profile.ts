/**
 * ============================================================================
 * OKULLO DAVID — VERIFIED PORTFOLIO PROFILE & ENGINEERING DATA
 * ============================================================================
 * Single source of truth for all personal data rendered across the UI and
 * the interactive client-side Sentient Terminal.
 */

export type ProjectDomain = "FULL-STACK" | "SYSTEMS" | "AI & APIS";
export type ProjectVisibility = "PUBLIC" | "PRIVATE";

export interface ProfileIdentity {
  nodeId: string;
  systemTag: string;
  name: string;
  fullName: string;
  title: string;
  headline: string;
  location: string;
  email: string;
  phoneNote: string;
  formspreeEndpoint: string;
  summary: string;
  coreStackBadges: string[];
  availability: {
    enabled: boolean;
    label: string;
  };
  cvUrl: string;
}

export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  label: string;
  items: string[];
}

export interface ProjectModule {
  id: string;
  code: string;
  title: string;
  categoryLabel: string;
  domain: ProjectDomain;
  visibility: ProjectVisibility;
  featured?: boolean;
  tagline: string;
  summary: string;
  problem: string;
  whatIBuilt: string;
  outcome: string;
  architecture: string[];
  stack: string[];
  repoUrl: string | null;
  liveUrl: string | null;
}

export interface ExperienceEntry {
  id: string;
  code: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  ownershipSummary: string;
  summary: string;
  highlights: string[];
}

export interface SocialLink {
  id: "github" | "linkedin" | "x";
  label: string;
  handle: string;
  href: string;
}

export interface ProfileData {
  identity: ProfileIdentity;
  education: EducationRecord[];
  coreStrengths: string[];
  skillCategories: SkillCategory[];
  projects: ProjectModule[];
  experience: ExperienceEntry[];
  socials: SocialLink[];
}

export const PROFILE: ProfileData = {
  identity: {
    nodeId: "OKULLO_DAVID",
    systemTag: "ODO.SYS // SENTIENT_MATRIX",
    name: "Okullo David",
    fullName: "Okullo David Ongom",
    title: "Software Developer",
    headline:
      "Software Developer | Backend Engineering | AI & Systems Integration",
    location: "Kampala, Uganda",
    email: "dvdokullo@gmail.com",
    phoneNote: "Phone available on request",
    // [TODO: replace YOUR_FORMSPREE_ID with your real Formspree form ID from https://formspree.io]
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_ID",
    summary:
      "I build practical software products and intelligent systems that solve real-world problems. My work spans backend development, API integrations, database-driven applications, business process automation and product engineering. I'm particularly interested in building reliable systems that connect technology with real business needs.",
    coreStackBadges: ["Python", "TypeScript", "FastAPI", "SQL", "AI Integration"],
    availability: {
      enabled: true,
      label: "Open to work / available for projects",
    },
    cvUrl: "/cv/okullo-david-cv.pdf", // [PLACEHOLDER: drop your CV PDF at public/cv/okullo-david-cv.pdf]
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@Dayvid0",
      href: "https://github.com/Dayvid0",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "okullo-david",
      href: "https://www.linkedin.com/in/okullo-david-b6688533a/",
    },
    {
      id: "x",
      label: "X / Twitter",
      handle: "@DayVid90794484",
      href: "https://x.com/DayVid90794484",
    },
  ],

  education: [
    {
      id: "edu-vu-bit",
      degree: "Bachelor of Information Technology",
      institution: "Victoria University",
      location: "Kampala, Uganda",
      graduationYear: "2026",
    },
  ],

  coreStrengths: [
    "Python",
    "FastAPI",
    "TypeScript",
    "SQL",
    "Odoo/ERP integration",
    "LLM integration",
    "REST APIs",
    "PostgreSQL",
  ],

  skillCategories: [
    {
      id: "skill-backend",
      code: "MOD.01",
      label: "Backend Development",
      items: ["Python", "FastAPI", "REST APIs", "Node.js"],
    },
    {
      id: "skill-frontend",
      code: "MOD.02",
      label: "Frontend Development",
      items: [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "HTML",
        "CSS",
      ],
    },
    {
      id: "skill-databases",
      code: "MOD.03",
      label: "Databases",
      items: ["PostgreSQL", "MySQL", "SQLite / libSQL", "SQL", "Drizzle ORM"],
    },
    {
      id: "skill-ai",
      code: "MOD.04",
      label: "AI & Automation",
      items: [
        "LLM Integrations",
        "AI Agents",
        "Workflow Automation",
        "Model Orchestration",
      ],
    },
    {
      id: "skill-systems",
      code: "MOD.05",
      label: "Systems Integration",
      items: [
        "Odoo ERP",
        "QuickBooks Online",
        "API Integrations",
        "Financial Reconciliation Workflows",
      ],
    },
    {
      id: "skill-devops",
      code: "MOD.06",
      label: "DevOps & Infrastructure",
      items: ["Linux", "Ubuntu", "Docker", "Git", "GitHub", "CLI Tooling"],
    },
    {
      id: "skill-architecture",
      code: "MOD.07",
      label: "Application Architecture",
      items: [
        "Authentication",
        "Multi-Tenant Systems",
        "Database Migrations",
        "Background Jobs",
        "Offline-First Workflows",
      ],
    },
  ],

  projects: [
    {
      id: "proj-erp-reconciliation",
      code: "DEPLOY.01",
      title: "ERP & Financial Reconciliation Automation",
      categoryLabel: "Featured · Systems Integration & Automation",
      domain: "SYSTEMS",
      visibility: "PRIVATE",
      featured: true,
      tagline:
        "Intelligent QuickBooks Online & Odoo ERP financial operations bridge",
      summary:
        "An intelligent automation system connecting QuickBooks Online and Odoo ERP to automate document processing, sales order creation, invoice workflows, delivery validation, and bank reconciliation.",
      problem:
        "Manual data entry and reconciliation across ERP and accounting platforms introduces billing discrepancies, slow turnaround times, and high operational overhead.",
      whatIBuilt:
        "Engineered a multi-stage Python automation pipeline combining REST APIs, XML-RPC, SQL validation, browser automation, and AI agent orchestration with strict draft-first financial safeguards.",
      outcome:
        "Automated cross-system invoice, sales order, and bank reconciliation workflows with draft-first safeguards. [TODO: add real metrics for ERP project — e.g., hours saved/week, reconciliation accuracy, or invoices processed/month]",
      stack: [
        "Python",
        "Odoo ERP",
        "QuickBooks Online",
        "REST APIs",
        "SQL",
        "AI Agents",
        "Model Orchestration",
        "Browser Automation",
      ],
      architecture: [
        "Multi-stage cross-system financial validation between QuickBooks Online and Odoo ERP",
        "Automated invoice, sales order lifecycle, and delivery verification workflows",
        "Bank statement matching and evidence-based reconciliation checks",
        "Draft-first execution safeguards to prevent unreviewed financial mutations",
      ],
      repoUrl: null,
      liveUrl: null,
    },
    {
      id: "proj-ethos",
      code: "DEPLOY.02",
      title: "ETHOS",
      categoryLabel: "Full-Stack Product Engineering",
      domain: "FULL-STACK",
      visibility: "PUBLIC",
      featured: false,
      tagline:
        "Personal development, habit tracking, journaling & finance platform",
      summary:
        "A private-by-default personal development and productivity platform designed to help people organize their lives, build consistent habits, manage goals, reflect through journaling, and track finances.",
      problem:
        "Most productivity tools fragment habits, journaling, goals, and personal finance across disconnected apps and fail when connectivity drops.",
      whatIBuilt:
        "Built a unified, offline-capable Next.js PWA with multi-tenant session isolation, modular life-tracking domains, and automated background recurrence workflows.",
      outcome:
        "Shipped a live full-stack PWA spanning 43 routes, 114 API handlers, 32 database migrations, and 62 automated test files. [TODO: add user/usage metrics if applicable]",
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Drizzle ORM",
        "SQLite / libSQL",
        "Better Auth",
        "React Query",
        "Zustand",
      ],
      architecture: [
        "Full-stack Next.js App Router architecture spanning 43 routes and 114 API handlers",
        "Multi-tenant data model with Better Auth session-based access control and 32 Drizzle SQL migrations",
        "Offline localStorage sync queue for resilient habit tracking",
        "Automated cron pipelines for recurring tasks, habit schedules, and web-push notifications",
        "Modular finance (UGX/USD), journaling, goals, analytics, and PDF reading modules backed by 62 test files",
      ],
      repoUrl: "https://github.com/Dayvid0/PROJECT-365",
      liveUrl: "https://ethos-habits.vercel.app/",
    },
    {
      id: "proj-player-value-predictor",
      code: "DEPLOY.03",
      title: "Player Value Predictor",
      categoryLabel: "Backend API & AI Integration",
      domain: "AI & APIS",
      visibility: "PUBLIC",
      tagline:
        "Data-driven football transfer valuation API with AI-assisted explanations",
      summary:
        "A football player valuation application estimating top-five-league transfer market values from player profiles and match statistics, paired with plain-English AI explanations.",
      problem:
        "Raw statistical valuation models output opaque numbers that scouts, analysts, and fans struggle to interpret or trust.",
      whatIBuilt:
        "Wrapped a benchmarked LightGBM valuation model inside a production-ready FastAPI service with structured AI explanation generation and deterministic fallbacks when LLM APIs are unavailable.",
      outcome:
        "Delivered a documented FastAPI valuation service with LightGBM holdout R² 0.763 and natural-language AI explanations with deterministic fallbacks.",
      stack: [
        "Python",
        "FastAPI",
        "JavaScript",
        "HTML",
        "CSS",
        "LLM Integration",
        "Docker",
        "GitHub Actions",
      ],
      architecture: [
        "REST API backend and static frontend served cleanly from FastAPI with Swagger/OpenAPI docs",
        "Chronologically validated LightGBM model (R² 0.763 on 2023–25 holdout) with checksummed release artifacts",
        "AI-assisted natural-language explanations with deterministic fallback responses",
        "Hardened non-root Docker container, CI workflow, and Render cloud deployment",
      ],
      repoUrl:
        "https://github.com/Dayvid0/transfer-fee-predictor/tree/main/player-value-predictor",
      liveUrl: "https://player-value-predictor-api.onrender.com/docs",
    },
    {
      id: "proj-meeting-notetaker",
      code: "DEPLOY.04",
      title: "Real-Time AI Meeting Note-Taker",
      categoryLabel: "AI Systems & Real-Time Streaming",
      domain: "AI & APIS",
      visibility: "PUBLIC",
      tagline:
        "Bot-free Chrome extension + FastAPI relay for live transcripts & AI summaries",
      summary:
        "A Chrome MV3 extension and FastAPI streaming relay that captures meeting-tab and microphone audio without joining as a bot, delivering live diarized transcripts and rolling AI summaries.",
      problem:
        "Meeting bots are intrusive and often blocked by clients, while raw transcripts require manual cleanup to extract decisions and action items.",
      whatIBuilt:
        "Built a local-capture MV3 extension streaming audio through a FastAPI WebSocket relay to Deepgram for real-time transcription and Gemini for rolling summaries, decisions, and Markdown export.",
      outcome:
        "Built a working bot-free Chrome MV3 extension + FastAPI/Deepgram/Gemini streaming pipeline with Markdown export. [TODO: add live demo URL once published]",
      stack: [
        "TypeScript",
        "Chrome MV3",
        "Python",
        "FastAPI",
        "Deepgram",
        "Gemini API",
        "Docker",
      ],
      architecture: [
        "Bot-free dual-channel audio capture (meeting tab + microphone) in Chrome MV3",
        "Low-latency FastAPI WebSocket audio relay to Deepgram streaming transcription",
        "Rolling Gemini summarization pipeline extracting key decisions and action items",
        "Session history management and one-click Markdown export with documented architecture & privacy specs",
      ],
      repoUrl: "https://github.com/Dayvid0/Real-Time-AI-Meeting-Note-Taker",
      liveUrl: null,
    },
  ],

  experience: [
    {
      id: "exp-tech-things-am",
      code: "LOG.01",
      role: "Account Manager | ERP Implementation & Technical Operations",
      organization: "Tech Things Ltd",
      period: "2026 – Present",
      location: "Kampala, Uganda",
      ownershipSummary:
        "Owned client ERP implementation coordination, Odoo workflow troubleshooting, and financial systems automation initiatives.",
      summary:
        "Owned client ERP implementation coordination, Odoo workflow troubleshooting, and financial systems automation initiatives.",
      highlights: [
        "Configured and maintained Odoo ERP business management workflows across client deployments, improving operational consistency [TODO: X% faster processing / N clients supported].",
        "Delivered technical requirements gathering and ERP troubleshooting across client teams, resolving workflow blockers [TODO: N issues resolved / X% reduction in turnaround time].",
        "Automated financial systems workflows and external API integrations connecting accounting and ERP data, reducing manual entry [TODO: N hours saved per week].",
        "Coordinated directly between client stakeholders and internal engineering teams to translate operational requirements into working technical solutions.",
      ],
    },
    {
      id: "exp-tech-things-intern",
      code: "LOG.02",
      role: "Functional & Development Intern",
      organization: "Tech Things Ltd",
      period: "9-Week Program · 2026",
      location: "Kampala, Uganda",
      ownershipSummary:
        "Owned hands-on Odoo functional setup, custom development exercises, and client system testing prior to transitioning into Account Management.",
      summary:
        "Owned hands-on Odoo functional setup, custom development exercises, and client system testing prior to transitioning into Account Management.",
      highlights: [
        "Configured Odoo functional modules and built custom development scripts during a 9-week technical track, earning transition into the Account Manager role.",
        "Executed client system setup, QA testing, and operational troubleshooting alongside senior engineers [TODO: N modules/deployments tested].",
      ],
    },
  ],
};
