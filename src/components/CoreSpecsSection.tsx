"use client";

import React from "react";
import { GraduationCap, Layers, MapPin } from "lucide-react";
import { PROFILE } from "@/content/profile";

export function CoreSpecsSection() {
  return (
    <section id="specs" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00FFA3]">
              01 // CORE.SPECS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#E2F8FF] sm:text-4xl">
              Technical Capabilities &amp; Education
            </h2>
          </div>
          <p className="font-mono text-xs text-[#8FB4C2]">
            {PROFILE.skillCategories.length} ENGINEERING DOMAINS
          </p>
        </div>

        {/* Education Card */}
        <div className="mb-8 rounded-2xl border border-[rgba(0,255,163,0.28)] bg-[rgba(7,13,18,0.78)] p-6 shadow-[0_0_40px_rgba(0,255,163,0.06)] backdrop-blur-md sm:p-8">
          {PROFILE.education.map((edu) => (
            <div
              key={edu.id}
              className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[rgba(0,255,163,0.3)] bg-[rgba(0,255,163,0.1)] text-[#00FFA3]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-widest text-[#00F0FF]">
                    EDUCATION // ACADEMIC FOUNDATION
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#E2F8FF] sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#B6D4DF] sm:text-base">
                    <span>{edu.institution}</span>
                    <span className="text-[rgba(226,248,255,0.3)]">·</span>
                    <span className="inline-flex items-center gap-1 text-[#8FB4C2]">
                      <MapPin className="h-3.5 w-3.5 text-[#00FFA3]" />
                      {edu.location}
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-[rgba(0,255,163,0.2)] bg-[rgba(3,5,7,0.65)] px-4 py-3 font-mono text-xs text-[#8FB4C2] sm:text-right">
                <div className="text-[10px] tracking-widest text-[#00FFA3]">
                  GRADUATED
                </div>
                <div className="mt-1 text-base font-semibold text-[#E2F8FF]">
                  {edu.graduationYear}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 7-Category Skill Matrix Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROFILE.skillCategories.map((category, idx) => (
            <div
              key={category.id}
              className={`group relative overflow-hidden rounded-2xl border border-[rgba(0,255,163,0.18)] bg-[rgba(7,13,18,0.76)] p-6 backdrop-blur-md transition-all hover:border-[rgba(0,255,163,0.42)] ${
                idx === PROFILE.skillCategories.length - 1
                  ? "md:col-span-2 lg:col-span-3"
                  : ""
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#00F0FF]" />
                  <span className="font-mono text-xs tracking-widest text-[#8FB4C2]">
                    {category.code}
                  </span>
                </div>
                <span className="font-mono text-[10px] tracking-wider text-[#00FFA3]">
                  {category.items.length} ITEMS
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-[#E2F8FF]">
                {category.label}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[rgba(0,255,163,0.2)] bg-[rgba(0,255,163,0.06)] px-3 py-1 font-mono text-xs text-[#D6EFF7] transition-colors hover:border-[#00FFA3] hover:text-[#00FFA3]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
