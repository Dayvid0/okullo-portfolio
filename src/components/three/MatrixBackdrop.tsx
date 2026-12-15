"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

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
  const [webglReady, setWebglReady] = useState<boolean | null>(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setWebglReady(probeWebGLSupport());
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  if (!webglReady) {
    return <StaticBackdropFallback />;
  }

  return <SentientMatrixScene />;
}
