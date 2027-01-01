"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

export type ViewportTier = "desktop" | "tablet" | "mobile";

interface OrbitSpec {
  rx: number;
  ry: number;
  tilt: [number, number, number];
  speed: number;
  phase: number;
  color: string;
  trailColor: string;
  precessionSpeed: [number, number, number];
  ringOpacity: number;
}

const DESKTOP_ORBITS: OrbitSpec[] = [
  {
    rx: 3.35,
    ry: 1.32,
    tilt: [0.42, 0.25, -0.45],
    speed: 0.42,
    phase: 0.2,
    color: "#FFC18A",
    trailColor: "#FF7043",
    precessionSpeed: [0.015, 0.028, 0.008],
    ringOpacity: 0.32,
  },
  {
    rx: 3.65,
    ry: 1.45,
    tilt: [-0.55, 0.4, 0.58],
    speed: 0.34,
    phase: 2.1,
    color: "#FF9B54",
    trailColor: "#FF7043",
    precessionSpeed: [-0.012, 0.022, -0.01],
    ringOpacity: 0.28,
  },
  {
    rx: 3.0,
    ry: 1.15,
    tilt: [1.05, -0.35, 0.22],
    speed: 0.49,
    phase: 4.0,
    color: "#FFC18A",
    trailColor: "#FF9B54",
    precessionSpeed: [0.01, -0.025, 0.012],
    ringOpacity: 0.26,
  },
  {
    rx: 3.95,
    ry: 1.62,
    tilt: [-0.25, -0.65, -0.92],
    speed: 0.27,
    phase: 1.1,
    color: "#FF7043",
    trailColor: "#FF9B54",
    precessionSpeed: [-0.008, 0.018, 0.014],
    ringOpacity: 0.21,
  },
  {
    rx: 2.55,
    ry: 1.02,
    tilt: [0.75, 0.72, 1.12],
    speed: 0.56,
    phase: 3.4,
    color: "#FFC18A",
    trailColor: "#FF7043",
    precessionSpeed: [0.018, 0.015, -0.015],
    ringOpacity: 0.23,
  },
];

const NUCLEON_OFFSETS: Array<{ pos: [number, number, number]; color: string; size: number }> = [
  { pos: [0.075, 0.04, 0.05], color: "#FFC18A", size: 0.068 },
  { pos: [-0.07, -0.03, 0.06], color: "#FF7043", size: 0.065 },
  { pos: [0.03, -0.075, -0.05], color: "#FF9B54", size: 0.064 },
  { pos: [-0.04, 0.07, -0.065], color: "#FFC18A", size: 0.062 },
  { pos: [0.065, -0.045, 0.07], color: "#FF7043", size: 0.058 },
  { pos: [-0.06, 0.025, 0.075], color: "#FF9B54", size: 0.06 },
  { pos: [0.0, 0.08, 0.02], color: "#FFE2C4", size: 0.055 },
  { pos: [0.015, -0.02, -0.085], color: "#FF7043", size: 0.058 },
];

function createGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.18, innerHex);
    grad.addColorStop(0.48, midHex);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Volumetric-style pulsing atomic nucleus with clustered 3D nucleons and smooth radial falloff
 * (zero hard silhouette edge).
 */
