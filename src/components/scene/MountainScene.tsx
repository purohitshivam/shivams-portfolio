"use client";

import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { MountainTerrain } from "./MountainTerrain";
import { SunriseLighting } from "./SunriseLighting";
import { AtmosphericEnvironment } from "./AtmosphericEnvironment";
import { CloudSystem } from "./CloudSystem";
import { SharedBaseCamp } from "./SharedBaseCamp";
import { ClimbingRoutes } from "./ClimbingRoutes";
import { SharedSummit } from "./SharedSummit";
import { MilestoneHotspots } from "./MilestoneHotspots";
import { CameraController } from "./CameraController";
import { MountaineerCharacter } from "./MountaineerCharacter";
import { FlagSystem } from "./FlagSystem";
import { MountainFallback } from "./MountainFallback";
import { useExpeditionStore } from "@/store/expeditionStore";
import type { AnyMilestone } from "@/content/types";

interface SceneErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  { hasError: boolean }
> {
  constructor(props: SceneErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SceneReadySignal() {
  const setSceneReady = useExpeditionStore((s) => s.setSceneReady);
  const { gl } = useThree();

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;
    const id = requestAnimationFrame(() => setSceneReady(true));
    return () => cancelAnimationFrame(id);
  }, [gl, setSceneReady]);

  return null;
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

interface MountainSceneProps {
  onSelectMilestone: (milestone: AnyMilestone) => void;
}

export function MountainScene({ onSelectMilestone }: MountainSceneProps) {
  const forceFallback = useExpeditionStore((s) => s.forceFallback);
  const webglSupported = useExpeditionStore((s) => s.webglSupported);
  const setWebglSupported = useExpeditionStore((s) => s.setWebglSupported);
  const sceneReady = useExpeditionStore((s) => s.sceneReady);
  const setReducedMotion = useExpeditionStore((s) => s.setReducedMotion);

  const [isMobile, setIsMobile] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const characterWorldPosRef = useRef(new THREE.Vector3(0, 1.5, 9.0));
  const plantingProgressRef = useRef<{
    milestoneId: string | null;
    progress: number;
  }>({ milestoneId: null, progress: 0 });

  useEffect(() => {
    const supported = detectWebGLSupport();
    setWebglSupported(supported);

    const mqMobile = window.matchMedia("(max-width: 768px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    setIsMobile(mqMobile.matches);
    setReducedMotion(mqReduced.matches);

    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onReduced = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    mqMobile.addEventListener("change", onMobile);
    mqReduced.addEventListener("change", onReduced);
    return () => {
      mqMobile.removeEventListener("change", onMobile);
      mqReduced.removeEventListener("change", onReduced);
    };
  }, [setWebglSupported, setReducedMotion]);

  if (!webglSupported || forceFallback || contextLost) {
    return (
      <MountainFallback
        onSelectMilestone={onSelectMilestone}
        reason={!webglSupported || contextLost ? "webgl-unavailable" : "lite-mode"}
      />
    );
  }

  return (
    <div className="mountain-canvas-cursor relative h-full w-full overflow-hidden bg-deep-alpine">
      {/* Immediate progressive photorealistic poster while WebGL initializes — zero blank screen */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-700 ${
          sceneReady ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <Image
          src="/images/mountain-fallback.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <SceneErrorBoundary
        fallback={
          <MountainFallback
            onSelectMilestone={onSelectMilestone}
            reason="webgl-unavailable"
          />
        }
      >
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 7.2, 23.2], fov: 38, near: 0.2, far: 160 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: false,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener("webglcontextlost", handleLost, false);
          }}
        >
          <Suspense fallback={null}>
            <SceneReadySignal />
            <AtmosphericEnvironment />
            <SunriseLighting />
            <MountainTerrain detailLevel={isMobile ? "medium" : "high"} />
            <CloudSystem reduced={isMobile} />
            <SharedBaseCamp />
            <ClimbingRoutes />
            <SharedSummit />
            <MountaineerCharacter
              characterWorldPosRef={characterWorldPosRef}
              plantingProgressRef={plantingProgressRef}
            />
            <FlagSystem plantingProgressRef={plantingProgressRef} />
            <MilestoneHotspots onSelectMilestone={onSelectMilestone} />
            <CameraController characterWorldPosRef={characterWorldPosRef} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
