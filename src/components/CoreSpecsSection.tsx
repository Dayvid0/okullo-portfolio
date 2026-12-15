"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Layers, Sparkles } from "lucide-react";
import { PROFILE } from "@/content/profile";

/** Normalize skill labels to avoid showing duplicates of coreStrengths in "Also familiar with". */
const CORE_NORMALIZED = new Set([
  "python",
  "fastapi",
  "typescript",
  "sql",
  "odoo/erp integration",
  "odoo erp",
  "llm integration",
  "llm integrations",
  "rest apis",
  "postgresql",
]);

export function CoreSpecsSection() {
  const [expanded, setExpanded] = useState(false);

  const secondaryCategories = useMemo(
    () =>
      PROFILE.skillCategories
        .map((cat) => ({
          ...cat,
          items: cat.items.filter(
            (item) => !CORE_NORMALIZED.has(item.trim().toLowerCase()),
          ),
        }))
        .filter((cat) => cat.items.length > 0),
    [],
  );

  const secondaryFlatPreview = useMemo(
    () => secondaryCategories.flatMap((cat) => cat.items),
    [secondaryCategories],
  );

  return (
    <section
      id="specs"
      aria-labelledby="heading-specs"
      className="relative px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00E5FF]">
              01 // CORE.SPECS
            </p>
            <h2
              id="heading-specs"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Skills &amp; Core Stack
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A8B8CE]">
            0{PROFILE.coreStrengths.length} CORE STRENGTHS ·{" "}
            {secondaryFlatPreview.length} ADDITIONAL TECHNOLOGIES
          </p>
        </div>

        {/* Core Strengths (Top 8) */}
        <div className="rounded-2xl border border-[rgba(0,229,255,0.34)] bg-[rgba(10,15,32,0.82)] p-6 shadow-[0_0_40px_rgba(0,229,255,0.08)] backdrop-blur-xl sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#00E5FF]" />
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                Core strengths
              </h3>
            </div>
            <span className="font-mono text-xs tracking-wider text-[#D8B4FE]">
              DAILY PRODUCTION STACK
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {PROFILE.coreStrengths.map((skill) => (
              <span
                key={skill}
                className="rounded-xl border border-[rgba(0,229,255,0.36)] bg-gradient-to-r from-[rgba(0,229,255,0.14)] to-[rgba(59,130,246,0.16)] px-4 py-2.5 font-sans text-sm font-medium text-[#F8FAFC] shadow-[0_0_18px_rgba(0,229,255,0.08)] transition-all hover:border-[#00E5FF] hover:shadow-[0_0_24px_rgba(0,229,255,0.2)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Also Familiar With (Compact Preview + Expandable Full Matrix) */}
        <div className="mt-6 rounded-2xl border border-[rgba(56,189,248,0.22)] bg-[rgba(10,15,32,0.74)] p-6 backdrop-blur-xl sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                Also familiar with
              </h3>
              <p className="mt-1 font-sans text-sm leading-[1.6] text-[#CBD5E1]">
                Frontend, databases, ERP tooling, DevOps, and application
                architecture used across shipped projects.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[rgba(56,189,248,0.34)] bg-[rgba(4,6,14,0.78)] px-4 py-2 font-sans text-sm font-medium text-[#00E5FF] transition-colors hover:border-[#C084FC] hover:text-[#F8FAFC] sm:self-auto"
            >
              <span>
                {expanded ? "Hide technologies" : "Show all technologies"}
              </span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          {!expanded ? (
            /* Compact preview chips when collapsed */
            <div className="mt-5 flex flex-wrap gap-2">
              {secondaryFlatPreview.slice(0, 12).map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[rgba(56,189,248,0.2)] bg-[rgba(4,6,14,0.62)] px-3 py-1 font-mono text-xs text-[#CBD5E1]"
                >
                  {skill}
                </span>
              ))}
              {secondaryFlatPreview.length > 12 && (
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  className="rounded-md border border-[rgba(168,85,247,0.38)] bg-[rgba(168,85,247,0.12)] px-3 py-1 font-mono text-xs text-[#E9D5FF] transition-colors hover:border-[#D8B4FE]"
                >
                  +{secondaryFlatPreview.length - 12} more
                </button>
              )}
            </div>
          ) : (
            /* Grouped secondary categories when expanded */
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[rgba(56,189,248,0.16)] pt-6 md:grid-cols-2 lg:grid-cols-3">
              {secondaryCategories.map((category) => (
                <div
                  key={category.id}
                  className="rounded-xl border border-[rgba(56,189,248,0.2)] bg-[rgba(4,6,14,0.68)] p-5"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-[#00E5FF]" />
                      <span className="font-mono text-xs tracking-widest text-[#A8B8CE]">
                        {category.code}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#D8B4FE]">
                      {category.items.length}
                    </span>
                  </div>

                  <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                    {category.label}
                  </h4>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[rgba(56,189,248,0.22)] bg-[rgba(59,130,246,0.1)] px-2.5 py-1 font-mono text-xs text-[#E2E8F0]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
