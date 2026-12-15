"use client";

import React, { useState } from "react";
import { ScanEye, Cpu, ShieldCheck } from "lucide-react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function CyborgPortrait() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [scanBoost, setScanBoost] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activeScan = scanBoost || hovered;
  const imageSrc = `${BASE_PATH}/images/david-cyborg.png`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px]">
      {/* Outer Ambient Nebula Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-6 rounded-[2rem] blur-3xl transition-opacity duration-500 ${
          activeScan ? "opacity-90" : "opacity-55"
        }`}
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(0, 229, 255, 0.25), transparent 55%), radial-gradient(circle at 75% 70%, rgba(168, 85, 247, 0.3), transparent 58%)",
        }}
      />

      {/* Interactive 3D-Tilt Holographic Frame */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="relative overflow-hidden rounded-2xl border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.72)] p-2.5 shadow-[0_0_50px_rgba(59,130,246,0.16)] backdrop-blur-xl transition-transform duration-200"
      >
        {/* Futuristic Corner Brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 z-30 h-5 w-5 border-l-2 border-t-2 border-[#00E5FF]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-2 z-30 h-5 w-5 border-r-2 border-t-2 border-[#A855F7]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 z-30 h-5 w-5 border-b-2 border-l-2 border-[#3B82F6]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 z-30 h-5 w-5 border-b-2 border-r-2 border-[#D946EF]"
        />

        {/* Portrait Viewport */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#04060E]">
          {/* Base Image or Holographic Avatar Silhouette Fallback */}
          {!imgFailed ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={imageSrc}
              alt="Okullo David — Half-Human Half-Robot Cybernetic Portrait"
              onError={() => setImgFailed(true)}
              className={`h-full w-full object-cover object-center transition-all duration-500 ${
                activeScan
                  ? "scale-[1.03] contrast-110 saturate-115"
                  : "scale-100"
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#0A1024] via-[#060916] to-[#04060E] p-6 text-center">
              <svg
                viewBox="0 0 180 220"
                className="h-52 w-44 text-[#00E5FF]"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="holoGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="55%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="90"
                  cy="76"
                  rx="38"
                  ry="46"
                  stroke="url(#holoGrad)"
                  strokeWidth="1.5"
                />
                <path
                  d="M90 30 L90 122"
                  stroke="#00E5FF"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <path
                  d="M90 54 L118 62 L126 84 L114 106 L90 112"
                  stroke="#A855F7"
                  strokeWidth="1.2"
                />
                <circle cx="106" cy="74" r="6" stroke="#00E5FF" strokeWidth="1.5" />
                <circle cx="106" cy="74" r="2" fill="#FDE68A" />
                <path
                  d="M34 198 C40 156, 62 138, 90 138 C118 138, 140 156, 146 198"
                  stroke="url(#holoGrad)"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="mt-3 font-mono text-[11px] tracking-widest text-[#94A3B8]">
                HOLOGRAPHIC_AVATAR // STANDBY
              </span>
            </div>
          )}

          {/* Soft Space Edge Blending Mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(4,6,14,0.88) 0%, rgba(4,6,14,0.12) 32%, transparent 65%), radial-gradient(ellipse at center, transparent 52%, rgba(4,6,14,0.68) 100%)",
            }}
          />

          {/* Interactive Cursor Hologram Glint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: activeScan ? 0.9 : 0.25,
              background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 229, 255, 0.2), rgba(168, 85, 247, 0.08) 45%, transparent 70%)`,
            }}
          />

          {/* Animated Cybernetic Laser Scanline Sweep */}
          <div
            aria-hidden="true"
            className="animate-scanline pointer-events-none absolute inset-x-0 top-0 z-20 h-14"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(0, 229, 255, 0.26) 55%, rgba(168, 85, 247, 0.45) 92%, rgba(253, 230, 138, 0.95) 100%)",
              borderBottom: "1.5px solid rgba(0, 229, 255, 0.9)",
              boxShadow: "0 4px 20px rgba(0, 229, 255, 0.45)",
            }}
          />

          {/* Overlaid SVG Cybernetic Wireframe & Optic Reticle (Right / Robotic Hemisphere) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 400"
            className={`pointer-events-none absolute inset-0 z-20 h-full w-full transition-opacity duration-500 ${
              activeScan ? "opacity-95" : "opacity-55"
            }`}
            fill="none"
          >
            {/* Central neural split meridian */}
            <line
              x1="162"
              y1="28"
              x2="162"
              y2="340"
              stroke="rgba(0, 229, 255, 0.35)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Wireframe circuit traces on the robotic side */}
            <path
              d="M162 118 L206 118 L224 136 L268 136"
              stroke="#00E5FF"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              className="animate-data-flow"
            />
            <path
              d="M162 178 L216 178 L234 196 L282 196"
              stroke="#A855F7"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              className="animate-data-flow"
            />
            <path
              d="M162 238 L200 238 L218 256 L262 256"
              stroke="#3B82F6"
              strokeWidth="1.1"
              strokeDasharray="5 5"
              className="animate-data-flow"
            />

            {/* Pulsing optic sensor reticle over right eye region */}
            <g transform="translate(205, 148)">
              <circle
                r="22"
                stroke="rgba(0, 229, 255, 0.65)"
                strokeWidth="1"
                strokeDasharray="5 4"
                className="animate-reticle-spin origin-center"
              />
              <circle r="11" stroke="rgba(168, 85, 247, 0.8)" strokeWidth="1" />
              <circle r="2.5" fill="#FDE68A" />
            </g>

            {/* Synaptic perimeter nodes */}
            <circle cx="268" cy="136" r="3" fill="#00E5FF" />
            <circle cx="282" cy="196" r="3" fill="#A855F7" />
            <circle cx="262" cy="256" r="3" fill="#3B82F6" />

            {/* Live data-stream telemetry ticks along right edge */}
            <text
              x="232"
              y="92"
              fill="rgba(0, 229, 255, 0.85)"
              fontSize="8"
              fontFamily="monospace"
            >
              BIO // 50.0%
            </text>
            <text
              x="232"
              y="105"
              fill="rgba(168, 85, 247, 0.9)"
              fontSize="8"
              fontFamily="monospace"
            >
              SYN // 50.0%
            </text>
            <text
              x="236"
              y="282"
              fill="rgba(241, 245, 249, 0.72)"
              fontSize="7.5"
              fontFamily="monospace"
            >
              {activeScan ? "NEURAL.LOCK: ON" : "SCAN.IDLE"}
            </text>
          </svg>

          {/* Bottom Overlaid Identity Telemetry Bar */}
          <div className="absolute inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-lg border border-[rgba(56,189,248,0.28)] bg-[rgba(4,6,14,0.82)] px-3 py-2 font-mono text-[10px] backdrop-blur-md">
            <div className="flex items-center gap-2 text-[#F1F5F9]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>IDENTITY: HUMAN // AI_ENGINEER</span>
            </div>
            <span className="text-[#A855F7]">
              SYNC: {activeScan ? "99.9%" : "99.4%"}
            </span>
          </div>
        </div>

        {/* Interactive Footer Control Strip */}
        <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="h-3 w-3 text-[#3B82F6]" />
            <span>SENTIENT_PORTRAIT // v2.6</span>
          </span>
          <button
            type="button"
            onClick={() => setScanBoost((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 transition-all ${
              scanBoost
                ? "border-[#A855F7] bg-[rgba(168,85,247,0.22)] text-[#F1F5F9]"
                : "border-[rgba(56,189,248,0.28)] bg-[rgba(59,130,246,0.1)] text-[#00E5FF] hover:border-[#00E5FF]"
            }`}
          >
            <ScanEye className="h-3 w-3" />
            <span>{scanBoost ? "[ SCAN: ACTIVE ]" : "[ NEURAL SCAN ]"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
