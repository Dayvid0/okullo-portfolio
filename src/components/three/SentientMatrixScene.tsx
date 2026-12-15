"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMatrixControl, type SceneMode } from "../MatrixControlContext";

/**
 * Deterministic PRNG so the 3D field is reproducible across mounts without
 * hydration/render jitter.
 */
function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Generates an offscreen canvas texture atlas (8x8 = 64 glyphs) containing
 * crisp cybernetic katakana, hexadecimal, binary, and math/code operators.
 */
function createGlyphAtlasTexture(): THREE.CanvasTexture {
  const grid = 8;
  const cellSize = 64;
  const size = grid * cellSize;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const glyphs = [
    "0", "1", "A", "F", "X", "Z", "λ", "Σ",
    "Ω", "Δ", "π", "∞", "≠", "≈", "≡", "⊕",
    "アイ", "ウ", "エ", "オ", "カ", "キ", "ク", "ケ",
    "コ", "サ", "シ", "ス", "セ", "ソ", "タ", "チ",
    "ツ", "テ", "ト", "ナ", "ニ", "ヌ", "ネ", "ノ",
    "ハ", "ヒ", "フ", "ヘ", "ホ", "マ", "ミ", "ム",
    "メ", "モ", "ヤ", "ユ", "ヨ", "ラ", "リ", "ル",
    "<", ">", "/", "{", "}", "[", "]", "::",
  ];

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "600 36px 'JetBrains Mono', ui-monospace, monospace";

    for (let i = 0; i < grid * grid; i++) {
      const col = i % grid;
      const row = Math.floor(i / grid);
      const cx = col * cellSize + cellSize * 0.5;
      const cy = row * cellSize + cellSize * 0.5;
      const glyph = glyphs[i % glyphs.length].slice(0, 1);

      // Subtle bioluminescent halo baked into the glyph
      ctx.shadowColor = "rgba(0, 255, 163, 0.85)";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#E2F8FF";
      ctx.fillText(glyph, cx, cy);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  return texture;
}

const PARTICLE_COUNT = 1920;

interface MatrixRainProps {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<THREE.Vector2>;
  sceneModeRef: React.MutableRefObject<SceneMode>;
  reducedMotionRef: React.MutableRefObject<boolean>;
}

function createMatrixParticles() {
  const rand = createSeededRandom(202604);
  const x = new Float32Array(PARTICLE_COUNT);
  const y = new Float32Array(PARTICLE_COUNT);
  const z = new Float32Array(PARTICLE_COUNT);
  const speed = new Float32Array(PARTICLE_COUNT);
  const scale = new Float32Array(PARTICLE_COUNT);
  const glyphIndex = new Float32Array(PARTICLE_COUNT);
  const offsetX = new Float32Array(PARTICLE_COUNT);
  const offsetY = new Float32Array(PARTICLE_COUNT);
  const phase = new Float32Array(PARTICLE_COUNT);
  const isAccent = new Uint8Array(PARTICLE_COUNT);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    x[i] = (rand() - 0.5) * 34;
    y[i] = (rand() - 0.5) * 24;
    z[i] = -2 - rand() * 20;
    speed[i] = 1.1 + rand() * 3.1;
    scale[i] = 0.24 + rand() * 0.34;
    glyphIndex[i] = Math.floor(rand() * 64);
    phase[i] = rand() * Math.PI * 2;
    isAccent[i] = rand() > 0.84 ? 1 : 0;
  }

  return {
    x,
    y,
    z,
    speed,
    scale,
    glyphIndex,
    offsetX,
    offsetY,
    phase,
    isAccent,
  };
}

