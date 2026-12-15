import React from "react";
import { GraduationCap } from "lucide-react";
import { PROFILE } from "@/content/profile";

export function EducationStrip() {
  return (
    <section aria-label="Education" className="relative px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        {PROFILE.education.map((edu) => (
          <div
            key={edu.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] px-6 py-4 backdrop-blur-xl sm:px-7"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-sm text-[#CBD5E1] sm:text-[15px]">
              <GraduationCap className="h-4 w-4 shrink-0 text-[#00E5FF]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#00E5FF]">
                Education
              </span>
              <span className="text-[rgba(248,250,252,0.3)]">·</span>
              <strong className="font-semibold text-[#F8FAFC]">
                {edu.degree}
              </strong>
              <span className="text-[rgba(248,250,252,0.3)]">—</span>
              <span>
                {edu.institution}, {edu.location}
              </span>
            </div>

            <span className="rounded-full border border-[rgba(56,189,248,0.28)] bg-[rgba(4,6,14,0.75)] px-3 py-1 font-mono text-xs font-medium text-[#F8FAFC]">
              Graduated {edu.graduationYear}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
