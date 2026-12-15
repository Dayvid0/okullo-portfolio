"use client";

import dynamic from "next/dynamic";

const SentientMatrixScene = dynamic(() => import("./SentientMatrixScene"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[#030507]"
    />
  ),
});

export function MatrixBackdrop() {
  return <SentientMatrixScene />;
}
