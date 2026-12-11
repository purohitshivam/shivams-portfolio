"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { getRouteSplinePoints } from "./terrainMath";
import { useExpeditionStore } from "@/store/expeditionStore";

interface SingleRouteLineProps {
  route: "professional" | "personal";
}

function SingleRouteLine({ route }: SingleRouteLineProps) {
  const mode = useExpeditionStore((s) => s.mode);
  const hoveredFace = useExpeditionStore((s) => s.hoveredFace);
  const reducedMotion = useExpeditionStore((s) => s.reducedMotion);

  const mainLineRef = useRef<THREE.Line | null>(null);
  const tailLineRef = useRef<THREE.Line | null>(null);
  const drawProgress = useRef(0);

  const { mainGeo, tailGeo, mainMat, tailMat, totalPoints } = useMemo(() => {
    const exploredPts = getRouteSplinePoints(route, false);
    const fullPts = getRouteSplinePoints(route, true);
    const tailPts = fullPts.slice(Math.max(0, exploredPts.length - 4));

    const mGeo = new THREE.BufferGeometry().setFromPoints(exploredPts);
    const tGeo = new THREE.BufferGeometry().setFromPoints(tailPts);

    const color = route === "professional" ? "#FF843B" : "#B5CBD6";
    const mMat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0,
      depthTest: true,
    });
    const tMat = new THREE.LineDashedMaterial({
      color: "#EAE6DC",
      dashSize: 0.22,
      gapSize: 0.24,
      transparent: true,
      opacity: 0,
    });

    return {
      mainGeo: mGeo,
      tailGeo: tGeo,
      mainMat: mMat,
      tailMat: tMat,
      totalPoints: exploredPts.length,
    };
  }, [route]);

  const mainLine = useMemo(() => new THREE.Line(mainGeo, mainMat), [mainGeo, mainMat]);
  const tailLine = useMemo(() => {
    const line = new THREE.Line(tailGeo, tailMat);
    line.computeLineDistances();
    return line;
  }, [tailGeo, tailMat]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const isActive = mode === route;
    const isHovered = mode === "landing" && hoveredFace === route;
    const isOtherRoute =
      (mode === "professional" || mode === "personal") && mode !== route;

    const targetProgress = isActive
      ? 1.0
      : isHovered
      ? 0.85
      : mode === "summit"
      ? 1.0
      : 0.0;

    const targetOpacity = isActive
      ? 0.92
      : isHovered
      ? 0.45
      : mode === "summit"
      ? 0.42
      : isOtherRoute
      ? 0.14
      : 0.0;

    const targetTailOpacity = isActive || mode === "summit" ? 0.48 : 0.0;

    if (reducedMotion) {
      drawProgress.current = targetProgress;
      mainMat.opacity = targetOpacity;
      tailMat.opacity = targetTailOpacity;
    } else {
      const speed = targetProgress > drawProgress.current ? 1.35 : 2.6;
      drawProgress.current = THREE.MathUtils.lerp(
        drawProgress.current,
        targetProgress,
        dt * speed
      );
      mainMat.opacity = THREE.MathUtils.lerp(mainMat.opacity, targetOpacity, dt * 4.5);
      tailMat.opacity = THREE.MathUtils.lerp(tailMat.opacity, targetTailOpacity, dt * 3.5);
    }

    const visibleCount = Math.max(2, Math.floor(drawProgress.current * totalPoints));
    mainGeo.setDrawRange(0, visibleCount);

    if (mainLineRef.current) {
      mainLineRef.current.visible = mainMat.opacity > 0.01;
    }
    if (tailLineRef.current) {
      tailLineRef.current.visible = tailMat.opacity > 0.01;
    }
  });

  return (
    <group>
      <primitive ref={mainLineRef} object={mainLine} />
      <primitive ref={tailLineRef} object={tailLine} />
    </group>
  );
}

export function ClimbingRoutes() {
  return (
    <group>
      <SingleRouteLine route="professional" />
      <SingleRouteLine route="personal" />
    </group>
  );
}
