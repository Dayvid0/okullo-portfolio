"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type SceneMode = "matrix" | "neural";
export type FxLevel = "HIGH" | "OFF";

interface MatrixControlContextValue {
  sceneMode: SceneMode;
  setSceneMode: (mode: SceneMode) => void;
  fxLevel: FxLevel;
  toggleFxLevel: () => void;
  reducedMotion: boolean;
  terminalOpen: boolean;
  openTerminal: () => void;
  closeTerminal: () => void;
  toggleTerminal: () => void;
}

const MatrixControlContext = createContext<MatrixControlContextValue | null>(
  null,
);

export function MatrixControlProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sceneMode, setSceneMode] = useState<SceneMode>("matrix");
  const [fxLevel, setFxLevel] = useState<FxLevel>("HIGH");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleFxLevel = useCallback(() => {
    setFxLevel((prev) => (prev === "HIGH" ? "OFF" : "HIGH"));
  }, []);

  const openTerminal = useCallback(() => setTerminalOpen(true), []);
  const closeTerminal = useCallback(() => setTerminalOpen(false), []);
  const toggleTerminal = useCallback(
    () => setTerminalOpen((prev) => !prev),
    [],
  );

  const value = useMemo(
    () => ({
      sceneMode,
      setSceneMode,
      fxLevel,
      toggleFxLevel,
      reducedMotion,
      terminalOpen,
      openTerminal,
      closeTerminal,
      toggleTerminal,
    }),
    [
      sceneMode,
      fxLevel,
      toggleFxLevel,
      reducedMotion,
      terminalOpen,
      openTerminal,
      closeTerminal,
      toggleTerminal,
    ],
  );

  return (
    <MatrixControlContext.Provider value={value}>
      {children}
    </MatrixControlContext.Provider>
  );
}

export function useMatrixControl(): MatrixControlContextValue {
  const ctx = useContext(MatrixControlContext);
  if (!ctx) {
    throw new Error(
      "useMatrixControl must be used within a MatrixControlProvider",
    );
  }
  return ctx;
}
