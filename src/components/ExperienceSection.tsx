"use client";

import React from "react";
import { Activity, Building2 } from "lucide-react";
import { PROFILE } from "@/content/profile";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00E5FF]">
              04 // EXEC.LOG
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-4xl">
              Experience &amp; Career Progression
            </h2>
          </div>
          <p className="font-mono text-xs text-[#94A3B8]">
            TECH THINGS LTD // ERP &amp; SYSTEMS OPERATIONS
          </p>
        </div>

        {/* Vertical Cybernetic Schematic Timeline */}
        <div className="relative space-y-6 pl-7 before:absolute before:bottom-4 before:left-2.5 before:top-4 before:w-px before:bg-gradient-to-b before:from-[#00E5FF] before:via-[#3B82F6] before:to-[#A855F7] sm:pl-10">
          {PROFILE.experience.map((entry, idx) => (
            <article
              key={entry.id}
              className="relative rounded-2xl border border-[rgba(56,189,248,0.22)] bg-[rgba(10,15,32,0.68)] p-6 backdrop-blur-xl transition-all hover:border-[rgba(168,85,247,0.45)]"
            >
              {/* Node Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#00E5FF] bg-[#04060E] shadow-[0_0_12px_#00E5FF] sm:-left-[37px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <Activity className="h-3.5 w-3.5 text-[#A855F7]" />
                  <span className="text-[#00E5FF]">{entry.code}</span>
                  <span className="text-[rgba(241,245,249,0.25)]">/</span>
                  <span className="text-[#F1F5F9]">{entry.period}</span>
                </div>

                {idx === 0 && (
                  <span className="rounded border border-[rgba(0,229,255,0.35)] bg-[rgba(0,229,255,0.1)] px-2 py-0.5 font-mono text-[10px] text-[#00E5FF]">
                    CURRENT ROLE
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-xl font-semibold text-[#F1F5F9]">
                {entry.role}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[#A855F7]">
                <Building2 className="h-3.5 w-3.5" />
                <span>{entry.organization}</span>
                <span className="text-[rgba(241,245,249,0.28)]">·</span>
                <span className="text-[#94A3B8]">{entry.location}</span>
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                {entry.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-[rgba(56,189,248,0.14)] pt-4">
                {entry.highlights.map((item, hIdx) => (
                  <li
                    key={hIdx}
                    className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
