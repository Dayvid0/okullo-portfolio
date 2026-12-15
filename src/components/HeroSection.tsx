"use client";

import React from "react";
import {
  ArrowDown,
  ArrowDownRight,
  Download,
  GraduationCap,
  Layers,
  Mail,
  Terminal,
  Cpu,
  MapPin,
  Workflow,
} from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useMatrixControl } from "./MatrixControlContext";
import { CyborgPortrait } from "./CyborgPortrait";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const HERO_FACTS = [
  {
    id: "education",
    label: "Graduated 2026 (BIT)",
    dot: "#00E5FF",
    icon: GraduationCap,
  },
  {
    id: "erp",
    label: "Odoo + QuickBooks integration",
    dot: "#3B82F6",
    icon: Workflow,
  },
  {
    id: "stack",
    label: "Python · TypeScript · FastAPI",
    dot: "#C084FC",
    icon: Layers,
  },
  {
    id: "location",
    label: "Kampala, UG",
    dot: "#22C55E",
    icon: MapPin,
  },
] as const;

export function HeroSection() {
  const { openTerminal, sceneMode, setSceneMode } = useMatrixControl();
  const { identity } = PROFILE;

  return (
    <section
      id="boot"
      aria-labelledby="heading-hero"
      className="relative flex flex-col justify-center px-4 pb-14 pt-24 sm:px-6 lg:pb-16 lg:pt-28 xl:min-h-[calc(100svh-1rem)]"
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Main Two-Column Composition: Headline + Animated Cyborg Portrait */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-12">
          {/* Left Column: Eyebrow, Headline, Summary & Actions */}
          <div className="min-w-0">
            {/* Compact Single Eyebrow Row */}
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              {identity.availability.enabled && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(34,197,94,0.38)] bg-[rgba(10,15,32,0.82)] px-3.5 py-1 font-sans text-xs font-medium text-[#DCFCE7] backdrop-blur-xl sm:text-[13px]">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_10px_#22C55E]" />
                  </span>
                  <span>{identity.availability.label}</span>
                </div>
              )}

              <span className="font-mono text-xs tracking-widest text-[#00E5FF]">
                00 // SYS.BOOT
              </span>
            </div>

            {/* Primary Statement Headline */}
            <h1
              id="heading-hero"
              className="text-balance font-display text-[clamp(1.95rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F8FAFC]"
            >
              Building{" "}
              <span className="bg-gradient-to-r from-[#00E5FF] via-[#3B82F6] to-[#A855F7] bg-clip-text text-transparent sm:whitespace-nowrap">
                intelligent systems
              </span>{" "}
              that connect ideas to reality.
            </h1>

            {/* Subtitle */}
            <p className="mt-3 font-sans text-sm font-medium tracking-wide text-[#7DD3FC] sm:text-[15px]">
              Software Developer · Backend Engineering · AI &amp; Systems
              Integration
            </p>

            {/* Concise Verified Summary */}
            <p className="mt-3 max-w-xl font-sans text-[15px] leading-[1.6] text-[#CBD5E1]">
              {identity.summary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#uplink"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00E5FF] via-[#38BDF8] to-[#3B82F6] px-5 py-2.5 font-sans text-sm font-semibold text-[#04060E] shadow-[0_0_28px_rgba(0,229,255,0.3)] transition-all hover:brightness-110 hover:shadow-[0_0_36px_rgba(0,229,255,0.44)]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact me</span>
              </a>

              <a
                href={`${BASE_PATH}${identity.cvUrl}`}
                download
                title="CV PDF placeholder — add public/cv/okullo-david-cv.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[rgba(56,189,248,0.42)] bg-[rgba(10,15,32,0.78)] px-4 py-2.5 font-sans text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all hover:border-[#C084FC] hover:bg-[rgba(168,85,247,0.16)] hover:text-[#00E5FF]"
              >
                <Download className="h-4 w-4 text-[#00E5FF]" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Tertiary Links + Compact 3D Field Switcher */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5">
              <a
                href="#modules"
                className="group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#CBD5E1] transition-colors hover:text-[#00E5FF]"
              >
                <span>Explore systems</span>
                <ArrowDownRight className="h-4 w-4 text-[#00E5FF] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={openTerminal}
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#CBD5E1] transition-colors hover:text-[#D8B4FE]"
              >
                <Terminal className="h-4 w-4 text-[#D8B4FE]" />
                <span>Open terminal</span>
              </button>

              <div
                role="group"
                aria-label="3D background mode"
                className="inline-flex items-center gap-1 rounded-lg border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] p-0.5 font-mono text-xs backdrop-blur-md"
              >
                <Cpu className="mx-1.5 h-3.5 w-3.5 text-[#A8B8CE]" />
                <button
                  type="button"
                  aria-pressed={sceneMode === "matrix"}
                  onClick={() => setSceneMode("matrix")}
                  className={`rounded px-2 py-1 transition-colors ${
                    sceneMode === "matrix"
                      ? "bg-[rgba(0,229,255,0.18)] text-[#00E5FF]"
                      : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                  }`}
                >
                  NEBULA
                </button>
                <button
                  type="button"
                  aria-pressed={sceneMode === "neural"}
                  onClick={() => setSceneMode("neural")}
                  className={`rounded px-2 py-1 transition-colors ${
                    sceneMode === "neural"
                      ? "bg-[rgba(168,85,247,0.24)] text-[#E9D5FF]"
                      : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                  }`}
                >
                  NEURAL
                </button>
              </div>
            </div>

            {/* Concrete Scannable Facts Strip (2x2 on mobile, wrap row on sm+) */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              {HERO_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.id}
                    className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-[rgba(56,189,248,0.22)] bg-[rgba(10,15,32,0.76)] px-3 py-2 font-sans text-xs font-medium text-[#F8FAFC] backdrop-blur-md sm:rounded-full sm:px-3.5 sm:py-1.5 sm:text-[13px]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor: fact.dot,
                        boxShadow: `0 0 8px ${fact.dot}`,
                      }}
                    />
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1]" />
                    <span className="truncate">{fact.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Animated Half-Human / Half-Robot Cybernetic Portrait */}
          <div className="min-w-0">
            <CyborgPortrait />
          </div>
        </div>

        {/* Normal-Flow Scroll-Down Indicator (zero overlap on any viewport) */}
        <div className="mt-8 flex justify-center lg:justify-end">
          <a
            href="#specs"
            aria-label="Scroll to skills and core stack"
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(56,189,248,0.32)] bg-[rgba(10,15,32,0.78)] text-[#00E5FF] backdrop-blur-md transition-all hover:border-[#C084FC] hover:bg-[rgba(168,85,247,0.2)] hover:text-[#F8FAFC]"
          >
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
