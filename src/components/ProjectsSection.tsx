"use client";

import React, { useMemo, useState } from "react";
import {
  Box,
  ExternalLink,
  GitBranch,
  Layers,
  Lock,
  X,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Network,
  LayoutGrid,
  Cpu,
} from "lucide-react";
import {
  PROFILE,
  type ProjectDomain,
  type ProjectModule,
} from "@/content/profile";

type DomainFilter = "ALL" | ProjectDomain;
type ViewMode = "GRAPH" | "LIST";

const FILTERS: DomainFilter[] = ["ALL", "FULL-STACK", "SYSTEMS", "AI & APIS"];

/**
 * Spatial coordinates (in 1000x560 SVG viewBox) and shared infrastructure links
 * connecting Okullo David's 4 real systems to the central core hub.
 */
const GRAPH_LAYOUT: Record<
  string,
  {
    x: number;
    y: number;
    accent: string;
    sharedLink: string;
  }
> = {
  "proj-ethos": {
    x: 185,
    y: 128,
    accent: "#00E5FF",
    sharedLink: "TypeScript · Next.js · SQL Migrations",
  },
  "proj-erp-reconciliation": {
    x: 815,
    y: 128,
    accent: "#A855F7",
    sharedLink: "Python · REST APIs · Agent Orchestration",
  },
  "proj-player-value-predictor": {
    x: 185,
    y: 432,
    accent: "#3B82F6",
    sharedLink: "Python · FastAPI · LLM Integration",
  },
  "proj-meeting-notetaker": {
    x: 815,
    y: 432,
    accent: "#D946EF",
    sharedLink: "TypeScript · FastAPI · Streaming AI",
  },
};

const CROSS_LINKS: Array<{
  from: string;
  to: string;
  label: string;
}> = [
  {
    from: "proj-ethos",
    to: "proj-meeting-notetaker",
    label: "TypeScript",
  },
  {
    from: "proj-erp-reconciliation",
    to: "proj-player-value-predictor",
    label: "Python / AI",
  },
  {
    from: "proj-player-value-predictor",
    to: "proj-meeting-notetaker",
    label: "FastAPI · Docker",
  },
  {
    from: "proj-ethos",
    to: "proj-erp-reconciliation",
    label: "SQL & Automation",
  },
];

