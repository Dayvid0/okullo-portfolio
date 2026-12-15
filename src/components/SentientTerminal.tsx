"use client";

import React, { useEffect, useRef, useState } from "react";
import { Terminal as TerminalIcon, X, CornerDownLeft } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useMatrixControl, type SceneMode } from "./MatrixControlContext";

interface TerminalEntry {
  id: number;
  kind: "input" | "output" | "system" | "warn";
  lines: string[];
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "skills",
  "projects",
  "experience",
  "education",
  "socials",
  "contact",
  "mode neural",
  "mode nebula",
];

function evaluateCommand(
  rawInput: string,
  setSceneMode: (mode: SceneMode) => void,
): { clear?: boolean; kind: TerminalEntry["kind"]; lines: string[] } {
  const cmd = rawInput.trim().toLowerCase();

  if (!cmd) {
    return { kind: "output", lines: [] };
  }

  if (cmd === "clear") {
    return { clear: true, kind: "system", lines: [] };
  }

  if (cmd === "help") {
    return {
      kind: "output",
      lines: [
        "AVAILABLE SENTIENT_MATRIX COMMANDS:",
        "  whoami        — Engineer profile, headline & location",
        "  skills        — 7 technical capability categories",
        "  projects      — 4 interconnected engineering case studies & links",
        "  experience    — Work history & progression at Tech Things Ltd",
        "  education     — Academic credentials",
        "  socials       — Verified GitHub, LinkedIn & X profiles",
        "  contact       — Direct email, availability & social links",
        "  mode nebula   — Shift 3D WebGL field to Iridescent Wireframe Nebula",
        "  mode neural   — Shift 3D WebGL field to Interconnected Neural Graph",
        "  clear         — Clear terminal buffer",
      ],
    };
  }

  if (cmd === "whoami") {
    const { identity } = PROFILE;
    return {
      kind: "output",
      lines: [
        `NAME     : ${identity.name} (${identity.fullName})`,
        `TITLE    : ${identity.headline}`,
        `LOCATION : ${identity.location}`,
        `CORE     : ${identity.coreStackBadges.join(" · ")}`,
        `SUMMARY  : ${identity.summary}`,
      ],
    };
  }

  if (cmd === "education") {
    return {
      kind: "output",
      lines: PROFILE.education.flatMap((edu) => [
        `${edu.degree} (${edu.graduationYear})`,
        `  ${edu.institution}, ${edu.location}`,
      ]),
    };
  }

  if (cmd === "skills") {
    return {
      kind: "output",
      lines: [
        `CORE STRENGTHS: ${PROFILE.coreStrengths.join(", ")}`,
        "",
        ...PROFILE.skillCategories.map(
          (cat) => `${cat.code} ${cat.label}: ${cat.items.join(", ")}`,
        ),
      ],
    };
  }

  if (cmd === "projects") {
    return {
      kind: "output",
      lines: PROFILE.projects.flatMap((p) => [
        `${p.code} [${p.domain}] ${p.title} — ${p.tagline}`,
        `  ${p.visibility === "PRIVATE" ? "Private Enterprise System" : [p.liveUrl ? `Live: ${p.liveUrl}` : null, p.repoUrl ? `Repo: ${p.repoUrl}` : null].filter(Boolean).join(" | ")}`,
      ]),
    };
  }

  if (cmd === "experience") {
    return {
      kind: "output",
      lines: PROFILE.experience.flatMap((e) => [
        `${e.code} [${e.period}] ${e.role}`,
        `  ${e.organization} · ${e.location}`,
        `  ${e.summary}`,
      ]),
    };
  }

  if (cmd === "socials") {
    return {
      kind: "output",
      lines: PROFILE.socials.map(
        (s) => `${s.label.padEnd(11, " ")}: ${s.href}`,
      ),
    };
  }

  if (cmd === "contact") {
    const { identity } = PROFILE;
    return {
      kind: "output",
      lines: [
        `EMAIL    : ${identity.email}`,
        `VOICE    : ${identity.phoneNote}`,
        `LOCATION : ${identity.location}`,
        ...PROFILE.socials.map(
          (s) => `${s.label.toUpperCase().padEnd(9, " ")}: ${s.href}`,
        ),
      ],
    };
  }

  if (cmd === "mode matrix" || cmd === "mode nebula") {
    setSceneMode("matrix");
    return {
      kind: "system",
      lines: [
        "3D_ENGINE >> Re-calibrating viewport...",
        "ACTIVE_MODE: NEBULA (Iridescent wireframe wave & luminous core orb emphasized).",
      ],
    };
  }

  if (cmd === "mode neural") {
    setSceneMode("neural");
    return {
      kind: "system",
      lines: [
        "3D_ENGINE >> Illuminating synaptic graph...",
        "ACTIVE_MODE: NEURAL (56-node 3D neural topology & data pulses emphasized).",
      ],
    };
  }

  return {
    kind: "warn",
    lines: [
      `Unknown command: "${rawInput.trim()}"`,
      `Type "help" to list supported client-side commands.`,
    ],
  };
}

