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
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  Network,
  LayoutGrid,
  Cpu,
  Image as ImageIcon,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  PROFILE,
  type ProjectDomain,
  type ProjectModule,
} from "@/content/profile";
import { ErpArchitectureDiagram } from "./ErpArchitectureDiagram";
import { TiltCard } from "./TiltCard";

type DomainFilter = "ALL" | ProjectDomain;
type ViewMode = "LIST" | "GRAPH";

const FILTERS: DomainFilter[] = ["ALL", "SYSTEMS", "FULL-STACK", "AI & APIS"];

const ERP_PROJECT_ID = "proj-erp-reconciliation";

/** Accent colors per project node in Graph view. */
const NODE_ACCENTS: Record<string, string> = {
  "proj-erp-reconciliation": "#A855F7",
  "proj-ethos": "#00E5FF",
  "proj-player-value-predictor": "#3B82F6",
  "proj-meeting-notetaker": "#D946EF",
};

/** Highlights [TODO: ...] placeholders so the owner can spot them immediately. */
function renderWithPlaceholders(text: string) {
  const parts = text.split(/(\[TODO:[^\]]+\])/g);
  return parts.map((part, idx) =>
    part.startsWith("[TODO:") ? (
      <span
        key={idx}
        className="rounded border border-[rgba(253,230,138,0.4)] bg-[rgba(253,230,138,0.1)] px-1.5 py-0.5 font-mono text-xs text-[#FDE68A]"
      >
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ),
  );
}