function ProjectListCard({
  project,
  onInspect,
}: {
  project: ProjectModule;
  onInspect: (project: ProjectModule) => void;
}) {
  const isPrivate = project.visibility === "PRIVATE";

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] p-6 backdrop-blur-xl transition-all hover:border-[rgba(168,85,247,0.48)] hover:shadow-[0_0_32px_rgba(168,85,247,0.14)] sm:p-7">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-[#00E5FF]">
            <Box className="h-4 w-4 shrink-0" />
            <span>{project.code}</span>
            <span className="text-[rgba(248,250,252,0.28)]">/</span>
            <span className="text-[#CBD5E1]">{project.domain}</span>
          </div>

          {isPrivate ? (
            <span className="inline-flex items-center gap-1 rounded border border-[rgba(253,230,138,0.4)] bg-[rgba(253,230,138,0.1)] px-2.5 py-0.5 font-mono text-xs text-[#FDE68A]">
              <Lock className="h-3 w-3" />
              PRIVATE ENTERPRISE
            </span>
          ) : project.featured ? (
            <span className="rounded border border-[rgba(0,229,255,0.4)] bg-[rgba(0,229,255,0.12)] px-2.5 py-0.5 font-mono text-xs text-[#00E5FF]">
              FLAGSHIP
            </span>
          ) : (
            <span className="rounded border border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.14)] px-2.5 py-0.5 font-mono text-xs text-[#E9D5FF]">
              PUBLIC REPO
            </span>
          )}
        </div>

        <p className="font-mono text-xs tracking-wide text-[#D8B4FE]">
          {project.categoryLabel}
        </p>

        <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F8FAFC] transition-colors group-hover:text-[#00E5FF]">
          {project.title}
        </h3>

        <p className="mt-1.5 font-sans text-sm font-medium text-[#93C5FD]">
          {project.tagline}
        </p>

        <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#CBD5E1]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[rgba(56,189,248,0.26)] bg-[rgba(59,130,246,0.12)] px-2.5 py-1 font-mono text-xs text-[#E0F2FE]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="rounded border border-[rgba(248,250,252,0.18)] bg-[rgba(248,250,252,0.06)] px-2.5 py-1 font-mono text-xs text-[#CBD5E1]">
              +{project.stack.length - 6}
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[rgba(56,189,248,0.16)] pt-4">
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#00E5FF] transition-colors hover:text-[#F8FAFC]"
        >
          <span>OPEN CASE STUDY</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} source on GitHub`}
              className="rounded border border-[rgba(56,189,248,0.24)] p-1.5 text-[#CBD5E1] transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
            >
              <GitBranch className="h-3.5 w-3.5" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="rounded border border-[rgba(56,189,248,0.24)] p-1.5 text-[#CBD5E1] transition-colors hover:border-[#D8B4FE] hover:text-[#D8B4FE]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [viewMode, setViewMode] = useState<ViewMode>("GRAPH");
  const [activeDomain, setActiveDomain] = useState<DomainFilter>("ALL");
  const [activeNodeId, setActiveNodeId] = useState<string>(
    PROFILE.projects[0].id,
  );
  const [drawerProject, setDrawerProject] = useState<ProjectModule | null>(
    null,
  );

  const filtered = useMemo(() => {
    if (activeDomain === "ALL") return PROFILE.projects;
    return PROFILE.projects.filter((p) => p.domain === activeDomain);
  }, [activeDomain]);

  const activeProject = useMemo(
    () =>
      PROFILE.projects.find((p) => p.id === activeNodeId) ??
      PROFILE.projects[0],
    [activeNodeId],
  );

  const hubX = 500;
  const hubY = 280;

  return (
    <section id="modules" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        {/* Section Header + View Mode Toggle */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00E5FF]">
              02 // INTERCONNECTED.SYSTEMS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Selected Engineering Architecture
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Graph / List View Switcher */}
            <div
              role="group"
              aria-label="Project layout mode"
              className="inline-flex rounded-lg border border-[rgba(56,189,248,0.26)] bg-[rgba(10,15,32,0.78)] p-1 font-mono text-xs backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setViewMode("GRAPH")}
                className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 transition-all ${
                  viewMode === "GRAPH"
                    ? "bg-[rgba(59,130,246,0.24)] text-[#00E5FF]"
                    : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                <span>GRAPH VIEW</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("LIST")}
                className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 transition-all ${
                  viewMode === "LIST"
                    ? "bg-[rgba(168,85,247,0.24)] text-[#E9D5FF]"
                    : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>LIST VIEW</span>
              </button>
            </div>
          </div>
        </div>

        {/* GRAPH VIEW: Interactive Interconnected Systems Topology + Live Inspector */}
        {viewMode === "GRAPH" ? (
          <div className="space-y-6">
            {/* Desktop Interactive SVG Topology Canvas */}
            <div className="relative hidden overflow-hidden rounded-2xl border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.68)] p-4 shadow-[0_0_50px_rgba(59,130,246,0.1)] backdrop-blur-xl lg:block">
              <div className="relative h-[560px] w-full">
                {/* Animated SVG Connections */}
                <svg
                  viewBox="0 0 1000 560"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="beamActive"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#00E5FF" />
                      <stop offset="50%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#A855F7" />
                    </linearGradient>
                    <radialGradient id="hubHalo" cx="50%" cy="50%" r="50%">
                      <stop
                        offset="0%"
                        stopColor="#00E5FF"
                        stopOpacity="0.24"
                      />
                      <stop
                        offset="60%"
                        stopColor="#A855F7"
                        stopOpacity="0.08"
                      />
                      <stop offset="100%" stopColor="#04060E" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Soft central core halo */}
                  <circle cx={hubX} cy={hubY} r="140" fill="url(#hubHalo)" />

                  {/* Cross-system shared infrastructure links */}
                  {CROSS_LINKS.map((link) => {
                    const a = GRAPH_LAYOUT[link.from];
                    const b = GRAPH_LAYOUT[link.to];
                    if (!a || !b) return null;
                    const highlighted =
                      activeNodeId === link.from || activeNodeId === link.to;
                    const mx = (a.x + b.x) / 2;
                    const my = (a.y + b.y) / 2;
                    return (
                      <g key={`${link.from}-${link.to}`}>
                        <line
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={
                            highlighted
                              ? "rgba(168, 85, 247, 0.45)"
                              : "rgba(56, 189, 248, 0.14)"
                          }
                          strokeWidth={highlighted ? 1.5 : 1}
                          strokeDasharray="5 6"
                          className={highlighted ? "animate-data-flow" : ""}
                        />
                        {highlighted && (
                          <g transform={`translate(${mx}, ${my})`}>
                            <rect
                              x="-54"
                              y="-10"
                              width="108"
                              height="20"
                              rx="6"
                              fill="rgba(4, 6, 14, 0.9)"
                              stroke="rgba(168, 85, 247, 0.4)"
                              strokeWidth="1"
                            />
                            <text
                              textAnchor="middle"
                              y="3"
                              fill="#D8B4FE"
                              fontSize="9.5"
                              fontFamily="monospace"
                            >
                              {link.label}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* Primary Hub-to-Node Curved Data Beams */}
                  {PROFILE.projects.map((proj) => {
                    const pos = GRAPH_LAYOUT[proj.id];
                    if (!pos) return null;
                    const isSelected = activeNodeId === proj.id;
                    const cx = (hubX + pos.x) / 2;
                    const cy = pos.y < hubY ? pos.y + 52 : pos.y - 52;
                    const d = `M ${hubX} ${hubY} Q ${cx} ${cy} ${pos.x} ${pos.y}`;

                    return (
                      <g key={proj.id}>
                        <path
                          d={d}
                          stroke={
                            isSelected
                              ? "url(#beamActive)"
                              : "rgba(56, 189, 248, 0.25)"
                          }
                          strokeWidth={isSelected ? 2.6 : 1.3}
                          strokeOpacity={isSelected ? 0.95 : 0.6}
                        />
                        {isSelected && (
                          <path
                            d={d}
                            stroke="#FDE68A"
                            strokeWidth="2"
                            strokeDasharray="6 18"
                            className="animate-data-flow"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Central Core Hub Node */}
                <div
                  style={{ left: "50%", top: "50%" }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="flex flex-col items-center rounded-2xl border border-[rgba(0,229,255,0.4)] bg-[rgba(4,6,14,0.92)] px-5 py-4 text-center shadow-[0_0_40px_rgba(0,229,255,0.2)] backdrop-blur-xl">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(168,85,247,0.5)] bg-[rgba(59,130,246,0.16)] text-[#00E5FF]">
                      <Cpu className="h-4 w-4" />
                    </div>
                    <span className="mt-2 font-mono text-xs tracking-widest text-[#00E5FF]">
                      OKULLO.CORE
                    </span>
                    <span className="mt-0.5 font-display text-xs font-semibold text-[#F8FAFC]">
                      SYSTEMS ARCHITECTURE
                    </span>
                  </div>
                </div>

                {/* 4 Orbiting Interactive System Nodes */}
                {PROFILE.projects.map((proj) => {
                  const pos = GRAPH_LAYOUT[proj.id];
                  if (!pos) return null;
                  const isSelected = activeNodeId === proj.id;
                  const leftPct = `${(pos.x / 1000) * 100}%`;
                  const topPct = `${(pos.y / 560) * 100}%`;

                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onMouseEnter={() => setActiveNodeId(proj.id)}
                      onFocus={() => setActiveNodeId(proj.id)}
                      onClick={() => {
                        setActiveNodeId(proj.id);
                        setDrawerProject(proj);
                      }}
                      style={{ left: leftPct, top: topPct }}
                      className={`group absolute w-[305px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border p-5 text-left backdrop-blur-xl transition-all duration-200 ${
                        isSelected
                          ? "z-20 scale-[1.03] border-[#00E5FF] bg-[rgba(10,15,32,0.94)] shadow-[0_0_36px_rgba(0,229,255,0.22)]"
                          : "z-10 border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.82)] hover:border-[#C084FC]"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span
                          className="inline-flex items-center gap-1.5"
                          style={{ color: pos.accent }}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: pos.accent,
                              boxShadow: `0 0 8px ${pos.accent}`,
                            }}
                          />
                          {`${proj.code} // ${proj.domain}`}
                        </span>
                        {proj.visibility === "PRIVATE" ? (
                          <span className="text-[#FDE68A]">PRIVATE</span>
                        ) : (
                          <span className="text-[#CBD5E1]">PUBLIC</span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-base font-semibold text-[#F8FAFC] group-hover:text-[#00E5FF]">
                        {proj.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 font-sans text-sm leading-snug text-[#CBD5E1]">
                        {proj.tagline}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-[rgba(56,189,248,0.14)] pt-2 font-mono text-xs text-[#93C5FD]">
                        <span className="truncate">{pos.sharedLink}</span>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile / Tablet Quick Node Selector */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
              {PROFILE.projects.map((proj) => {
                const isSelected = activeNodeId === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveNodeId(proj.id)}
                    className={`rounded-xl border p-5 text-left backdrop-blur-xl transition-all ${
                      isSelected
                        ? "border-[#00E5FF] bg-[rgba(10,15,32,0.9)] shadow-[0_0_24px_rgba(0,229,255,0.16)]"
                        : "border-[rgba(56,189,248,0.22)] bg-[rgba(10,15,32,0.78)]"
                    }`}
                  >
                    <div className="font-mono text-xs text-[#00E5FF]">
                      {`${proj.code} // ${proj.domain}`}
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">
                      {proj.title}
                    </div>
                    <div className="mt-1 font-sans text-sm leading-relaxed text-[#CBD5E1]">
                      {proj.tagline}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Selected System Inspector Panel */}
            <div className="rounded-2xl border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.78)] p-6 shadow-[0_0_40px_rgba(59,130,246,0.1)] backdrop-blur-xl sm:p-7">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="text-[#00E5FF]">
                      ACTIVE_NODE // {activeProject.code}
                    </span>
                    <span className="text-[rgba(248,250,252,0.3)]">·</span>
                    <span className="text-[#D8B4FE]">
                      {activeProject.categoryLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[15px] leading-[1.6] text-[#CBD5E1] sm:text-base">
                    {activeProject.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[rgba(56,189,248,0.26)] bg-[rgba(59,130,246,0.12)] px-2.5 py-1 font-mono text-xs text-[#E0F2FE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDrawerProject(activeProject)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#00E5FF] bg-[rgba(0,229,255,0.14)] px-4 py-2.5 font-mono text-xs font-semibold text-[#00E5FF] transition-all hover:bg-[#00E5FF] hover:text-[#04060E]"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>FULL CASE STUDY</span>
                  </button>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[rgba(168,85,247,0.45)] bg-[rgba(168,85,247,0.14)] px-4 py-2.5 font-mono text-xs font-semibold text-[#E9D5FF] transition-colors hover:bg-[#A855F7] hover:text-[#04060E]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>LIVE DEMO</span>
                    </a>
                  )}

                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.8)] px-4 py-2.5 font-mono text-xs text-[#F1F5F9] transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      <span>GITHUB</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* LIST VIEW: Filterable 2x2 Grid */
          <div>
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="mb-6 flex flex-wrap gap-2"
            >
              {FILTERS.map((domain) => {
                const active = activeDomain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDomain(domain)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs tracking-wider transition-all ${
                        active
                          ? "border-[#00E5FF] bg-[rgba(0,229,255,0.14)] text-[#00E5FF]"
                          : "border-[rgba(56,189,248,0.22)] bg-[rgba(10,15,32,0.78)] text-[#CBD5E1] hover:border-[rgba(168,85,247,0.45)] hover:text-[#F8FAFC]"
                      }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filtered.map((project) => (
                <ProjectListCard
                  key={project.id}
                  project={project}
                  onInspect={setDrawerProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Engineering Case Study Drawer Modal */}
      {drawerProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Engineering case study for ${drawerProject.title}`}
          className="fixed inset-0 z-50 flex items-center justify-end bg-[rgba(4,6,14,0.82)] backdrop-blur-sm"
          onClick={() => setDrawerProject(null)}
        >
          <div
            className="relative flex h-full w-full max-w-2xl flex-col justify-between overflow-y-auto border-l border-[rgba(56,189,248,0.28)] bg-[#060916] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[rgba(56,189,248,0.18)] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#00E5FF]">
                  <Layers className="h-4 w-4" />
                  <span>CASE_STUDY // {drawerProject.code}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerProject(null)}
                  aria-label="Close case study drawer"
                  className="rounded-lg border border-[rgba(56,189,248,0.24)] p-1.5 text-[#CBD5E1] transition-colors hover:border-[#00E5FF] hover:text-[#F8FAFC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Title & Category */}
              <div className="mt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs tracking-widest text-[#D8B4FE]">
                    {drawerProject.categoryLabel.toUpperCase()}
                  </span>
                  {drawerProject.visibility === "PRIVATE" && (
                    <span className="inline-flex items-center gap-1 rounded border border-[rgba(253,230,138,0.4)] bg-[rgba(253,230,138,0.1)] px-2.5 py-0.5 font-mono text-xs text-[#FDE68A]">
                      <Lock className="h-3 w-3" />
                      PRIVATE ENTERPRISE SYSTEM
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  {drawerProject.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] font-medium text-[#93C5FD]">
                  {drawerProject.tagline}
                </p>
                <p className="mt-4 font-sans text-[15px] leading-[1.6] text-[#CBD5E1] sm:text-base">
                  {drawerProject.summary}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[rgba(168,85,247,0.3)] bg-[rgba(168,85,247,0.08)] p-5">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#E9D5FF]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>PROBLEM</span>
                  </div>
                  <p className="mt-2 font-sans text-sm leading-[1.6] text-[#E2E8F0]">
                    {drawerProject.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[rgba(0,229,255,0.3)] bg-[rgba(0,229,255,0.08)] p-5">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#00E5FF]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>SOLUTION</span>
                  </div>
                  <p className="mt-2 font-sans text-sm leading-[1.6] text-[#E2E8F0]">
                    {drawerProject.solution}
                  </p>
                </div>
              </div>

              {/* Architecture & Engineering Decisions */}
              <div className="mt-7">
                <h4 className="font-mono text-xs tracking-widest text-[#00E5FF]">
                  ARCHITECTURE &amp; ENGINEERING DECISIONS
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {drawerProject.architecture.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-[rgba(56,189,248,0.18)] bg-[rgba(10,15,32,0.84)] p-4 font-sans text-sm leading-[1.6] text-[#E2E8F0]"
                    >
                      <span className="font-mono text-xs text-[#D8B4FE]">
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-7">
                <h4 className="font-mono text-xs tracking-widest text-[#00E5FF]">
                  TECH STACK
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {drawerProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[rgba(56,189,248,0.28)] bg-[rgba(59,130,246,0.12)] px-3 py-1 font-mono text-[13px] text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Links Footer */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[rgba(56,189,248,0.18)] pt-5">
              {drawerProject.liveUrl && (
                <a
                  href={drawerProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#00E5FF] bg-[rgba(0,229,255,0.14)] px-4 py-2.5 font-mono text-xs font-semibold text-[#00E5FF] transition-colors hover:bg-[#00E5FF] hover:text-[#04060E]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>VIEW LIVE DEMO</span>
                </a>
              )}

              {drawerProject.repoUrl && (
                <a
                  href={drawerProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[rgba(168,85,247,0.45)] bg-[rgba(168,85,247,0.14)] px-4 py-2.5 font-mono text-xs font-semibold text-[#E9D5FF] transition-colors hover:bg-[#A855F7] hover:text-[#04060E]"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>SOURCE ON GITHUB</span>
                </a>
              )}

              {drawerProject.visibility === "PRIVATE" && (
                <span className="inline-flex items-center gap-2 rounded-lg border border-[rgba(253,230,138,0.35)] bg-[rgba(253,230,138,0.08)] px-4 py-2.5 font-mono text-xs text-[#FDE68A]">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Private Enterprise System — Source Confidential</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
