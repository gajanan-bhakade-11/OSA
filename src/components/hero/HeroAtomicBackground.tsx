"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { ViewportTier } from "./AtomicOrbitalScene";

const AtomicOrbitalScene = dynamic(
  () => import("./AtomicOrbitalScene").then((mod) => mod.AtomicOrbitalScene),
  { ssr: false }
);

/**
 * Lightweight static CSS/SVG fallback used when WebGL is unavailable or reduced motion is requested.
 */
function StaticAtomicFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center lg:justify-end lg:pr-[8%]"
    >
      <div className="relative h-[420px] w-[420px] sm:h-[540px] sm:w-[540px] opacity-40">
        <div className="absolute inset-[38%] rounded-full bg-radial from-[#FFC18A]/50 via-[#FF7043]/25 to-transparent blur-2xl" />
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
          <ellipse
            cx="200"
            cy="200"
            rx="165"
            ry="66"
            transform="rotate(-24 200 200)"
            stroke="#FF7043"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="172"
            ry="70"
            transform="rotate(28 200 200)"
            stroke="#FF9B54"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="150"
            ry="58"
            transform="rotate(72 200 200)"
            stroke="#FFC18A"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle cx="200" cy="200" r="14" fill="#FF7043" fillOpacity="0.55" />
          <circle cx="200" cy="200" r="6" fill="#FFC18A" fillOpacity="0.9" />
        </svg>
      </div>
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroAtomicBackground() {
  const [tier, setTier] = useState<ViewportTier | null>(null);
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !checkWebGLSupport()) {
      setCanRenderWebGL(false);
      setTier("desktop");
      return;
    }

    const updateTier = () => {
      const w = window.innerWidth;
      if (w < 768) setTier("mobile");
      else if (w < 1024) setTier("tablet");
      else setTier("desktop");
    };

    updateTier();
    setCanRenderWebGL(true);

    window.addEventListener("resize", updateTier, { passive: true });
    return () => window.removeEventListener("resize", updateTier);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
    >
      {tier && canRenderWebGL ? (
        <WebGLErrorBoundary fallback={<StaticAtomicFallback />}>
          <div className="h-full w-full opacity-60 sm:opacity-85">
            <AtomicOrbitalScene tier={tier} />
          </div>
        </WebGLErrorBoundary>
      ) : (
        <StaticAtomicFallback />
      )}

      {/* Subtle left-side charcoal vignette so hero headline & buttons stay crisp */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101114]/80 via-[#101114]/25 to-transparent lg:w-[58%]" />
      {/* Soft bottom fade blending seamlessly into the Trust Strip */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161719] to-transparent" />
    </div>
  );
}