function ErpCaseStudyDetails({
  project,
  onRequestWalkthrough,
}: {
  project: ProjectModule;
  onRequestWalkthrough?: () => void;
}) {
  return (
    <div className="space-y-6">
      {/* Inline SVG Architecture Diagram */}
      <ErpArchitectureDiagram />

      {/* Problem / Solution / Result Write-up */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-[rgba(168,85,247,0.3)] bg-[rgba(168,85,247,0.08)] p-5">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#E9D5FF]">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>PROBLEM</span>
          </div>
          <p className="mt-2.5 font-sans text-sm leading-[1.6] text-[#E2E8F0]">
            {project.problem}
          </p>
        </div>

        <div className="rounded-xl border border-[rgba(0,229,255,0.3)] bg-[rgba(0,229,255,0.08)] p-5">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#00E5FF]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>SOLUTION</span>
          </div>
          <p className="mt-2.5 font-sans text-sm leading-[1.6] text-[#E2E8F0]">
            {project.whatIBuilt}
          </p>
        </div>

        <div className="rounded-xl border border-[rgba(59,130,246,0.35)] bg-[rgba(59,130,246,0.1)] p-5">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#93C5FD]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>RESULT</span>
          </div>
          <p className="mt-2.5 font-sans text-sm leading-[1.6] text-[#E2E8F0]">
            {renderWithPlaceholders(project.outcome)}
          </p>
        </div>
      </div>

      {/* Media / Demo Slot Placeholder */}
      <div className="rounded-xl border border-dashed border-[rgba(56,189,248,0.36)] bg-[rgba(4,6,14,0.78)] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(56,189,248,0.28)] bg-[rgba(59,130,246,0.12)] text-[#00E5FF]">
              <ImageIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs tracking-wider text-[#00E5FF]">
                MEDIA / DEMO SLOT
              </p>
              <p className="mt-1 font-sans text-sm leading-[1.6] text-[#CBD5E1]">
                {renderWithPlaceholders(
                  "[TODO: Add redacted workflow screenshots or short demo video walkthrough]",
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Private Code Notice + Walkthrough Request */}
      <div className="flex flex-col gap-4 rounded-xl border border-[rgba(253,230,138,0.34)] bg-[rgba(253,230,138,0.08)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#FDE68A]" />
          <p className="font-sans text-sm leading-[1.6] text-[#FEF3C7]">
            Source code is private (client/enterprise automation). A short live
            architecture walkthrough is available on request.
          </p>
        </div>
        <a
          href="#uplink"
          onClick={onRequestWalkthrough}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#FDE68A] bg-[rgba(253,230,138,0.14)] px-4 py-2 font-sans text-sm font-semibold text-[#FEF3C7] transition-colors hover:bg-[#FDE68A] hover:text-[#04060E]"
        >
          <span>Request walkthrough</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

function ProjectListCard({
  project,
  onInspect,
  erpExpanded,
  onToggleErpExpanded,
}: {
  project: ProjectModule;
  onInspect: (project: ProjectModule) => void;
  erpExpanded: boolean;
  onToggleErpExpanded: () => void;
}) {
  const isPrivate = project.visibility === "PRIVATE";
  const isErp = project.id === ERP_PROJECT_ID;

  return (
    <TiltCard
      maxTilt={isErp && erpExpanded ? 2.5 : 5}
      className={project.featured ? "md:col-span-2" : ""}
    >
      <article
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-[rgba(10,15,32,0.78)] p-6 backdrop-blur-xl transition-all sm:p-7 ${
          project.featured
            ? "border-[rgba(0,229,255,0.42)] shadow-[0_0_40px_rgba(0,229,255,0.1)]"
            : "border-[rgba(56,189,248,0.24)] hover:border-[rgba(168,85,247,0.48)] hover:shadow-[0_0_32px_rgba(168,85,247,0.14)]"
        }`}
      >
      <div>
        {/* Card Meta Row */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-[#00E5FF]">
            <Box className="h-4 w-4 shrink-0" />
            <span>{project.code}</span>
            <span className="text-[rgba(248,250,252,0.28)]">/</span>
            <span className="text-[#CBD5E1]">{project.domain}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.featured && (
              <span className="rounded border border-[rgba(0,229,255,0.45)] bg-[rgba(0,229,255,0.14)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#00E5FF]">
                FEATURED
              </span>
            )}
            {isPrivate ? (
              <span className="inline-flex items-center gap-1 rounded border border-[rgba(253,230,138,0.4)] bg-[rgba(253,230,138,0.1)] px-2.5 py-0.5 font-mono text-xs text-[#FDE68A]">
                <Lock className="h-3 w-3" />
                PRIVATE ENTERPRISE
              </span>
            ) : (
              <span className="rounded border border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.14)] px-2.5 py-0.5 font-mono text-xs text-[#E9D5FF]">
                PUBLIC REPO
              </span>
            )}
          </div>
        </div>

        <p className="font-mono text-xs tracking-wide text-[#D8B4FE]">
          {project.categoryLabel}
        </p>

        <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F8FAFC] transition-colors group-hover:text-[#00E5FF] sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-1.5 font-sans text-sm font-medium text-[#93C5FD]">
          {project.tagline}
        </p>

        {/* Structured Proof Fields: Problem / What I built / Outcome */}
        <dl className="mt-4 space-y-3 font-sans text-sm leading-[1.6] text-[#CBD5E1] sm:text-[15px]">
          <div>
            <dt className="inline font-semibold text-[#F8FAFC]">Problem: </dt>
            <dd className="inline">{project.problem}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#F8FAFC]">
              What I built:{" "}
            </dt>
            <dd className="inline">{project.whatIBuilt}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#F8FAFC]">Outcome: </dt>
            <dd className="inline">{renderWithPlaceholders(project.outcome)}</dd>
          </div>
        </dl>

        {/* Stack Chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[rgba(56,189,248,0.26)] bg-[rgba(59,130,246,0.12)] px-2.5 py-1 font-mono text-xs text-[#E0F2FE]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* ERP Expandable Inline Full Case Study Panel */}
        {isErp && erpExpanded && (
          <div className="mt-6 border-t border-[rgba(56,189,248,0.2)] pt-6">
            <ErpCaseStudyDetails project={project} />
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(56,189,248,0.16)] pt-4">
        <div className="flex flex-wrap items-center gap-3">
          {isErp ? (
            <>
              <button
                type="button"
                onClick={onToggleErpExpanded}
                aria-expanded={erpExpanded}
                className="inline-flex items-center gap-2 rounded-lg border border-[#00E5FF] bg-[rgba(0,229,255,0.14)] px-4 py-2 font-sans text-sm font-semibold text-[#00E5FF] transition-all hover:bg-[#00E5FF] hover:text-[#04060E]"
              >
                <span>
                  {erpExpanded ? "Hide full case study" : "Full case study"}
                </span>
                {erpExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onInspect(project)}
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#CBD5E1] transition-colors hover:text-[#00E5FF]"
              >
                <span>OPEN DRAWER</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#00E5FF] transition-colors hover:text-[#F8FAFC]"
            >
              <span>OPEN CASE STUDY</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`GitHub — ${project.title} source code`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(56,189,248,0.26)] bg-[rgba(4,6,14,0.7)] px-3 py-1.5 font-mono text-xs text-[#E2E8F0] transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Live Demo — ${project.title}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.12)] px-3 py-1.5 font-mono text-xs text-[#E9D5FF] transition-colors hover:border-[#D8B4FE] hover:bg-[rgba(168,85,247,0.22)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
    </TiltCard>
  );
}

export function ProjectsSection() {
  const [viewMode, setViewMode] = useState<ViewMode>("LIST");
  const [activeDomain, setActiveDomain] = useState<DomainFilter>("ALL");
  const [activeNodeId, setActiveNodeId] = useState<string>(
    PROFILE.projects[0].id,
  );
  const [erpExpanded, setErpExpanded] = useState<boolean>(false);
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

  const topRowProjects = PROFILE.projects.slice(0, 2);
  const bottomRowProjects = PROFILE.projects.slice(2, 4);

  const renderGraphNodeCard = (proj: ProjectModule) => {
    const isSelected = activeNodeId === proj.id;
    const accent = NODE_ACCENTS[proj.id] ?? "#00E5FF";

    return (
      <button
        key={proj.id}
        type="button"
        onMouseEnter={() => setActiveNodeId(proj.id)}
        onFocus={() => setActiveNodeId(proj.id)}
        onClick={() => setActiveNodeId(proj.id)}
        aria-pressed={isSelected}
        className={`group flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left backdrop-blur-xl transition-all duration-200 sm:p-6 ${
          isSelected
            ? "border-[#00E5FF] bg-[rgba(10,15,32,0.95)] shadow-[0_0_32px_rgba(0,229,255,0.2)]"
            : "border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.82)] hover:border-[#C084FC]"
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-xs">
            <span
              className="inline-flex items-center gap-1.5"
              style={{ color: accent }}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: accent,
                  boxShadow: `0 0 8px ${accent}`,
                }}
              />
              {`${proj.code} // ${proj.domain}`}
            </span>
            {proj.featured ? (
              <span className="text-[#00E5FF]">FEATURED</span>
            ) : proj.visibility === "PRIVATE" ? (
              <span className="text-[#FDE68A]">PRIVATE</span>
            ) : (
              <span className="text-[#CBD5E1]">PUBLIC</span>
            )}
          </div>

          <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#00E5FF]">
            {proj.title}
          </h3>
          <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#CBD5E1]">
            {proj.tagline}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[rgba(56,189,248,0.14)] pt-3 font-mono text-xs">
          <span className={isSelected ? "text-[#00E5FF]" : "text-[#A8B8CE]"}>
            {isSelected ? "ACTIVE IN INSPECTOR" : "SELECT SYSTEM"}
          </span>
          <ChevronRight
            className={`h-4 w-4 shrink-0 transition-transform ${
              isSelected
                ? "translate-x-0.5 text-[#00E5FF]"
                : "text-[#A8B8CE] group-hover:text-[#00E5FF]"
            }`}
          />
        </div>
      </button>
    );
  };

  return (
    <section
      id="modules"
      aria-labelledby="heading-modules"
      className="relative px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Section Header + View Mode Toggle */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00E5FF]">
              02 // DEPLOYED.SYSTEMS
            </p>
            <h2
              id="heading-modules"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Selected Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* List / Graph View Switcher */}
            <div
              role="group"
              aria-label="Project layout mode"
              className="inline-flex rounded-lg border border-[rgba(56,189,248,0.26)] bg-[rgba(10,15,32,0.78)] p-1 font-sans text-sm font-medium backdrop-blur-md"
            >
              <button
                type="button"
                aria-pressed={viewMode === "LIST"}
                onClick={() => setViewMode("LIST")}
                className={`inline-flex items-center gap-1.5 rounded px-3.5 py-1.5 transition-all ${
                  viewMode === "LIST"
                    ? "bg-[rgba(59,130,246,0.26)] text-[#00E5FF]"
                    : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
                <span>List view</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "GRAPH"}
                onClick={() => setViewMode("GRAPH")}
                className={`inline-flex items-center gap-1.5 rounded px-3.5 py-1.5 transition-all ${
                  viewMode === "GRAPH"
                    ? "bg-[rgba(168,85,247,0.26)] text-[#E9D5FF]"
                    : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                }`}
              >
                <Network className="h-4 w-4" />
                <span>Graph view</span>
              </button>
            </div>
          </div>
        </div>

        {/* LIST VIEW (Default): Filterable Proof-Driven Grid */}
        {viewMode === "LIST" ? (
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
                  erpExpanded={erpExpanded}
                  onToggleErpExpanded={() => setErpExpanded((prev) => !prev)}
                />
              ))}
            </div>
          </div>
        ) : (
          /* GRAPH VIEW: Zero-Overlap Symmetric Systems Topology + Live Inspector */
          <div className="space-y-6">
            <div className="rounded-2xl border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.72)] p-5 shadow-[0_0_50px_rgba(59,130,246,0.1)] backdrop-blur-xl sm:p-7">
              {/* Row 1: Systems 01 & 02 (equal-height grid) */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {topRowProjects.map((proj) => renderGraphNodeCard(proj))}
              </div>

              {/* Upper Connector Pipes (Row 1 -> Center Hub) */}
              <div
                aria-hidden="true"
                className="mx-auto hidden h-12 w-full max-w-4xl md:block"
              >
                <svg
                  viewBox="0 0 800 56"
                  className="h-full w-full"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 200 0 L 200 22 Q 200 32 212 32 L 388 32 Q 400 32 400 44 L 400 56"
                    stroke={
                      activeNodeId === topRowProjects[0]?.id
                        ? "#00E5FF"
                        : "rgba(56, 189, 248, 0.34)"
                    }
                    strokeWidth={
                      activeNodeId === topRowProjects[0]?.id ? 2.4 : 1.5
                    }
                  />
                  <path
                    d="M 600 0 L 600 22 Q 600 32 588 32 L 412 32 Q 400 32 400 44 L 400 56"
                    stroke={
                      activeNodeId === topRowProjects[1]?.id
                        ? "#00E5FF"
                        : "rgba(56, 189, 248, 0.34)"
                    }
                    strokeWidth={
                      activeNodeId === topRowProjects[1]?.id ? 2.4 : 1.5
                    }
                  />
                </svg>
              </div>

              {/* Mobile vertical connector */}
              <div
                aria-hidden="true"
                className="mx-auto my-3 h-6 w-px bg-gradient-to-b from-[#00E5FF] to-[#A855F7] md:hidden"
              />

              {/* Center Hub Row */}
              <div className="flex justify-center">
                <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[rgba(0,229,255,0.42)] bg-[rgba(4,6,14,0.92)] px-5 py-3 text-center shadow-[0_0_36px_rgba(0,229,255,0.16)] backdrop-blur-xl">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(168,85,247,0.5)] bg-[rgba(59,130,246,0.16)] text-[#00E5FF]">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs tracking-widest text-[#00E5FF]">
                    [ OKULLO.CORE // SYSTEMS ARCHITECTURE ]
                  </span>
                </div>
              </div>

              {/* Mobile vertical connector */}
              <div
                aria-hidden="true"
                className="mx-auto my-3 h-6 w-px bg-gradient-to-b from-[#A855F7] to-[#00E5FF] md:hidden"
              />

              {/* Lower Connector Pipes (Center Hub -> Row 2) */}
              <div
                aria-hidden="true"
                className="mx-auto hidden h-12 w-full max-w-4xl md:block"
              >
                <svg
                  viewBox="0 0 800 56"
                  className="h-full w-full"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 400 0 L 400 12 Q 400 24 388 24 L 212 24 Q 200 24 200 34 L 200 56"
                    stroke={
                      activeNodeId === bottomRowProjects[0]?.id
                        ? "#A855F7"
                        : "rgba(168, 85, 247, 0.34)"
                    }
                    strokeWidth={
                      activeNodeId === bottomRowProjects[0]?.id ? 2.4 : 1.5
                    }
                  />
                  <path
                    d="M 400 0 L 400 12 Q 400 24 412 24 L 588 24 Q 600 24 600 34 L 600 56"
                    stroke={
                      activeNodeId === bottomRowProjects[1]?.id
                        ? "#D946EF"
                        : "rgba(168, 85, 247, 0.34)"
                    }
                    strokeWidth={
                      activeNodeId === bottomRowProjects[1]?.id ? 2.4 : 1.5
                    }
                  />
                </svg>
              </div>

              {/* Row 2: Systems 03 & 04 (equal-height grid) */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {bottomRowProjects.map((proj) => renderGraphNodeCard(proj))}
              </div>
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
                    {activeProject.whatIBuilt}
                  </p>
                  <p className="mt-2 font-sans text-sm leading-[1.6] text-[#E2E8F0]">
                    <span className="font-semibold text-[#F8FAFC]">
                      Outcome:{" "}
                    </span>
                    {renderWithPlaceholders(activeProject.outcome)}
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
                      className="inline-flex items-center gap-2 rounded-lg border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.8)] px-4 py-2.5 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      <span>GITHUB</span>
                    </a>
                  )}
                </div>
              </div>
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
            className="relative flex h-full w-full max-w-3xl flex-col justify-between overflow-y-auto border-l border-[rgba(56,189,248,0.28)] bg-[#060916] p-6 shadow-2xl sm:p-8"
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

              {/* ERP Special Architecture Diagram + Media Slot + Private Notice OR Standard Problem/What I Built/Outcome */}
              {drawerProject.id === ERP_PROJECT_ID ? (
                <div className="mt-7">
                  <ErpCaseStudyDetails
                    project={drawerProject}
                    onRequestWalkthrough={() => setDrawerProject(null)}
                  />
                </div>
              ) : (
                <div className="mt-7 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                        <span>WHAT I BUILT</span>
                      </div>
                      <p className="mt-2 font-sans text-sm leading-[1.6] text-[#E2E8F0]">
                        {drawerProject.whatIBuilt}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[rgba(59,130,246,0.34)] bg-[rgba(59,130,246,0.1)] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#93C5FD]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>OUTCOME</span>
                    </div>
                    <p className="mt-2 font-sans text-sm leading-[1.6] text-[#E2E8F0]">
                      {renderWithPlaceholders(drawerProject.outcome)}
                    </p>
                  </div>
                </div>
              )}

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
