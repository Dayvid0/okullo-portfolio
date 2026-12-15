"use client";

import React, { useEffect, useState } from "react";
import { ScanEye, Cpu, ShieldCheck } from "lucide-react";
import { useMatrixControl } from "./MatrixControlContext";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function CyborgPortrait() {
  const { fxLevel, reducedMotion } = useMatrixControl();
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [scanBoost, setScanBoost] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");
    const sync = () => setIsCoarsePointer(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const fxEnabled = fxLevel === "HIGH" && !reducedMotion;
  const tiltEnabled = fxEnabled && !isCoarsePointer;
  const activeScan = scanBoost || hovered;
  const imageSrc = `${BASE_PATH}/images/david-cyborg.png`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled) return;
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
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[330px] xl:max-w-[375px]">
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
        onMouseMove={tiltEnabled ? handleMouseMove : undefined}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tiltEnabled
            ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : "none",
        }}
        className="relative overflow-hidden rounded-2xl border border-[rgba(56,189,248,0.28)] bg-[rgba(10,15,32,0.72)] p-3 shadow-[0_0_50px_rgba(59,130,246,0.16)] backdrop-blur-xl transition-transform duration-200"
      >
        {/* Futuristic Corner Brackets (positioned cleanly on outer frame perimeter) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1.5 top-1.5 z-30 h-4 w-4 border-l-2 border-t-2 border-[#00E5FF]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1.5 z-30 h-4 w-4 border-r-2 border-t-2 border-[#A855F7]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 z-30 h-4 w-4 border-b-2 border-l-2 border-[#3B82F6]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 right-1.5 z-30 h-4 w-4 border-b-2 border-r-2 border-[#D946EF]"
        />

        {/* Portrait Viewport */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#04060E]">
          {/* Base Image or Holographic Avatar Silhouette Fallback */}
          {!imgFailed ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={imageSrc}
              alt="Okullo David — Half-Human Half-Robot Cybernetic Portrait"
              width={1000}
              height={1250}
              loading="eager"
              decoding="async"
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
              <span className="mt-3 font-mono text-xs tracking-widest text-[#A8B8CE]">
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
                "linear-gradient(to top, rgba(4,6,14,0.84) 0%, rgba(4,6,14,0.10) 26%, transparent 58%), radial-gradient(ellipse at center, transparent 58%, rgba(4,6,14,0.62) 100%)",
            }}
          />

          {/* Interactive Cursor Hologram Glint (disabled when 3D is OFF / reduced motion / touch) */}
          {tiltEnabled && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: activeScan ? 0.8 : 0.2,
                background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 229, 255, 0.2), rgba(168, 85, 247, 0.1) 45%, transparent 72%)`,
              }}
            />
          )}

          {/* Animated Cybernetic Laser Scanline Sweep (disabled when 3D is OFF or reduced motion) */}
          {fxEnabled && (
            <div
              aria-hidden="true"
              className="animate-scanline pointer-events-none absolute inset-x-0 top-0 z-20 h-12"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, rgba(0, 229, 255, 0.20) 55%, rgba(168, 85, 247, 0.36) 92%, rgba(253, 230, 138, 0.85) 100%)",
                borderBottom: "1px solid rgba(0, 229, 255, 0.85)",
                boxShadow: "0 4px 18px rgba(0, 229, 255, 0.38)",
              }}
            />
          )}

          {/* Ultra-Clean Bionic Optic Reticle & On-Demand Holographic Telemetry Overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 400"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            fill="none"
          >
            {/* Always-on subtle spinning optic reticle aligned precisely to the cyan bionic iris (62.90%, 37.33%) */}
            <g
              transform="translate(201.3, 149.3)"
              className={`transition-opacity duration-500 ${
                activeScan ? "opacity-95" : "opacity-60"
              }`}
            >
              <circle
                r="22"
                stroke="rgba(0, 229, 255, 0.78)"
                strokeWidth={activeScan ? "1.25" : "0.95"}
                strokeDasharray="6 5"
                className={fxEnabled ? "animate-reticle-spin origin-center" : ""}
              />
              <circle
                r="15"
                stroke={
                  activeScan
                    ? "rgba(168, 85, 247, 0.85)"
                    : "rgba(0, 229, 255, 0.35)"
                }
                strokeWidth="0.9"
                strokeDasharray="2 4"
              />
              {/* Precision micro-crosshair ticks outside the iris so the glowing pupil stays 100% clear */}
              <line x1="-28" y1="0" x2="-24" y2="0" stroke="rgba(0, 229, 255, 0.75)" strokeWidth="1" />
              <line x1="24" y1="0" x2="28" y2="0" stroke="rgba(0, 229, 255, 0.75)" strokeWidth="1" />
              <line x1="0" y1="-28" x2="0" y2="-24" stroke="rgba(0, 229, 255, 0.75)" strokeWidth="1" />
              <line x1="0" y1="24" x2="0" y2="28" stroke="rgba(0, 229, 255, 0.75)" strokeWidth="1" />
            </g>

            {/* Extra holographic telemetry lines revealed only on hover or [ NEURAL SCAN ] */}
            <g
              className={`transition-opacity duration-500 ${
                activeScan ? "opacity-90" : "opacity-0"
              }`}
            >
              {/* Subtle midline reference */}
              <line
                x1="160"
                y1="26"
                x2="160"
                y2="338"
                stroke="rgba(0, 229, 255, 0.32)"
                strokeWidth="0.9"
                strokeDasharray="3 5"
              />

              {/* Clean perimeter telemetry leader lines (kept outside the face) */}
              <path
                d="M225 149 L258 124 L296 124"
                stroke="#00E5FF"
                strokeWidth="1.1"
                strokeDasharray="5 5"
                className={fxEnabled ? "animate-data-flow" : ""}
              />
              <path
                d="M242 224 L266 240 L296 240"
                stroke="#A855F7"
                strokeWidth="1.1"
                strokeDasharray="5 5"
                className={fxEnabled ? "animate-data-flow" : ""}
              />
              <circle cx="296" cy="124" r="2.5" fill="#00E5FF" />
              <circle cx="296" cy="240" r="2.5" fill="#A855F7" />

              {/* Compact edge telemetry readouts */}
              <text
                x="236"
                y="115"
                fill="rgba(0, 229, 255, 0.9)"
                fontSize="7.5"
                fontFamily="monospace"
              >
                OPTIC.LOCK
              </text>
              <text
                x="238"
                y="254"
                fill="rgba(168, 85, 247, 0.9)"
                fontSize="7.5"
                fontFamily="monospace"
              >
                SYN // 50.0%
              </text>
              <text
                x="24"
                y="254"
                fill="rgba(241, 245, 249, 0.78)"
                fontSize="7.5"
                fontFamily="monospace"
              >
                BIO // 50.0%
              </text>
            </g>
          </svg>

          {/* Bottom Overlaid Identity Telemetry Bar */}
          <div className="absolute inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-lg border border-[rgba(56,189,248,0.3)] bg-[rgba(4,6,14,0.88)] px-3 py-2 font-mono text-xs backdrop-blur-md">
            <div className="flex items-center gap-2 text-[#F8FAFC]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>HUMAN // AI_ENGINEER</span>
            </div>
            <span className="text-[#D8B4FE]">
              SYNC: {activeScan ? "99.9%" : "99.4%"}
            </span>
          </div>
        </div>

        {/* Interactive Footer Control Strip */}
        <div className="mt-1 flex items-center justify-between gap-2 px-4 py-3 font-mono text-xs text-[#CBD5E1]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Cpu className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
            <span>SENTIENT // v2.6</span>
          </span>
          <button
            type="button"
            onClick={() => setScanBoost((prev) => !prev)}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded border px-2.5 py-1 transition-all ${
              scanBoost
                ? "border-[#C084FC] bg-[rgba(168,85,247,0.24)] text-[#F8FAFC]"
                : "border-[rgba(56,189,248,0.3)] bg-[rgba(59,130,246,0.12)] text-[#00E5FF] hover:border-[#00E5FF]"
            }`}
          >
            <ScanEye className="h-3.5 w-3.5 shrink-0" />
            <span>{scanBoost ? "[ SCAN: ON ]" : "[ NEURAL SCAN ]"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
