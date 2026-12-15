"use client";

import React, { useState } from "react";
import { Terminal, Sparkles, Menu, X } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useMatrixControl } from "./MatrixControlContext";

const NAV_ITEMS = [
  { href: "#specs", label: "Skills", code: "01", title: "01 // CORE.SPECS" },
  {
    href: "#modules",
    label: "Projects",
    code: "02",
    title: "02 // DEPLOYED.SYSTEMS",
  },
  {
    href: "#terminal",
    label: "Terminal",
    code: "03",
    title: "03 // NEURAL.TERMINAL",
  },
  {
    href: "#experience",
    label: "Experience",
    code: "04",
    title: "04 // EXEC.LOG",
  },
  {
    href: "#uplink",
    label: "Contact",
    code: "05",
    title: "05 // ESTABLISH.UPLINK",
  },
];

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function HudHeader() {
  const { fxLevel, toggleFxLevel, sceneMode, openTerminal } =
    useMatrixControl();
  const [mobileOpen, setMobileOpen] = useState(false);

  const github = PROFILE.socials.find((s) => s.id === "github");
  const linkedin = PROFILE.socials.find((s) => s.id === "linkedin");

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[rgba(56,189,248,0.18)] bg-[rgba(4,6,14,0.78)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-4 sm:px-6">
        {/* Left: Futuristic Corner-Bracket Brand Lockup */}
        <a
          href="#boot"
          className="group flex items-center gap-3 font-mono text-xs tracking-widest text-[#F8FAFC]"
        >
          <span className="relative inline-flex items-center px-2.5 py-1 font-display text-sm font-semibold tracking-wider text-[#F8FAFC] transition-colors group-hover:text-[#00E5FF]">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-2.5 w-1.5 border-l border-t border-[#00E5FF]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-2.5 w-1.5 border-b border-l border-[#3B82F6]"
            />
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 h-2.5 w-1.5 border-r border-t border-[#A855F7]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-2.5 w-1.5 border-b border-r border-[#D946EF]"
            />
            OKULLO DAVID
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.78)] px-2.5 py-0.5 text-xs text-[#00E5FF] xl:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00E5FF] motion-reduce:animate-none" />
            {sceneMode === "matrix" ? "NEBULA" : "NEURAL"}
          </span>
        </a>

        {/* Center: Section Jump Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              title={item.title}
              className="group inline-flex items-baseline gap-1.5 font-sans text-sm font-medium text-[#E2E8F0] transition-colors hover:text-[#00E5FF]"
            >
              <span className="font-mono text-xs text-[#A8B8CE] transition-colors group-hover:text-[#00E5FF]">
                {item.code}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right: Socials & Controls */}
        <div className="flex items-center gap-2">
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden items-center gap-1.5 rounded-lg border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] px-2.5 py-1.5 font-mono text-xs text-[#E2E8F0] transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF] md:inline-flex"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">GitHub</span>
            </a>
          )}

          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hidden items-center gap-1.5 rounded-lg border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] px-2.5 py-1.5 font-mono text-xs text-[#E2E8F0] transition-colors hover:border-[#D8B4FE] hover:text-[#D8B4FE] md:inline-flex"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">LinkedIn</span>
            </a>
          )}

          <button
            type="button"
            onClick={toggleFxLevel}
            aria-pressed={fxLevel === "HIGH"}
            aria-label={`Toggle 3D background effects, currently ${fxLevel === "HIGH" ? "ON" : "OFF"}`}
            className="flex items-center gap-1.5 rounded-lg border border-[rgba(56,189,248,0.26)] bg-[rgba(10,15,32,0.78)] px-2.5 py-1.5 font-mono text-xs tracking-wider text-[#F8FAFC] transition-all hover:border-[#00E5FF] hover:text-[#00E5FF]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D8B4FE]" />
            <span>3D: {fxLevel === "HIGH" ? "ON" : "OFF"}</span>
          </button>

          <button
            type="button"
            onClick={openTerminal}
            className="hidden items-center gap-1.5 rounded-lg border border-[rgba(59,130,246,0.45)] bg-[rgba(59,130,246,0.16)] px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-[#00E5FF] transition-all hover:border-[#A855F7] hover:bg-[rgba(168,85,247,0.2)] hover:text-[#F8FAFC] sm:flex"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>&gt;_ CLI</span>
            <kbd className="ml-0.5 rounded bg-[rgba(4,6,14,0.85)] px-1.5 py-0.5 text-xs text-[#CBD5E1]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(56,189,248,0.24)] bg-[rgba(10,15,32,0.78)] text-[#F8FAFC] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[rgba(56,189,248,0.18)] bg-[rgba(4,6,14,0.95)] px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                title={item.title}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-2 font-sans text-sm font-medium text-[#E2E8F0] transition-colors hover:text-[#00E5FF]"
              >
                <span className="font-mono text-xs text-[#A8B8CE]">
                  {item.code}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
            <div className="mt-1 flex items-center gap-2 pt-2">
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[rgba(56,189,248,0.22)] bg-[rgba(10,15,32,0.85)] px-3 py-2 font-mono text-xs text-[#F1F5F9]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[rgba(168,85,247,0.3)] bg-[rgba(10,15,32,0.85)] px-3 py-2 font-mono text-xs text-[#F1F5F9]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openTerminal();
              }}
              className="flex items-center justify-center gap-2 rounded-lg border border-[rgba(59,130,246,0.4)] bg-[rgba(59,130,246,0.14)] px-3 py-2 font-mono text-xs text-[#00E5FF]"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>OPEN SENTIENT TERMINAL</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
