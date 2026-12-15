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
      className="relative flex min-h-screen flex-col justify-center px-4 pb-20 pt-28 sm:px-6"
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Main Two-Column Composition: Headline + Animated Cyborg Portrait */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identrics-inspired Framing & Headline */}
          <div className="lg:col-span-7">
            {/* Top Status Row: Availability Badge + System Boot Tag */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              {identity.availability.enabled && (
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(34,197,94,0.38)] bg-[rgba(10,15,32,0.82)] px-4 py-1.5 font-sans text-xs font-medium text-[#DCFCE7] backdrop-blur-xl sm:text-[13px]">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E] shadow-[0_0_10px_#22C55E]" />
                  </span>
                  <span>{identity.availability.label}</span>
                </div>
              )}

              <div className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.78)] px-3.5 py-1.5 font-mono text-xs tracking-widest text-[#00E5FF] backdrop-blur-xl">
                <span>00 // SYS.BOOT</span>
                <span className="text-[rgba(248,250,252,0.32)]">|</span>
                <span className="text-[#F8FAFC]">
                  [ {identity.name.toUpperCase()} ]
                </span>
              </div>
            </div>

            {/* Primary Statement Headline */}
            <h1
              id="heading-hero"
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem]"
            >
              Building{" "}
              <span className="bg-gradient-to-r from-[#00E5FF] via-[#3B82F6] to-[#C084FC] bg-clip-text text-transparent">
                intelligent systems
              </span>{" "}
              that connect ideas to reality.
            </h1>

            {/* Subtitle */}
            <p className="mt-5 font-sans text-sm font-medium tracking-wide text-[#7DD3FC] sm:text-base">
              Software Developer · Backend Engineering · AI &amp; Systems
              Integration
            </p>

            {/* Concise Verified Summary */}
            <p className="mt-4 max-w-2xl font-sans text-[15px] leading-[1.6] text-[#CBD5E1] sm:text-base">
              {identity.summary}
            </p>

            {/* Core Stack Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {identity.coreStackBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.78)] px-3 py-1 font-mono text-[13px] text-[#F8FAFC] backdrop-blur-md transition-colors hover:border-[#C084FC]"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {/* Primary CTA */}
              <a
                href="#uplink"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00E5FF] via-[#38BDF8] to-[#3B82F6] px-6 py-3 font-sans text-sm font-semibold text-[#04060E] shadow-[0_0_28px_rgba(0,229,255,0.32)] transition-all hover:brightness-110 hover:shadow-[0_0_38px_rgba(0,229,255,0.45)]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact me</span>
              </a>

              {/* Secondary CTA */}
              <a
                href={`${BASE_PATH}${identity.cvUrl}`}
                download
                title="CV PDF placeholder — add public/cv/okullo-david-cv.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[rgba(56,189,248,0.42)] bg-[rgba(10,15,32,0.78)] px-5 py-3 font-sans text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all hover:border-[#C084FC] hover:bg-[rgba(168,85,247,0.16)] hover:text-[#00E5FF]"
              >
                <Download className="h-4 w-4 text-[#00E5FF]" />
                <span>Download CV</span>
              </a>

              {/* Live 3D Field Switcher */}
              <div className="flex items-center gap-1 rounded-lg border border-[rgba(56,189,248,0.26)] bg-[rgba(10,15,32,0.78)] p-1 font-mono text-xs backdrop-blur-md">
                <Cpu className="mx-1.5 h-3.5 w-3.5 text-[#A8B8CE]" />
                <button
                  type="button"
                  onClick={() => setSceneMode("matrix")}
                  className={`rounded px-2.5 py-1 transition-colors ${
                    sceneMode === "matrix"
                      ? "bg-[rgba(0,229,255,0.18)] text-[#00E5FF]"
                      : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                  }`}
                >
                  NEBULA
                </button>
                <button
                  type="button"
                  onClick={() => setSceneMode("neural")}
                  className={`rounded px-2.5 py-1 transition-colors ${
                    sceneMode === "neural"
                      ? "bg-[rgba(168,85,247,0.24)] text-[#E9D5FF]"
                      : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                  }`}
                >
                  NEURAL
                </button>
              </div>
            </div>

            {/* Tertiary Ghost / Text CTAs */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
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
            </div>
          </div>

          {/* Right Column: Animated Half-Human / Half-Robot Cybernetic Portrait */}
          <div className="lg:col-span-5">
            <CyborgPortrait />
          </div>
        </div>

        {/* Concrete Scannable Facts Strip + Circular Scroll-Down Button */}
        <div className="mt-14 flex flex-col gap-6 border-t border-[rgba(56,189,248,0.18)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            {HERO_FACTS.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.id}
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] px-3.5 py-1.5 font-sans text-[13px] font-medium text-[#F8FAFC] backdrop-blur-md"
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
                  <span>{fact.label}</span>
                </div>
              );
            })}
          </div>

          {/* Circular Scroll-Down Button */}
          <a
            href="#specs"
            aria-label="Scroll to skills and core stack"
            className="group inline-flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full border border-[rgba(56,189,248,0.32)] bg-[rgba(10,15,32,0.78)] text-[#00E5FF] backdrop-blur-md transition-all hover:border-[#C084FC] hover:bg-[rgba(168,85,247,0.2)] hover:text-[#F8FAFC] sm:self-auto"
          >
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
