"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useMatrixControl } from "../MatrixControlContext";

function StaticBackdropFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04060E]"
    >
      <div
        className="absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            "radial-gradient(circle at 26% 22%, rgba(59, 130, 246, 0.16), transparent 46%), radial-gradient(circle at 76% 68%, rgba(168, 85, 247, 0.16), transparent 48%), radial-gradient(circle at 52% 42%, rgba(0, 229, 255, 0.08), transparent 36%)",
        }}
      />
      <div className="space-grid-fallback absolute inset-0 opacity-30" />
    </div>
  );
}

const SentientMatrixScene = dynamic(() => import("./SentientMatrixScene"), {
  ssr: false,
  loading: () => <StaticBackdropFallback />,
});

function probeWebGLSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const loseExt = gl.getExtension("WEBGL_lose_context");
    loseExt?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function MatrixBackdrop() {
  const { fxLevel, reducedMotion } = useMatrixControl();
  const [shouldMount3D, setShouldMount3D] = useState(false);

  useEffect(() => {
    if (fxLevel !== "HIGH" || reducedMotion) {
      return;
    }

    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        globalThis.clearTimeout(timeoutId);
      }
      window.removeEventListener("pointermove", activate);
      window.removeEventListener("scroll", activate);
      window.removeEventListener("keydown", activate);
    };

    const activate = () => {
      if (cancelled) return;
      cancelled = true;
      cleanup();
      if (probeWebGLSupport()) {
        setShouldMount3D(true);
      }
    };

    window.addEventListener("pointermove", activate, {
      passive: true,
      once: true,
    });
    window.addEventListener("scroll", activate, { passive: true, once: true });
    window.addEventListener("keydown", activate, { passive: true, once: true });

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(activate, { timeout: 1500 });
    } else {
      timeoutId = globalThis.setTimeout(activate, 1200);
    }

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [fxLevel, reducedMotion]);

  if (!shouldMount3D || fxLevel !== "HIGH" || reducedMotion) {
    return <StaticBackdropFallback />;
  }

  return <SentientMatrixScene />;
}