function AtomicNucleus({ glowTex }: { glowTex: THREE.CanvasTexture | null }) {
  const clusterRef = useRef<THREE.Group>(null);
  const coronaRef = useRef<THREE.Sprite>(null);
  const auraMatRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorInner: { value: new THREE.Color("#FFC18A") },
      uColorOuter: { value: new THREE.Color("#FF7043") },
    }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (auraMatRef.current) {
      auraMatRef.current.uniforms.uTime.value = t;
    }
    const pulse = 1 + Math.sin(t * 1.6) * 0.06;
    if (clusterRef.current) {
      clusterRef.current.scale.setScalar(pulse);
      clusterRef.current.rotation.y = t * 0.35;
      clusterRef.current.rotation.x = t * 0.22;
    }
    if (coronaRef.current) {
      const s = 2.4 + Math.sin(t * 1.4) * 0.2;
      coronaRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group>
      {/* Clustered 3D nucleon core */}
      <group ref={clusterRef}>
        <mesh>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial
            color="#FFF4E6"
            emissive="#FFC18A"
            emissiveIntensity={3.0}
            roughness={0.2}
          />
        </mesh>
        {NUCLEON_OFFSETS.map((nuc, idx) => (
          <mesh key={idx} position={nuc.pos}>
            <sphereGeometry args={[nuc.size, 18, 18]} />
            <meshStandardMaterial
              color={nuc.color}
              emissive={nuc.color}
              emissiveIntensity={2.1}
              roughness={0.25}
              metalness={0.15}
            />
          </mesh>
        ))}
      </group>

      {/* Smooth volumetric aura that feathers completely to 0 at silhouette edge */}
      <mesh>
        <sphereGeometry args={[0.62, 32, 32]} />
        <shaderMaterial
          ref={auraMatRef}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={`
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
              vNormal = normalize(normalMatrix * normal);
              vViewDir = normalize(-mvPos.xyz);
              gl_Position = projectionMatrix * mvPos;
            }
          `}
          fragmentShader={`
            uniform float uTime;
            uniform vec3 uColorInner;
            uniform vec3 uColorOuter;
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              float ndotv = clamp(dot(vNormal, vViewDir), 0.0, 1.0);
              float radial = pow(ndotv, 3.2);
              float pulse = 0.88 + 0.12 * sin(uTime * 1.8);
              vec3 col = mix(uColorOuter, uColorInner, pow(ndotv, 1.5));
              float alpha = radial * 0.65 * pulse;
              gl_FragColor = vec4(col, alpha);
            }
          `}
        />
      </mesh>

      {/* Soft outer atmospheric halo sprite */}
      {glowTex && (
        <sprite ref={coronaRef} scale={[2.4, 2.4, 1]}>
          <spriteMaterial
            map={glowTex}
            color="#FF7043"
            transparent
            opacity={0.36}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </sprite>
      )}

      <pointLight color="#FF7043" intensity={3.8} distance={10} decay={2} />
      <pointLight color="#FFC18A" intensity={1.8} distance={6} decay={2} />
    </group>
  );
}

/**
 * Delicate ultra-thin quantum energy waves radiating outward from the nucleus.
 */
