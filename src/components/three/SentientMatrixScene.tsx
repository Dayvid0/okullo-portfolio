"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMatrixControl, type SceneMode } from "../MatrixControlContext";

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

interface SceneSharedRefs {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<THREE.Vector2>;
  sceneModeRef: React.MutableRefObject<SceneMode>;
  reducedMotionRef: React.MutableRefObject<boolean>;
  isHiddenRef: React.MutableRefObject<boolean>;
}

const STAR_COUNT = 1480;

/**
 * 3D Deep Space Starfield & Floating Data Dust
 */
function DeepStarfield({
  pointerRef,
  reducedMotionRef,
  isHiddenRef,
}: SceneSharedRefs) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const rand = createSeededRandom(20261215);
    const positions = new Float32Array(STAR_COUNT * 3);
    const colors = new Float32Array(STAR_COUNT * 3);
    const sizes = new Float32Array(STAR_COUNT);

    const cWhite = new THREE.Color("#F1F5F9");
    const cCyan = new THREE.Color("#00E5FF");
    const cBlue = new THREE.Color("#3B82F6");
    const cViolet = new THREE.Color("#A855F7");
    const temp = new THREE.Color();

    for (let i = 0; i < STAR_COUNT; i++) {
      const radius = 10 + rand() * 34;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.75;
      positions[i * 3 + 2] = -4 - rand() * 28;

      const pick = rand();
      if (pick > 0.86) temp.copy(cCyan);
      else if (pick > 0.7) temp.copy(cViolet);
      else if (pick > 0.5) temp.copy(cBlue);
      else temp.copy(cWhite);

      colors[i * 3] = temp.r;
      colors[i * 3 + 1] = temp.g;
      colors[i * 3 + 2] = temp.b;
      sizes[i] = 0.6 + rand() * 1.9;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    return geom;
  }, []);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        varying vec3 vColor;
        varying float vTwinkle;
        uniform float uTime;

        void main() {
          vColor = color;
          vTwinkle = 0.65 + 0.35 * sin(uTime * 1.4 + position.x * 1.7 + position.y * 2.1);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (28.0 / max(1.0, -mvPosition.z));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vTwinkle;

        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.05, d) * vTwinkle * 0.62;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  const materialRef = useRef<THREE.ShaderMaterial>(material);

  useEffect(() => {
    materialRef.current = material;
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, rawDelta) => {
    if (isHiddenRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const reduced = reducedMotionRef.current;
    if (!reduced) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (pointsRef.current && !reduced) {
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(
        pointsRef.current.rotation.y,
        state.clock.elapsedTime * 0.015 + pointerRef.current.x * 0.08,
        delta * 2.0,
      );
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        pointerRef.current.y * 0.05,
        delta * 2.0,
      );
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

/**
 * Identrics-Inspired Organic 3D Glowing Wireframe Neural Nebula + Luminous Core Orb
 */
function SentientNebulaWave({
  scrollRef,
  pointerRef,
  sceneModeRef,
  reducedMotionRef,
  isHiddenRef,
}: SceneSharedRefs) {
  const groupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);

  const nebulaGeometry = useMemo(() => {
    // High-resolution icosahedron sculpted into an organic flowing wireframe cloud
    return new THREE.IcosahedronGeometry(3.25, 22);
  }, []);

  const wireframeMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uOpacity: { value: 0.72 },
        uSpread: { value: 0.0 },
        uColorCyan: { value: new THREE.Color("#00E5FF") },
        uColorBlue: { value: new THREE.Color("#3B82F6") },
        uColorViolet: { value: new THREE.Color("#A855F7") },
        uColorMagenta: { value: new THREE.Color("#D946EF") },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uSpread;
        varying float vWave;
        varying float vRadial;
        varying vec3 vNormalDir;

        void main() {
          vec3 p = position;
          float t = uTime * 0.42;

          // Multi-octave organic trigonometric wave displacement
          float n1 = sin(p.x * 1.15 + t) * cos(p.y * 1.05 - t * 0.85) * sin(p.z * 1.2 + t * 0.7);
          float n2 = sin((p.x + p.z) * 1.85 - t * 1.1) * 0.42;
          float n3 = cos(p.y * 2.4 + p.x * 0.9 + t * 0.6) * 0.25;

          float disp = (n1 * 0.85 + n2 + n3) * (1.0 + uSpread * 0.55);

          // Subtle cursor attraction/ripple
          float mouseInfluence = sin(p.x * 0.8 + uMouse.x * 2.2) * cos(p.y * 0.8 + uMouse.y * 2.2) * 0.28;

          vec3 displaced = p + normal * (disp + mouseInfluence);
          // Stretch slightly horizontally like an organic nebula ribbon
          displaced.x *= 1.38 + uSpread * 0.25;
          displaced.y *= 0.86;
          displaced.z *= 0.92;

          vWave = clamp((disp + 1.1) * 0.48, 0.0, 1.0);
          vRadial = clamp(length(displaced) / 5.2, 0.0, 1.0);
          vNormalDir = normalize(normalMatrix * normal);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        uniform vec3 uColorCyan;
        uniform vec3 uColorBlue;
        uniform vec3 uColorViolet;
        uniform vec3 uColorMagenta;
        varying float vWave;
        varying float vRadial;
        varying vec3 vNormalDir;

        void main() {
          // Iridescent Cyan -> Electric Blue -> Neural Violet -> Magenta ramp
          vec3 c1 = mix(uColorCyan, uColorBlue, smoothstep(0.05, 0.45, vWave));
          vec3 c2 = mix(c1, uColorViolet, smoothstep(0.42, 0.78, vWave));
          vec3 finalCol = mix(c2, uColorMagenta, smoothstep(0.75, 1.0, vWave));

          float fresnel = pow(1.0 - abs(vNormalDir.z), 1.4);
          float alpha = uOpacity * (0.28 + 0.58 * fresnel + 0.22 * vWave);

          gl_FragColor = vec4(finalCol * 1.15, clamp(alpha, 0.0, 0.92));
        }
      `,
      wireframe: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  const coreHaloMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 1.0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vUv;

        void main() {
          float d = length(vUv - vec2(0.5)) * 2.0;
          if (d > 1.0) discard;

          float pulse = 0.92 + 0.08 * sin(uTime * 1.8);
          float core = exp(-d * d * 11.0);
          float midGlow = exp(-d * d * 3.4);
          float outerHalo = smoothstep(1.0, 0.0, d) * 0.28;

          vec3 warmCore = vec3(0.996, 0.953, 0.78);   // #FEF3C7
          vec3 cyanMid = vec3(0.0, 0.898, 1.0);      // #00E5FF
          vec3 violetEdge = vec3(0.659, 0.333, 0.969); // #A855F7

          vec3 col = warmCore * core * 1.45 + cyanMid * midGlow * 0.65 + violetEdge * outerHalo * 0.45;
          float alpha = clamp((core + midGlow * 0.6 + outerHalo) * pulse * uIntensity, 0.0, 1.0);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  const wireMatRef = useRef(wireframeMaterial);
  const haloMatRef = useRef(coreHaloMaterial);

  useEffect(() => {
    wireMatRef.current = wireframeMaterial;
    haloMatRef.current = coreHaloMaterial;
    return () => {
      nebulaGeometry.dispose();
      wireframeMaterial.dispose();
      coreHaloMaterial.dispose();
    };
  }, [nebulaGeometry, wireframeMaterial, coreHaloMaterial]);

  useFrame((state, rawDelta) => {
    if (isHiddenRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const reduced = reducedMotionRef.current;
    const scroll = scrollRef.current;
    const mode = sceneModeRef.current;
    const time = state.clock.elapsedTime;

    const wireMat = wireMatRef.current;
    const haloMat = haloMatRef.current;

    if (!reduced) {
      wireMat.uniforms.uTime.value = time;
      haloMat.uniforms.uTime.value = time;
    }

    wireMat.uniforms.uMouse.value.lerp(pointerRef.current, delta * 3.2);

    const targetSpread =
      mode === "neural"
        ? 0.95
        : THREE.MathUtils.clamp(scroll * 1.25, 0, 1);
    wireMat.uniforms.uSpread.value = THREE.MathUtils.lerp(
      wireMat.uniforms.uSpread.value,
      targetSpread,
      delta * 2.8,
    );

    const targetOpacity =
      mode === "neural"
        ? 0.2
        : THREE.MathUtils.lerp(0.58, 0.24, THREE.MathUtils.clamp(scroll * 1.1, 0, 1));
    wireMat.uniforms.uOpacity.value = THREE.MathUtils.lerp(
      wireMat.uniforms.uOpacity.value,
      targetOpacity,
      delta * 3.0,
    );

    const targetHalo =
      mode === "neural"
        ? 0.28
        : THREE.MathUtils.lerp(0.62, 0.26, THREE.MathUtils.clamp(scroll * 1.2, 0, 1));
    haloMat.uniforms.uIntensity.value = THREE.MathUtils.lerp(
      haloMat.uniforms.uIntensity.value,
      targetHalo,
      delta * 3.0,
    );

    if (groupRef.current) {
      if (!reduced) {
        groupRef.current.rotation.y =
          time * 0.065 + pointerRef.current.x * 0.25 + scroll * 0.6;
        groupRef.current.rotation.x =
          Math.sin(time * 0.14) * 0.08 + pointerRef.current.y * 0.16;
      }
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        0.15 - scroll * 1.8,
        delta * 2.5,
      );
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        mode === "neural" ? -5.6 : -2.6 - scroll * 2.4,
        delta * 2.5,
      );
    }

    if (coreMeshRef.current) {
      coreMeshRef.current.lookAt(state.camera.position);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.15, -2.6]}>
      <mesh geometry={nebulaGeometry} material={wireframeMaterial} />
      <mesh ref={coreMeshRef} position={[0, 0, 0.15]}>
        <planeGeometry args={[4.4, 4.4]} />
        <primitive object={coreHaloMaterial} attach="material" />
      </mesh>
    </group>
  );
}

interface PulseEdge {
  a: THREE.Vector3;
  b: THREE.Vector3;
  speed: number;
  offset: number;
}

const NODE_COUNT = 56;
const PULSE_COUNT = 72;

/**
 * Scroll-Driven Interconnected 3D Neural Network Graph
 */
function NeuralTopologyGraph({
  scrollRef,
  pointerRef,
  sceneModeRef,
  reducedMotionRef,
  isHiddenRef,
}: SceneSharedRefs) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const lineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const nodeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const pulseMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const { nodes, lineGeometry, pulseEdges } = useMemo(() => {
    const rand = createSeededRandom(900142);
    const pts: THREE.Vector3[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 3.2 + (rand() - 0.5) * 1.9;
      pts.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta) * 1.4,
          radius * Math.cos(phi) * 0.95,
          radius * Math.sin(phi) * Math.sin(theta) * 1.15,
        ),
      );
    }

    const segments: number[] = [];
    const edges: PulseEdge[] = [];
    const maxDist = 2.65;

    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = pts[i].distanceTo(pts[j]);
        if (d < maxDist) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z,
          );
          if (edges.length < PULSE_COUNT && rand() > 0.32) {
            edges.push({
              a: pts[i],
              b: pts[j],
              speed: 0.24 + rand() * 0.52,
              offset: rand(),
            });
          }
        }
      }
    }

    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(segments, 3),
    );

    return { nodes: pts, lineGeometry: lineGeom, pulseEdges: edges };
  }, []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  const dummyRef = useRef(new THREE.Object3D());
  const tempVecRef = useRef(new THREE.Vector3());

  useEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    const cyan = new THREE.Color("#00E5FF");
    const blue = new THREE.Color("#3B82F6");
    const violet = new THREE.Color("#A855F7");
    const core = new THREE.Color("#FDE68A");
    const dummy = dummyRef.current;

    for (let i = 0; i < nodes.length; i++) {
      dummy.position.copy(nodes[i]);
      const s = i % 8 === 0 ? 1.5 : 0.95;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      if (i % 13 === 0) mesh.setColorAt(i, core);
      else if (i % 3 === 0) mesh.setColorAt(i, violet);
      else if (i % 2 === 0) mesh.setColorAt(i, cyan);
      else mesh.setColorAt(i, blue);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodes]);

  const intensityRef = useRef(0.25);

  useFrame((state, rawDelta) => {
    if (isHiddenRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const reduced = reducedMotionRef.current;
    const scroll = scrollRef.current;
    const mode = sceneModeRef.current;
    const time = state.clock.elapsedTime;

    const targetIntensity =
      mode === "neural"
        ? 0.85
        : THREE.MathUtils.clamp(0.16 + scroll * 0.72, 0.16, 0.8);
    intensityRef.current = THREE.MathUtils.lerp(
      intensityRef.current,
      targetIntensity,
      delta * 3.0,
    );

    const k = intensityRef.current;

    if (lineMatRef.current) lineMatRef.current.opacity = 0.05 + k * 0.22;
    if (nodeMatRef.current) nodeMatRef.current.opacity = 0.14 + k * 0.56;
    if (pulseMatRef.current) pulseMatRef.current.opacity = 0.14 + k * 0.62;

    const tempVec = tempVecRef.current;
    const dummy = dummyRef.current;

    if (groupRef.current) {
      const targetScale = 0.8 + k * 0.4;
      groupRef.current.scale.lerp(
        tempVec.set(targetScale, targetScale, targetScale),
        delta * 2.5,
      );

      if (!reduced) {
        groupRef.current.rotation.y =
          time * 0.09 + scroll * 1.45 + pointerRef.current.x * 0.3;
        groupRef.current.rotation.x =
          Math.sin(time * 0.16) * 0.07 + pointerRef.current.y * 0.2;
      }
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        mode === "neural" ? -3.0 : -6.2 + scroll * 2.5,
        delta * 2.5,
      );
    }

    const pulses = pulsesRef.current;
    if (pulses && pulseEdges.length > 0) {
      for (let i = 0; i < pulseEdges.length; i++) {
        const edge = pulseEdges[i];
        const t = reduced
          ? edge.offset
          : (time * edge.speed + edge.offset) % 1;
        tempVec.lerpVectors(edge.a, edge.b, t);
        dummy.position.copy(tempVec);
        const pulseScale =
          (0.65 + Math.sin(t * Math.PI) * 0.9) * (0.55 + k * 0.65);
        dummy.scale.setScalar(pulseScale);
        dummy.updateMatrix();
        pulses.setMatrixAt(i, dummy.matrix);
      }
      pulses.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -6.2]}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          ref={lineMatRef}
          color="#60A5FA"
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      <instancedMesh
        ref={nodesRef}
        args={[undefined, undefined, nodes.length]}
      >
        <icosahedronGeometry args={[0.072, 1]} />
        <meshBasicMaterial
          ref={nodeMatRef}
          color="#ffffff"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>

      <instancedMesh
        ref={pulsesRef}
        args={[undefined, undefined, Math.max(1, pulseEdges.length)]}
      >
        <sphereGeometry args={[0.044, 8, 8]} />
        <meshBasicMaterial
          ref={pulseMatRef}
          color="#E0F2FE"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}

function CameraRig({
  scrollRef,
  pointerRef,
  reducedMotionRef,
  isHiddenRef,
}: SceneSharedRefs) {
  const targetRef = useRef(new THREE.Vector3());

  useFrame((state, rawDelta) => {
    if (isHiddenRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const scroll = reducedMotionRef.current ? 0 : scrollRef.current;
    const px = reducedMotionRef.current ? 0 : pointerRef.current.x;
    const py = reducedMotionRef.current ? 0 : pointerRef.current.y;

    targetRef.current.set(px * 0.85, py * 0.45 - scroll * 1.0, 8.6 - scroll * 2.2);
    state.camera.position.lerp(targetRef.current, delta * 3.0);
    state.camera.lookAt(0, -scroll * 0.45, -4.5);
  });

  return null;
}

/**
 * Lightweight FPS watchdog: monitors the first ~3s of active frames (60+ frames)
 * and auto-disables 3D effects if average FPS stays below 28.
 */
function FpsWatchdog({
  isHiddenRef,
  onLowFps,
}: {
  isHiddenRef: React.MutableRefObject<boolean>;
  onLowFps: () => void;
}) {
  const framesRef = useRef(0);
  const elapsedRef = useRef(0);
  const settledRef = useRef(false);

  useFrame((_, rawDelta) => {
    if (settledRef.current || isHiddenRef.current) return;
    // Ignore huge spikes from initial mount or tab resume
    if (rawDelta > 0.25) return;
    framesRef.current += 1;
    elapsedRef.current += rawDelta;

    if (elapsedRef.current >= 3.0 && framesRef.current >= 60) {
      const avgFps = framesRef.current / elapsedRef.current;
      settledRef.current = true;
      if (avgFps < 28) {
        onLowFps();
      }
    } else if (elapsedRef.current >= 3.5 && framesRef.current < 60) {
      // Very low framerate (< ~17 FPS) didn't even reach 60 frames in 3.5s
      settledRef.current = true;
      onLowFps();
    }
  });

  return null;
}

export default function SentientMatrixScene() {
  const { sceneMode, fxLevel, setFxLevel, reducedMotion } = useMatrixControl();
  const [contextLost, setContextLost] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  const scrollRef = useRef(0);
  const pointerRef = useRef(new THREE.Vector2(0, 0));
  const sceneModeRef = useRef<SceneMode>(sceneMode);
  const reducedMotionRef = useRef(reducedMotion);
  const isHiddenRef = useRef(false);

  useEffect(() => {
    sceneModeRef.current = sceneMode;
  }, [sceneMode]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const syncVisibility = () => {
      const hidden = document.visibilityState === "hidden";
      isHiddenRef.current = hidden;
      setIsTabHidden(hidden);
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      scrollRef.current = THREE.MathUtils.clamp(
        window.scrollY / maxScroll,
        0,
        1,
      );
    };
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  if (fxLevel === "OFF" || contextLost) {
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

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[#04060E]"
    >
      <Canvas
        dpr={[1, 2]}
        frameloop={isTabHidden ? "never" : "always"}
        camera={{ position: [0, 0, 8.6], fov: 50, near: 0.1, far: 65 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#04060E", 1);
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          const handleRestored = () => {
            setContextLost(false);
          };
          canvas.addEventListener("webglcontextlost", handleLost, false);
          canvas.addEventListener(
            "webglcontextrestored",
            handleRestored,
            false,
          );
        }}
      >
        <fog attach="fog" args={["#04060E", 11, 34]} />
        <FpsWatchdog
          isHiddenRef={isHiddenRef}
          onLowFps={() => setFxLevel("OFF")}
        />
        <CameraRig
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          sceneModeRef={sceneModeRef}
          reducedMotionRef={reducedMotionRef}
          isHiddenRef={isHiddenRef}
        />
        <DeepStarfield
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          sceneModeRef={sceneModeRef}
          reducedMotionRef={reducedMotionRef}
          isHiddenRef={isHiddenRef}
        />
        <SentientNebulaWave
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          sceneModeRef={sceneModeRef}
          reducedMotionRef={reducedMotionRef}
          isHiddenRef={isHiddenRef}
        />
        <NeuralTopologyGraph
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          sceneModeRef={sceneModeRef}
          reducedMotionRef={reducedMotionRef}
          isHiddenRef={isHiddenRef}
        />
      </Canvas>
      {/* Subtle deep-space vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 34%, rgba(4, 6, 14, 0.82) 100%)",
        }}
      />
    </div>
  );
}