function TerminalConsole({ compact = false }: { compact?: boolean }) {
  const { sceneMode, setSceneMode } = useMatrixControl();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      kind: "system",
      lines: [
        "ODO.SYS SENTIENT TERMINAL v2.6 — 100% CLIENT-SIDE DETERMINISTIC SHELL",
        `CONNECTED NODE: ${PROFILE.identity.name.toUpperCase()} (${PROFILE.identity.headline})`,
        'Type "help" for commands, or try "projects", "skills", "mode neural", or "mode nebula".',
      ],
    },
  ]);

  const scrollBoxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [entries]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = evaluateCommand(trimmed, setSceneMode);
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    if (result.clear) {
      setEntries([
        {
          id: nextId.current++,
          kind: "system",
          lines: ["Buffer cleared. Type 'help' for available commands."],
        },
      ]);
      setInput("");
      return;
    }

    setEntries((prev) => [
      ...prev,
      { id: nextId.current++, kind: "input", lines: [trimmed] },
      { id: nextId.current++, kind: result.kind, lines: result.lines },
    ]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[rgba(56,189,248,0.28)] bg-[rgba(8,12,26,0.88)] shadow-[0_0_50px_rgba(59,130,246,0.12)] backdrop-blur-xl">
      {/* Terminal Chrome */}
      <div className="flex items-center justify-between border-b border-[rgba(56,189,248,0.18)] bg-[rgba(10,15,32,0.92)] px-5 py-3.5 font-mono text-xs">
        <div className="flex items-center gap-2 text-[#00E5FF]">
          <TerminalIcon className="h-4 w-4" />
          <span>okullo@sentient-matrix:~</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#CBD5E1]">
          <span>MODE: {sceneMode === "matrix" ? "NEBULA" : "NEURAL"}</span>
          <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
        </div>
      </div>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap gap-2 border-b border-[rgba(56,189,248,0.12)] bg-[rgba(4,6,14,0.72)] px-5 py-3">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              runCommand(cmd);
              inputRef.current?.focus();
            }}
            className="rounded border border-[rgba(56,189,248,0.26)] bg-[rgba(10,15,32,0.85)] px-2.5 py-1 font-mono text-xs text-[#E0F2FE] transition-colors hover:border-[#C084FC] hover:text-[#F8FAFC]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Output Scroll Area */}
      <div
        ref={scrollBoxRef}
        onClick={() => inputRef.current?.focus()}
        className={`overflow-y-auto px-5 py-5 font-mono text-[13px] leading-[1.6] sm:text-sm ${
          compact ? "h-72 sm:h-80" : "h-80 sm:h-96"
        }`}
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-3">
            {entry.kind === "input" ? (
              <div className="flex items-center gap-2 text-[#F8FAFC]">
                <span className="text-[#D8B4FE]">$</span>
                <span>{entry.lines[0]}</span>
              </div>
            ) : (
              <div
                className={
                  entry.kind === "system"
                    ? "text-[#00E5FF]"
                    : entry.kind === "warn"
                      ? "text-[#FDE68A]"
                      : "text-[#CBD5E1]"
                }
              >
                {entry.lines.map((line, idx) => (
                  <div key={idx} className="whitespace-pre-wrap break-words">
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Command Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[rgba(56,189,248,0.18)] bg-[rgba(4,6,14,0.9)] px-5 py-3.5 font-mono text-sm"
      >
        <span className="text-[#00E5FF]">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (help, whoami, projects, mode neural)..."
          aria-label="Sentient terminal command input"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-[#F8FAFC] placeholder-[#A8B8CE] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Run command"
          className="inline-flex items-center gap-1 rounded border border-[rgba(59,130,246,0.45)] bg-[rgba(59,130,246,0.18)] px-3 py-1 text-xs text-[#00E5FF] transition-colors hover:border-[#C084FC] hover:bg-[rgba(168,85,247,0.22)] hover:text-[#F8FAFC]"
        >
          <span>RUN</span>
          <CornerDownLeft className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}

export function TerminalSection() {
  return (
    <section
      id="terminal"
      aria-labelledby="heading-terminal"
      className="relative px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#00E5FF]">
              03 // NEURAL.TERMINAL
            </p>
            <h2
              id="heading-terminal"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Interactive Terminal
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A8B8CE]">
            SHORTCUT: CTRL+K / ⌘K · CLIENT-SIDE RUNTIME
          </p>
        </div>

        <TerminalConsole />
      </div>
    </section>
  );
}

export function TerminalModal() {
  const { terminalOpen, closeTerminal } = useMatrixControl();

  if (!terminalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sentient Matrix interactive terminal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,6,14,0.82)] p-4 backdrop-blur-sm"
      onClick={closeTerminal}
    >
      <div
        className="relative w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 flex items-center justify-between font-mono text-xs text-[#CBD5E1]">
          <span>SENTIENT_TERMINAL // QUICK OVERLAY</span>
          <button
            type="button"
            onClick={closeTerminal}
            aria-label="ESC — Close terminal modal"
            className="inline-flex items-center gap-1 rounded border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.85)] px-2.5 py-1 text-[#F1F5F9] hover:border-[#00E5FF] hover:text-[#00E5FF]"
          >
            <X className="h-3.5 w-3.5" />
            <span>ESC</span>
          </button>
        </div>
        <TerminalConsole compact />
      </div>
    </div>
  );
}
