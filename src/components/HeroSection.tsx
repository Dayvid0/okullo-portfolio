"use client";

import React from "react";
import {
  ArrowDown,
  ArrowDownRight,
  Terminal,
  Cpu,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useMatrixControl } from "./MatrixControlContext";
import { CyborgPortrait } from "./CyborgPortrait";

export function HeroSection() {
  const { openTerminal, sceneMode, setSceneMode } = useMatrixControl();
  const { identity } = PROFILE;

  return (
    <section
      id="boot"
      className="relative flex min-h-screen flex-col justify-center px-4 pb-20 pt-28 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Main Two-Column Composition: Headline + Animated Cyborg Portrait */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identrics-inspired Framing & Headline */}
          <div className="lg:col-span-7">
            {/* Corner-Bracket Brand & Boot Status */}
            <div className="mb-7 inline-flex flex-wrap items-center gap-3 rounded-full border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.68)] px-4 py-1.5 font-mono text-xs tracking-widest text-[#00E5FF] backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]" />
              <span>00 // SYS.BOOT</span>
              <span className="text-[rgba(241,245,249,0.28)]">|</span>
              <span className="text-[#F1F5F9]">[ {identity.name.toUpperCase()} ]</span>
            </div>

            {/* Primary Statement Headline */}
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F1F5F9] sm:text-5xl lg:text-[3.5rem]">
              Building{" "}
              <span className="bg-gradient-to-r from-[#00E5FF] via-[#3B82F6] to-[#A855F7] bg-clip-text text-transparent">
                intelligent systems
              </span>{" "}
              that connect ideas to reality.
            </h1>

            {/* Subtitle */}
            <p className="mt-5 font-mono text-xs tracking-wider text-[#00E5FF] sm:text-sm">
              Software Developer · Backend Engineering · AI &amp; Systems
              Integration
            </p>

            {/* Concise Verified Summary */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {identity.summary}
            </p>

            {/* Core Stack Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {identity.coreStackBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.7)] px-3 py-1 font-mono text-xs text-[#F1F5F9] backdrop-blur-md transition-colors hover:border-[#A855F7]"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* CTAs + Live 3D Field Switcher */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#modules"
                className="group inline-flex items-center gap-2 rounded-lg border border-[#3B82F6] bg-gradient-to-r from-[rgba(37,99,235,0.32)] to-[rgba(168,85,247,0.28)] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#F1F5F9] shadow-[0_0_28px_rgba(59,130,246,0.28)] backdrop-blur-md transition-all hover:border-[#00E5FF] hover:shadow-[0_0_36px_rgba(0,229,255,0.35)]"
              >
                <span>[ EXPLORE SYSTEMS ]</span>
                <ArrowDownRight className="h-4 w-4 text-[#00E5FF] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={openTerminal}
                className="inline-flex items-center gap-2 rounded-lg border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.72)] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#F1F5F9] backdrop-blur-md transition-all hover:border-[#A855F7] hover:text-[#00E5FF]"
              >
                <Terminal className="h-4 w-4 text-[#A855F7]" />
                <span>[ OPEN TERMINAL ]</span>
              </button>

              <div className="flex items-center gap-1 rounded-lg border border-[rgba(56,189,248,0.22)] bg-[rgba(10,15,32,0.72)] p-1 font-mono text-[11px] backdrop-blur-md">
                <Cpu className="mx-1.5 h-3.5 w-3.5 text-[#94A3B8]" />
                <button
                  type="button"
                  onClick={() => setSceneMode("matrix")}
                  className={`rounded px-2.5 py-1 transition-colors ${
                    sceneMode === "matrix"
                      ? "bg-[rgba(0,229,255,0.18)] text-[#00E5FF]"
                      : "text-[#94A3B8] hover:text-[#F1F5F9]"
                  }`}
                >
                  NEBULA
                </button>
                <button
                  type="button"
                  onClick={() => setSceneMode("neural")}
                  className={`rounded px-2.5 py-1 transition-colors ${
                    sceneMode === "neural"
                      ? "bg-[rgba(168,85,247,0.22)] text-[#D946EF]"
                      : "text-[#94A3B8] hover:text-[#F1F5F9]"
                  }`}
                >
                  NEURAL
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Animated Half-Human / Half-Robot Cybernetic Portrait */}
          <div className="lg:col-span-5">
            <CyborgPortrait />
          </div>
        </div>

        {/* Floating HUD Telemetry Callouts + Circular Scroll-Down Button (Identrics Motif) */}
        <div className="mt-14 flex flex-col gap-6 border-t border-[rgba(56,189,248,0.16)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-xs">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
              <span className="text-[#94A3B8]">SYSTEMS</span>
              <span className="font-semibold text-[#F1F5F9]">
                0{PROFILE.projects.length} Deployed
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
              <span className="text-[#94A3B8]">DOMAINS</span>
              <span className="font-semibold text-[#F1F5F9]">
                0{PROFILE.skillCategories.length} Core
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
              <MapPin className="h-3.5 w-3.5 text-[#A855F7]" />
              <span className="font-semibold text-[#F1F5F9]">Kampala, UG</span>
            </div>
          </div>

          {/* Circular Scroll-Down Button */}
          <a
            href="#specs"
            aria-label="Scroll to technical capabilities"
            className="group inline-flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full border border-[rgba(56,189,248,0.3)] bg-[rgba(10,15,32,0.72)] text-[#00E5FF] backdrop-blur-md transition-all hover:border-[#A855F7] hover:bg-[rgba(168,85,247,0.18)] hover:text-[#F1F5F9] sm:self-auto"
          >
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