function EnergyWaves({ count }: { count: number }) {
  const waveRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const mesh = waveRefs.current[i];
      if (!mesh) continue;
      const cycle = (((t * 0.2 + i / count) % 1) + 1) % 1;
      const scale = 0.55 + cycle * 3.1;
      mesh.scale.setScalar(scale);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.09 * (1 - cycle * 0.45);
    }
  });

  return (
    <group rotation={[0.42, 0.25, 0]}>
      {Array.from({ length: count }).map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            waveRefs.current[idx] = el;
          }}
        >
          <ringGeometry args={[0.992, 1.0, 96]} />
          <meshBasicMaterial
            color="#FF9B54"
            transparent
            opacity={0.05}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function EllipticalOrbitWithElectron({
  spec,
  trailLength,
  glowTex,
}: {
  spec: OrbitSpec;
  trailLength: number;
  glowTex: THREE.CanvasTexture | null;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const electronRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Sprite>(null);
  const trailPosAttrRef = useRef<THREE.BufferAttribute>(null);

  const { orbitPositions, orbitAlphas, orbitUniforms } = useMemo(() => {
    const segments = 128;
    const positions = new Float32Array((segments + 1) * 3);
    const alphas = new Float32Array(segments + 1);
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * spec.rx;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(angle) * spec.ry;
      alphas[i] = 0.65 + 0.35 * Math.sin(angle * 2.0);
    }
    return {
      orbitPositions: positions,
      orbitAlphas: alphas,
      orbitUniforms: {
        uColor: { value: new THREE.Color(spec.trailColor) },
        uOpacity: { value: spec.ringOpacity },
      },
    };
  }, [spec.rx, spec.ry, spec.trailColor, spec.ringOpacity]);

  const { trailPositions, trailProgress, trailUniforms } = useMemo(() => {
    const positions = new Float32Array(trailLength * 3);
    const progress = new Float32Array(trailLength);
    for (let i = 0; i < trailLength; i++) {
      progress[i] = 1 - i / Math.max(1, trailLength - 1);
      const a = spec.phase - (i / Math.max(1, trailLength - 1)) * 1.1;
      positions[i * 3] = Math.cos(a) * spec.rx;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(a) * spec.ry;
    }
    return {
      trailPositions: positions,
      trailProgress: progress,
      trailUniforms: {
        uHeadColor: { value: new THREE.Color(spec.color) },
        uTailColor: { value: new THREE.Color(spec.trailColor) },
        uPointSize: { value: 26.0 },
      },
    };
  }, [trailLength, spec.color, spec.trailColor, spec.phase, spec.rx, spec.ry]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.x = spec.tilt[0] + Math.sin(t * 0.15) * spec.precessionSpeed[0];
      groupRef.current.rotation.y = spec.tilt[1] + t * spec.precessionSpeed[1];
      groupRef.current.rotation.z = spec.tilt[2] + Math.cos(t * 0.14) * spec.precessionSpeed[2];
    }

    const headAngle = t * spec.speed + spec.phase;
    const x = Math.cos(headAngle) * spec.rx;
    const z = Math.sin(headAngle) * spec.ry;

    if (electronRef.current) {
      electronRef.current.position.set(x, 0, z);
    }
    if (haloRef.current) {
      haloRef.current.position.set(x, 0, z);
    }

    const attr = trailPosAttrRef.current;
    if (attr) {
      const arr = attr.array as Float32Array;
      const arcSpan = 1.1;
      for (let i = 0; i < trailLength; i++) {
        const frac = i / Math.max(1, trailLength - 1);
        const a = headAngle - frac * arcSpan;
        arr[i * 3] = Math.cos(a) * spec.rx;
        arr[i * 3 + 1] = 0;
        arr[i * 3 + 2] = Math.sin(a) * spec.ry;
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} rotation={spec.tilt}>
      <lineLoop>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[orbitPositions, 3]} />
          <bufferAttribute attach="attributes-aAlpha" args={[orbitAlphas, 1]} />
        </bufferGeometry>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={orbitUniforms}
          vertexShader={`
            attribute float aAlpha;
            varying float vAlpha;
            void main() {
              vAlpha = aAlpha;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform vec3 uColor;
            uniform float uOpacity;
            varying float vAlpha;
            void main() {
              gl_FragColor = vec4(uColor, uOpacity * vAlpha);
            }
          `}
        />
      </lineLoop>

      <points>
        <bufferGeometry>
          <bufferAttribute
            ref={trailPosAttrRef}
            attach="attributes-position"
            args={[trailPositions, 3]}
          />
          <bufferAttribute attach="attributes-aProgress" args={[trailProgress, 1]} />
        </bufferGeometry>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={trailUniforms}
          vertexShader={`
            attribute float aProgress;
            varying float vProgress;
            uniform float uPointSize;
            void main() {
              vProgress = aProgress;
              vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
              gl_PointSize = uPointSize * (0.25 + 0.75 * pow(aProgress, 1.4)) * (1.0 / max(0.5, -mvPosition.z * 0.16));
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={`
            uniform vec3 uHeadColor;
            uniform vec3 uTailColor;
            varying float vProgress;
            void main() {
              vec2 uv = gl_PointCoord - vec2(0.5);
              float d = length(uv);
              if (d > 0.5) discard;
              float soft = pow(1.0 - d * 2.0, 2.0);
              vec3 col = mix(uTailColor, uHeadColor, vProgress);
              float alpha = soft * pow(vProgress, 1.8) * 0.68;
              gl_FragColor = vec4(col, alpha);
            }
          `}
        />
      </points>

      <mesh ref={electronRef}>
        <sphereGeometry args={[0.068, 16, 16]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive={spec.color}
          emissiveIntensity={3.1}
          roughness={0.1}
        />
      </mesh>

      {glowTex && (
        <sprite ref={haloRef} scale={[0.52, 0.52, 1]}>
          <spriteMaterial
            map={glowTex}
            color={spec.trailColor}
            transparent
            opacity={0.78}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </sprite>
      )}
    </group>
  );
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function AmbientQuantumParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, colors, scales, uniforms } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const scl = new Float32Array(count);

    const palette = [
      new THREE.Color("#FFC18A"),
      new THREE.Color("#FF9B54"),
      new THREE.Color("#FF7043"),
      new THREE.Color("#A5A7AE"),
    ];

    for (let i = 0; i < count; i++) {
      const r1 = seededRandom(i * 3 + 1);
      const r2 = seededRandom(i * 3 + 2);
      const r3 = seededRandom(i * 3 + 3);
      const r4 = seededRandom(i * 3 + 4);

      pos[i * 3] = (r1 - 0.5) * 14;
      pos[i * 3 + 1] = (r2 - 0.5) * 9;
      pos[i * 3 + 2] = (r3 - 0.5) * 7 - 1.5;

      const c = palette[Math.floor(r4 * palette.length) % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      scl[i] = 0.5 + r2 * 1.3;
    }

    return {
      positions: pos,
      colors: col,
      scales: scl,
      uniforms: { uTime: { value: 0 } },
    };
  }, [count]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          attribute vec3 aColor;
          attribute float aScale;
          varying vec3 vColor;
          varying float vAlpha;
          uniform float uTime;
          void main() {
            vColor = aColor;
            vec3 pos = position;
            pos.y += sin(uTime * 0.25 + position.x * 0.6) * 0.16;
            pos.x += cos(uTime * 0.2 + position.z * 0.5) * 0.12;
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            vAlpha = 0.22 + 0.16 * sin(uTime * 0.6 + position.y);
            gl_PointSize = aScale * 18.0 * (1.0 / max(1.0, -mvPosition.z * 0.3));
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            vec2 uv = gl_PointCoord - vec2(0.5);
            float d = length(uv);
            if (d > 0.5) discard;
            float strength = pow(1.0 - d * 2.0, 2.2);
            gl_FragColor = vec4(vColor, strength * vAlpha);
          }
        `}
      />
    </points>
  );
}

