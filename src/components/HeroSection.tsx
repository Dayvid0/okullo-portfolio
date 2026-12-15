"use client";

import React from "react";
import { ArrowDownRight, Terminal, Cpu, MapPin, Radio } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useMatrixControl } from "./MatrixControlContext";

export function HeroSection() {
  const { openTerminal, sceneMode, setSceneMode } = useMatrixControl();
  const { identity } = PROFILE;

  return (
    <section
      id="boot"
      className="relative flex min-h-screen flex-col justify-center px-4 pb-20 pt-28 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Boot Status Line */}
        <div className="mb-8 inline-flex flex-wrap items-center gap-3 rounded-full border border-[rgba(0,255,163,0.25)] bg-[rgba(7,13,18,0.78)] px-4 py-1.5 font-mono text-xs tracking-widest text-[#00FFA3] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#00FFA3] shadow-[0_0_10px_#00FFA3]" />
          <span>00 // SYS.BOOT</span>
          <span className="text-[rgba(226,248,255,0.3)]">|</span>
          <span className="inline-flex items-center gap-1.5 text-[#E2F8FF]">
            <MapPin className="h-3 w-3 text-[#00F0FF]" />
            {identity.location.toUpperCase()}
          </span>
        </div>

        {/* Main Display Headline */}
        <div className="max-w-4xl">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#E2F8FF] sm:text-6xl lg:text-7xl">
            <span className="block bg-gradient-to-r from-[#E2F8FF] via-[#E2F8FF] to-[#00FFA3] bg-clip-text text-transparent">
              {identity.name.toUpperCase()}
            </span>
          </h1>

          <p className="mt-4 font-display text-lg font-medium tracking-wide text-[#00F0FF] sm:text-2xl">
            {identity.headline}
          </p>

          {/* Core Stack Badges */}
          <div className="mt-5 flex flex-wrap gap-2">
            {identity.coreStackBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-md border border-[rgba(0,255,163,0.26)] bg-[rgba(0,255,163,0.08)] px-3 py-1 font-mono text-xs text-[#E2F8FF] backdrop-blur-md"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Engineering Summary Card */}
          <div className="mt-8 max-w-2xl rounded-xl border border-[rgba(0,255,163,0.2)] bg-[rgba(7,13,18,0.74)] p-5 backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-widest">
              <span className="flex items-center gap-2 text-[#00F0FF]">
                <Radio className="h-3.5 w-3.5" />
                ENGINEERING_PROFILE
              </span>
              <span className="rounded border border-[rgba(0,255,163,0.35)] bg-[rgba(0,255,163,0.1)] px-2 py-0.5 text-[10px] text-[#00FFA3]">
                {identity.title.toUpperCase()}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#C7DFE8] sm:text-base">
              {identity.summary}
            </p>
          </div>

          {/* Dual CTAs + Live 3D Mode Quick Switch */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#modules"
              className="group inline-flex items-center gap-2 rounded-lg border border-[#00FFA3] bg-[rgba(0,255,163,0.14)] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#00FFA3] shadow-[0_0_24px_rgba(0,255,163,0.18)] transition-all hover:bg-[#00FFA3] hover:text-[#030507]"
            >
              <span>[ EXPLORE PROJECTS ]</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={openTerminal}
              className="inline-flex items-center gap-2 rounded-lg border border-[rgba(0,240,255,0.35)] bg-[rgba(7,13,18,0.8)] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#E2F8FF] backdrop-blur-md transition-all hover:border-[#00F0FF] hover:text-[#00F0FF]"
            >
              <Terminal className="h-4 w-4 text-[#00F0FF]" />
              <span>[ OPEN TERMINAL ]</span>
            </button>

            <div className="ml-0 flex items-center gap-1 rounded-lg border border-[rgba(0,255,163,0.18)] bg-[rgba(7,13,18,0.72)] p-1 font-mono text-[11px] backdrop-blur-md sm:ml-2">
              <Cpu className="mx-1.5 h-3.5 w-3.5 text-[#8FB4C2]" />
              <button
                type="button"
                onClick={() => setSceneMode("matrix")}
                className={`rounded px-2.5 py-1 transition-colors ${
                  sceneMode === "matrix"
                    ? "bg-[rgba(0,255,163,0.18)] text-[#00FFA3]"
                    : "text-[#8FB4C2] hover:text-[#E2F8FF]"
                }`}
              >
                MATRIX
              </button>
              <button
                type="button"
                onClick={() => setSceneMode("neural")}
                className={`rounded px-2.5 py-1 transition-colors ${
                  sceneMode === "neural"
                    ? "bg-[rgba(0,240,255,0.18)] text-[#00F0FF]"
                    : "text-[#8FB4C2] hover:text-[#E2F8FF]"
                }`}
              >
                NEURAL
              </button>
            </div>
          </div>
        </div>

        {/* Bottom HUD Telemetry Strip */}
        <div className="mt-16 grid grid-cols-1 gap-3 border-t border-[rgba(0,255,163,0.14)] pt-6 font-mono text-xs text-[#8FB4C2] sm:grid-cols-3">
          <div className="flex items-center justify-between sm:justify-start sm:gap-3">
            <span className="text-[rgba(0,255,163,0.75)]">FIELD.RENDER</span>
            <span className="text-[#E2F8FF]">WEBGL // 1,920 GLYPHS</span>
          </div>
          <div className="flex items-center justify-between sm:justify-center sm:gap-3">
            <span className="text-[rgba(0,240,255,0.8)]">TOPOLOGY</span>
            <span className="text-[#E2F8FF]">54 NODES · SCROLL-LINKED</span>
          </div>
          <div className="flex items-center justify-between sm:justify-end sm:gap-3">
            <span className="text-[rgba(255,176,32,0.85)]">INTERACTION</span>
            <span className="text-[#E2F8FF]">MOVE CURSOR TO PART MATRIX</span>
          </div>
        </div>
      </div>
    </section>
  );
}
