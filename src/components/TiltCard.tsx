"use client";

import React, { useEffect, useState } from "react";
import { useMatrixControl } from "./MatrixControlContext";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 6,
}: TiltCardProps) {
  const { fxLevel, reducedMotion } = useMatrixControl();
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");
    const sync = () => setIsCoarsePointer(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const enabled = fxLevel === "HIGH" && !reducedMotion && !isCoarsePointer;

  const handleMouseEnter = () => {
    if (!enabled) return;
    setHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      onMouseEnter={enabled ? handleMouseEnter : undefined}
      onMouseMove={enabled ? handleMouseMove : undefined}
      onMouseLeave={enabled ? handleMouseLeave : undefined}
      style={
        enabled
          ? {
              transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              willChange: hovered ? "transform" : "auto",
            }
          : { transform: "none" }
      }
      className={`relative transition-transform duration-200 ease-out ${className}`}
    >
      {children}

      {/* Moving radial cyan/violet pointer glare (disabled when 3D is OFF / reduced motion / touch) */}
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 229, 255, 0.14), rgba(168, 85, 247, 0.08) 45%, transparent 72%)`,
          }}
        />
      )}
    </div>
  );
}