function AtomicSystem({
  tier,
  pointerRef,
}: {
  tier: ViewportTier;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const [glowTex, setGlowTex] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const tex = createGlowTexture("rgba(255,193,138,0.85)", "rgba(255,112,67,0.3)");
    setGlowTex(tex);
    return () => {
      tex.dispose();
    };
  }, []);

  const orbits = useMemo(() => {
    if (tier === "mobile") return DESKTOP_ORBITS.slice(0, 3);
    if (tier === "tablet") return DESKTOP_ORBITS.slice(0, 4);
    return DESKTOP_ORBITS;
  }, [tier]);

  const basePosition: [number, number, number] =
    tier === "desktop" ? [0.65, 0.08, -0.6] : tier === "tablet" ? [0.35, 0.18, -0.7] : [0.35, 1.35, -1.1];
  const baseScale = tier === "desktop" ? 0.96 : tier === "tablet" ? 0.78 : 0.54;
  const trailLength = tier === "mobile" ? 16 : 28;
  const waveCount = tier === "mobile" ? 1 : 2;
  const particleCount = tier === "desktop" ? 180 : tier === "tablet" ? 95 : 42;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!rootRef.current) return;

    const floatY = Math.sin(t * 0.45) * 0.14;
    const floatX = Math.cos(t * 0.32) * 0.08;

    const parallaxX = tier === "desktop" ? pointerRef.current.x * 0.32 : 0;
    const parallaxY = tier === "desktop" ? pointerRef.current.y * 0.24 : 0;

    rootRef.current.position.x = THREE.MathUtils.lerp(
      rootRef.current.position.x,
      basePosition[0] + floatX + parallaxX * 0.5,
      0.04
    );
    rootRef.current.position.y = THREE.MathUtils.lerp(
      rootRef.current.position.y,
      basePosition[1] + floatY + parallaxY * 0.4,
      0.04
    );

    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      parallaxX * 0.28 + Math.sin(t * 0.18) * 0.08,
      0.04
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      -parallaxY * 0.22 + Math.cos(t * 0.16) * 0.06,
      0.04
    );
  });

  return (
    <>
      <AmbientQuantumParticles count={particleCount} />
      <group ref={rootRef} position={basePosition} scale={baseScale}>
        <AtomicNucleus glowTex={glowTex} />
        <EnergyWaves count={waveCount} />
        {orbits.map((spec, index) => (
          <EllipticalOrbitWithElectron
            key={index}
            spec={spec}
            trailLength={trailLength}
            glowTex={glowTex}
          />
        ))}
      </group>
    </>
  );
}

export function AtomicOrbitalScene({ tier }: { tier: ViewportTier }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const glRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (tier !== "desktop") return;
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [tier]);

  useEffect(() => {
    return () => {
      if (glRef.current) {
        glRef.current.dispose();
        glRef.current = null;
      }
    };
  }, []);

  const dpr: [number, number] = tier === "mobile" ? [1, 1.25] : [1, 1.75];

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 7.6], fov: 46, near: 0.1, far: 50 }}
      gl={{
        antialias: tier !== "mobile",
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        glRef.current = gl;
      }}
      style={{ pointerEvents: "none" }}
      className="h-full w-full pointer-events-none"
    >
      <ambientLight intensity={0.25} color="#222222" />
      <AtomicSystem tier={tier} pointerRef={pointerRef} />

      {tier !== "mobile" && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.72}
            luminanceSmoothing={0.35}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </Canvas>
  );
}
