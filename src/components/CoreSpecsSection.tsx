"use client";

import React from "react";
import { GraduationCap, Layers, MapPin } from "lucide-react";
import { PROFILE } from "@/content/profile";

export function CoreSpecsSection() {
  return (
    <section id="specs" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00E5FF]">
              01 // CORE.SPECS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Technical Capabilities &amp; Education
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A8B8CE]">
            0{PROFILE.skillCategories.length} ENGINEERING DOMAINS
          </p>
        </div>

        {/* Education Card */}
        <div className="mb-8 rounded-2xl border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.78)] p-6 shadow-[0_0_40px_rgba(59,130,246,0.08)] backdrop-blur-xl sm:p-7">
          {PROFILE.education.map((edu) => (
            <div
              key={edu.id}
              className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[rgba(0,229,255,0.3)] bg-[rgba(59,130,246,0.14)] text-[#00E5FF]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs tracking-widest text-[#D8B4FE]">
                    EDUCATION // ACADEMIC FOUNDATION
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2 font-sans text-[15px] leading-[1.6] text-[#CBD5E1] sm:text-base">
                    <span>{edu.institution}</span>
                    <span className="text-[rgba(248,250,252,0.3)]">·</span>
                    <span className="inline-flex items-center gap-1 text-[#A8B8CE]">
                      <MapPin className="h-3.5 w-3.5 text-[#00E5FF]" />
                      {edu.location}
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[rgba(56,189,248,0.24)] bg-[rgba(4,6,14,0.75)] px-4 py-3 font-mono text-xs text-[#A8B8CE] sm:text-right">
                <div className="text-xs tracking-widest text-[#00E5FF]">
                  GRADUATED
                </div>
                <div className="mt-1 text-base font-semibold text-[#F8FAFC]">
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
              className={`group relative overflow-hidden rounded-2xl border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] p-6 backdrop-blur-xl transition-all hover:border-[rgba(168,85,247,0.48)] hover:shadow-[0_0_28px_rgba(168,85,247,0.12)] sm:p-7 ${
                idx === PROFILE.skillCategories.length - 1
                  ? "md:col-span-2 lg:col-span-3"
                  : ""
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#00E5FF]" />
                  <span className="font-mono text-xs tracking-widest text-[#A8B8CE]">
                    {category.code}
                  </span>
                </div>
                <span className="font-mono text-xs tracking-wider text-[#D8B4FE]">
                  {category.items.length} ITEMS
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {category.label}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[rgba(56,189,248,0.24)] bg-[rgba(59,130,246,0.12)] px-3 py-1 font-mono text-[13px] text-[#F1F5F9] transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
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