function VolumetricMatrixRain({
  scrollRef,
  pointerRef,
  sceneModeRef,
  reducedMotionRef,
}: MatrixRainProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { viewport } = useThree();

  const atlas = useMemo(() => createGlyphAtlasTexture(), []);

  useEffect(() => {
    return () => {
      atlas.dispose();
    };
  }, [atlas]);

  // Pre-allocate mutable particle state in a ref (zero GC & React-compiler safe)
  const particlesRef = useRef<ReturnType<typeof createMatrixParticles> | null>(
    null,
  );

  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(1, 1);
    const seedParticles = createMatrixParticles();
    const glyphAttr = new THREE.InstancedBufferAttribute(
      seedParticles.glyphIndex,
      1,
    );
    geom.setAttribute("aGlyph", glyphAttr);
    return geom;
  }, []);

  useEffect(() => {
    if (particlesRef.current === null) {
      particlesRef.current = createMatrixParticles();
    }
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uAtlas: { value: atlas },
        uTime: { value: 0 },
        uOpacity: { value: 0.78 },
        uPrimaryColor: { value: new THREE.Color("#00FFA3") },
        uSecondaryColor: { value: new THREE.Color("#00F0FF") },
        uHeadColor: { value: new THREE.Color("#E2F8FF") },
      },
      vertexShader: /* glsl */ `
        attribute float aGlyph;
        varying vec2 vUv;
        varying float vDepth;
        varying float vGlyph;
        varying vec3 vColor;

        void main() {
          vUv = uv;
          vGlyph = aGlyph;
          #ifdef USE_INSTANCING_COLOR
            vColor = instanceColor;
          #else
            vColor = vec3(0.0, 1.0, 0.64);
          #endif

          vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          vDepth = -mvPosition.z;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uAtlas;
        uniform float uOpacity;
        varying vec2 vUv;
        varying float vDepth;
        varying float vGlyph;
        varying vec3 vColor;

        void main() {
          float grid = 8.0;
          float idx = floor(vGlyph + 0.5);
          float col = mod(idx, grid);
          float row = floor(idx / grid);

          vec2 cellUv = (vUv + vec2(col, (grid - 1.0) - row)) / grid;
          vec4 tex = texture2D(uAtlas, cellUv);
          if (tex.a < 0.08) discard;

          // Depth-of-field atmospheric fade
          float depthFade = smoothstep(26.0, 4.5, vDepth) * smoothstep(1.2, 3.8, vDepth);
          float alpha = tex.a * depthFade * uOpacity;

          vec3 colOut = mix(vColor, vec3(0.886, 0.973, 1.0), tex.r * 0.35);
          gl_FragColor = vec4(colOut * 1.15, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, [atlas]);

  const materialRef = useRef<THREE.ShaderMaterial>(material);
  useEffect(() => {
    materialRef.current = material;
    return () => {
      material.dispose();
    };
  }, [material]);

  // Initialize instance colors once
  useEffect(() => {
    const mesh = meshRef.current;
    const particles = particlesRef.current;
    if (!mesh || !particles) return;
    const emerald = new THREE.Color("#00FFA3");
    const cyan = new THREE.Color("#00F0FF");
    const ice = new THREE.Color("#A8FFE2");
    const temp = new THREE.Color();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (particles.isAccent[i]) {
        temp.copy(cyan);
      } else if (i % 17 === 0) {
        temp.copy(ice);
      } else {
        temp.copy(emerald);
      }
      mesh.setColorAt(i, temp);
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, []);

  const dummyRef = useRef(new THREE.Object3D());
  const opacityRef = useRef(0.78);

  useFrame((state, rawDelta) => {
    const mesh = meshRef.current;
    const particles = particlesRef.current;
    const shaderMat = materialRef.current;
    if (!mesh || !particles || !shaderMat) return;

    const delta = Math.min(rawDelta, 0.05);
    const reduced = reducedMotionRef.current;
    const scroll = scrollRef.current;
    const mode = sceneModeRef.current;
    const time = state.clock.elapsedTime;

    // Emphasize matrix rain in matrix mode & near top; soften gently in neural mode
    const targetOpacity =
      mode === "neural"
        ? 0.24
        : THREE.MathUtils.lerp(
            0.82,
            0.34,
            THREE.MathUtils.clamp(scroll * 1.15, 0, 1),
          );
    opacityRef.current = THREE.MathUtils.lerp(
      opacityRef.current,
      targetOpacity,
      delta * 3.5,
    );
    shaderMat.uniforms.uOpacity.value = opacityRef.current;
    shaderMat.uniforms.uTime.value = time;

    // Convert normalized pointer to approximate world plane for fluid repulsion
    const pointerWorldX = pointerRef.current.x * (viewport.width * 0.85);
    const pointerWorldY = pointerRef.current.y * (viewport.height * 0.85);
    const repulsionRadiusSq = 18.0;

    const { x, y, z, speed, scale, offsetX, offsetY, phase } = particles;
    const dummy = dummyRef.current;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (!reduced) {
        y[i] -= speed[i] * delta * (mode === "neural" ? 0.5 : 1.0);
        if (y[i] < -12.5) {
          y[i] = 12.5;
        }

        // Cursor fluid repulsion scaled by proximity
        const dx = x[i] + offsetX[i] - pointerWorldX;
        const dy = y[i] + offsetY[i] - pointerWorldY;
        const distSq = dx * dx + dy * dy;

        if (distSq < repulsionRadiusSq && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / Math.sqrt(repulsionRadiusSq)) * 3.6;
          offsetX[i] += (dx / dist) * force * delta * 6.0;
          offsetY[i] += (dy / dist) * force * delta * 6.0;
        }

        // Elastic spring back
        offsetX[i] = THREE.MathUtils.lerp(offsetX[i], 0, delta * 2.6);
        offsetY[i] = THREE.MathUtils.lerp(offsetY[i], 0, delta * 2.6);
      }

      const driftX = reduced ? 0 : Math.sin(time * 0.45 + phase[i]) * 0.08;
      dummy.position.set(x[i] + offsetX[i] + driftX, y[i] + offsetY[i], z[i]);
      const s = scale[i];
      dummy.scale.set(s, s, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, PARTICLE_COUNT]}
      frustumCulled={false}
    />
  );
}

interface NeuralTopologyProps {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<THREE.Vector2>;
  sceneModeRef: React.MutableRefObject<SceneMode>;
  reducedMotionRef: React.MutableRefObject<boolean>;
}

interface PulseEdge {
  a: THREE.Vector3;
  b: THREE.Vector3;
  speed: number;
  offset: number;
}

const NODE_COUNT = 54;
const PULSE_COUNT = 68;

function NeuralTopologyGraph({
  scrollRef,
  pointerRef,
  sceneModeRef,
  reducedMotionRef,
}: NeuralTopologyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const lineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const nodeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const pulseMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const { nodes, lineGeometry, pulseEdges } = useMemo(() => {
    const rand = createSeededRandom(900142);
    const pts: THREE.Vector3[] = [];

    // Layered 3D Fibonacci-like neural shell with organic variance
    for (let i = 0; i < NODE_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 3.1 + (rand() - 0.5) * 1.9;
      pts.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta) * 1.35,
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
          if (edges.length < PULSE_COUNT && rand() > 0.35) {
            edges.push({
              a: pts[i],
              b: pts[j],
              speed: 0.25 + rand() * 0.55,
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

    return {
      nodes: pts,
      lineGeometry: lineGeom,
      pulseEdges: edges,
    };
  }, []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    const emerald = new THREE.Color("#00FFA3");
    const cyan = new THREE.Color("#00F0FF");
    const amber = new THREE.Color("#FFB020");

    for (let i = 0; i < nodes.length; i++) {
      dummy.position.copy(nodes[i]);
      const s = i % 7 === 0 ? 1.55 : 0.95;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      if (i % 11 === 0) {
        mesh.setColorAt(i, amber);
      } else if (i % 3 === 0) {
        mesh.setColorAt(i, cyan);
      } else {
        mesh.setColorAt(i, emerald);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodes, dummy]);

  const intensityRef = useRef(0.32);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const reduced = reducedMotionRef.current;
    const scroll = scrollRef.current;
    const mode = sceneModeRef.current;
    const time = state.clock.elapsedTime;

    // Illuminate & expand neural topology as user scrolls or selects `mode neural`
    const targetIntensity =
      mode === "neural"
        ? 1.0
        : THREE.MathUtils.clamp(0.24 + scroll * 0.85, 0.24, 0.95);
    intensityRef.current = THREE.MathUtils.lerp(
      intensityRef.current,
      targetIntensity,
      delta * 3.0,
    );

    const k = intensityRef.current;

    if (lineMatRef.current) {
      lineMatRef.current.opacity = 0.09 + k * 0.28;
    }
    if (nodeMatRef.current) {
      nodeMatRef.current.opacity = 0.25 + k * 0.7;
    }
    if (pulseMatRef.current) {
      pulseMatRef.current.opacity = 0.2 + k * 0.8;
    }

    if (groupRef.current) {
      const targetScale = 0.82 + k * 0.38;
      groupRef.current.scale.lerp(
        tempVec.set(targetScale, targetScale, targetScale),
        delta * 2.5,
      );

      if (!reduced) {
        groupRef.current.rotation.y =
          time * 0.1 + scroll * 1.4 + pointerRef.current.x * 0.32;
        groupRef.current.rotation.x =
          Math.sin(time * 0.18) * 0.08 + pointerRef.current.y * 0.22;
      }
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        mode === "neural" ? -3.4 : -5.8 + scroll * 2.1,
        delta * 2.5,
      );
    }

    // Animate synaptic data pulses traveling along edges
    const pulses = pulsesRef.current;
    if (pulses && pulseEdges.length > 0) {
      for (let i = 0; i < pulseEdges.length; i++) {
        const edge = pulseEdges[i];
        const t = reduced
          ? edge.offset
          : (time * edge.speed + edge.offset) % 1;
        tempVec.lerpVectors(edge.a, edge.b, t);
        dummy.position.copy(tempVec);
        const pulseScale = (0.7 + Math.sin(t * Math.PI) * 0.9) * (0.6 + k * 0.6);
        dummy.scale.setScalar(pulseScale);
        dummy.updateMatrix();
        pulses.setMatrixAt(i, dummy.matrix);
      }
      pulses.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -5.8]}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          ref={lineMatRef}
          color="#00F0FF"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      <instancedMesh
        ref={nodesRef}
        args={[undefined, undefined, nodes.length]}
      >
        <icosahedronGeometry args={[0.075, 1]} />
        <meshBasicMaterial
          ref={nodeMatRef}
          color="#ffffff"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>

      <instancedMesh
        ref={pulsesRef}
        args={[undefined, undefined, Math.max(1, pulseEdges.length)]}
      >
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial
          ref={pulseMatRef}
          color="#E2F8FF"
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
}: {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<THREE.Vector2>;
  reducedMotionRef: React.MutableRefObject<boolean>;
}) {
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const scroll = reducedMotionRef.current ? 0 : scrollRef.current;
    const px = reducedMotionRef.current ? 0 : pointerRef.current.x;
    const py = reducedMotionRef.current ? 0 : pointerRef.current.y;

    target.set(
      px * 0.95,
      py * 0.55 - scroll * 1.15,
      8.5 - scroll * 2.4,
    );
    state.camera.position.lerp(target, delta * 3.0);
    state.camera.lookAt(0, -scroll * 0.5, -5.5);
  });

  return null;
}

export default function SentientMatrixScene() {
  const { sceneMode, fxLevel, reducedMotion } = useMatrixControl();
  const [contextLost, setContextLost] = useState(false);

  const scrollRef = useRef(0);
  const pointerRef = useRef(new THREE.Vector2(0, 0));
  const sceneModeRef = useRef<SceneMode>(sceneMode);
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    sceneModeRef.current = sceneMode;
  }, [sceneMode]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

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
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030507]"
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 22% 18%, rgba(0, 255, 163, 0.12), transparent 45%), radial-gradient(circle at 80% 72%, rgba(0, 240, 255, 0.1), transparent 45%)",
          }}
        />
        <div className="cyber-grid-fallback absolute inset-0 opacity-25" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[#030507]"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8.5], fov: 52, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#030507", 1);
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
        <fog attach="fog" args={["#030507", 9, 28]} />
        <CameraRig
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          reducedMotionRef={reducedMotionRef}
        />
        <VolumetricMatrixRain
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          sceneModeRef={sceneModeRef}
          reducedMotionRef={reducedMotionRef}
        />
        <NeuralTopologyGraph
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          sceneModeRef={sceneModeRef}
          reducedMotionRef={reducedMotionRef}
        />
      </Canvas>
      {/* Subtle radial vignette for foreground HUD legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 38%, rgba(3, 5, 7, 0.78) 100%)",
        }}
      />
    </div>
  );
}
