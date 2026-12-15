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
} from "lucide-react";
import {
  PROFILE,
  type ProjectDomain,
  type ProjectModule,
} from "@/content/profile";

type DomainFilter = "ALL" | ProjectDomain;

const FILTERS: DomainFilter[] = ["ALL", "FULL-STACK", "SYSTEMS", "AI & APIS"];

function ProjectHudCard({
  project,
  onInspect,
}: {
  project: ProjectModule;
  onInspect: (project: ProjectModule) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const isPrivate = project.visibility === "PRIVATE";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(0,255,163,0.2)] bg-[rgba(7,13,18,0.8)] p-6 backdrop-blur-md transition-[transform,border-color] duration-200 hover:border-[rgba(0,255,163,0.48)]"
    >
      {/* Dynamic cursor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 255, 163, 0.12), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-[#00F0FF]">
            <Box className="h-4 w-4 shrink-0" />
            <span>{project.code}</span>
            <span className="text-[rgba(226,248,255,0.25)]">/</span>
            <span className="text-[#8FB4C2]">{project.domain}</span>
          </div>

          {isPrivate ? (
            <span className="inline-flex items-center gap-1 rounded border border-[rgba(255,176,32,0.35)] bg-[rgba(255,176,32,0.08)] px-2 py-0.5 font-mono text-[10px] text-[#FFB020]">
              <Lock className="h-3 w-3" />
              PRIVATE ENTERPRISE
            </span>
          ) : project.featured ? (
            <span className="rounded border border-[rgba(0,255,163,0.4)] bg-[rgba(0,255,163,0.12)] px-2 py-0.5 font-mono text-[10px] text-[#00FFA3]">
              FLAGSHIP
            </span>
          ) : (
            <span className="rounded border border-[rgba(0,240,255,0.3)] bg-[rgba(0,240,255,0.08)] px-2 py-0.5 font-mono text-[10px] text-[#00F0FF]">
              PUBLIC REPO
            </span>
          )}
        </div>

        <p className="font-mono text-[11px] tracking-wide text-[#00FFA3]">
          {project.categoryLabel}
        </p>

        <h3 className="mt-1.5 font-display text-xl font-semibold text-[#E2F8FF] transition-colors group-hover:text-[#00FFA3]">
          {project.title}
        </h3>

        <p className="mt-1 text-xs font-medium text-[#9BE8F5]">
          {project.tagline}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#B6D4DF]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[rgba(0,240,255,0.22)] bg-[rgba(0,240,255,0.06)] px-2.5 py-0.5 font-mono text-[11px] text-[#9BE8F5]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="rounded border border-[rgba(226,248,255,0.14)] bg-[rgba(226,248,255,0.04)] px-2 py-0.5 font-mono text-[11px] text-[#8FB4C2]">
              +{project.stack.length - 6}
            </span>
          )}
        </div>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[rgba(0,255,163,0.12)] pt-4">
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#00FFA3] transition-colors hover:text-[#E2F8FF]"
        >
          <span>READ CASE STUDY</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} source on GitHub`}
              className="rounded border border-[rgba(226,248,255,0.16)] p-1.5 text-[#8FB4C2] transition-colors hover:border-[#00FFA3] hover:text-[#00FFA3]"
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
              className="rounded border border-[rgba(226,248,255,0.16)] p-1.5 text-[#8FB4C2] transition-colors hover:border-[#00F0FF] hover:text-[#00F0FF]"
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
  const [activeDomain, setActiveDomain] = useState<DomainFilter>("ALL");
  const [selected, setSelected] = useState<ProjectModule | null>(null);

  const filtered = useMemo(() => {
    if (activeDomain === "ALL") return PROFILE.projects;
    return PROFILE.projects.filter((p) => p.domain === activeDomain);
  }, [activeDomain]);

  return (
    <section id="modules" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header & Domain Filter */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00FFA3]">
              02 // DEPLOYED.MODULES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#E2F8FF] sm:text-4xl">
              Selected Engineering Case Studies
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-2"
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
                      ? "border-[#00FFA3] bg-[rgba(0,255,163,0.15)] text-[#00FFA3]"
                      : "border-[rgba(0,255,163,0.16)] bg-[rgba(7,13,18,0.72)] text-[#8FB4C2] hover:border-[rgba(0,255,163,0.35)] hover:text-[#E2F8FF]"
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Responsive Case Study Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectHudCard
              key={project.id}
              project={project}
              onInspect={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Engineering Case Study Drawer Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Engineering case study for ${selected.title}`}
          className="fixed inset-0 z-50 flex items-center justify-end bg-[rgba(3,5,7,0.8)] backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative flex h-full w-full max-w-2xl flex-col justify-between overflow-y-auto border-l border-[rgba(0,255,163,0.28)] bg-[#050A0F] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[rgba(0,255,163,0.16)] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#00FFA3]">
                  <Layers className="h-4 w-4" />
                  <span>CASE_STUDY // {selected.code}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study drawer"
                  className="rounded-lg border border-[rgba(0,255,163,0.2)] p-1.5 text-[#8FB4C2] transition-colors hover:border-[#00FFA3] hover:text-[#E2F8FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Title & Category */}
              <div className="mt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] tracking-widest text-[#00F0FF]">
                    {selected.categoryLabel.toUpperCase()}
                  </span>
                  {selected.visibility === "PRIVATE" && (
                    <span className="inline-flex items-center gap-1 rounded border border-[rgba(255,176,32,0.35)] bg-[rgba(255,176,32,0.1)] px-2 py-0.5 font-mono text-[10px] text-[#FFB020]">
                      <Lock className="h-3 w-3" />
                      PRIVATE ENTERPRISE SYSTEM
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[#E2F8FF] sm:text-3xl">
                  {selected.title}
                </h3>
                <p className="mt-2 text-sm text-[#9BE8F5]">
                  {selected.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B6D4DF]">
                  {selected.summary}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[rgba(255,176,32,0.22)] bg-[rgba(255,176,32,0.05)] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#FFB020]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>PROBLEM</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4E6ED]">
                    {selected.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[rgba(0,255,163,0.24)] bg-[rgba(0,255,163,0.05)] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#00FFA3]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>SOLUTION</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4E6ED]">
                    {selected.solution}
                  </p>
                </div>
              </div>

              {/* Architecture & Engineering Decisions */}
              <div className="mt-7">
                <h4 className="font-mono text-xs tracking-widest text-[#00FFA3]">
                  ARCHITECTURE &amp; ENGINEERING DECISIONS
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.architecture.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-[rgba(0,255,163,0.15)] bg-[rgba(7,13,18,0.85)] p-3.5 text-sm text-[#CDE4EC]"
                    >
                      <span className="font-mono text-xs text-[#00F0FF]">
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-7">
                <h4 className="font-mono text-xs tracking-widest text-[#00FFA3]">
                  TECH STACK
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[rgba(0,240,255,0.25)] bg-[rgba(0,240,255,0.08)] px-3 py-1 font-mono text-xs text-[#E2F8FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Links Footer */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[rgba(0,255,163,0.16)] pt-5">
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#00FFA3] bg-[rgba(0,255,163,0.14)] px-4 py-2.5 font-mono text-xs font-semibold text-[#00FFA3] transition-colors hover:bg-[#00FFA3] hover:text-[#030507]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>VIEW LIVE DEMO</span>
                </a>
              )}

              {selected.repoUrl && (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[rgba(0,240,255,0.35)] bg-[rgba(0,240,255,0.1)] px-4 py-2.5 font-mono text-xs font-semibold text-[#00F0FF] transition-colors hover:bg-[#00F0FF] hover:text-[#030507]"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>SOURCE ON GITHUB</span>
                </a>
              )}

              {selected.visibility === "PRIVATE" && (
                <span className="inline-flex items-center gap-2 rounded-lg border border-[rgba(255,176,32,0.35)] bg-[rgba(255,176,32,0.08)] px-4 py-2.5 font-mono text-xs text-[#FFB020]">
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
