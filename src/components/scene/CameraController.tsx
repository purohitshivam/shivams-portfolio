"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useExpeditionStore } from "@/store/expeditionStore";
import { getMilestoneById } from "@/content/milestones";
import { SUMMIT_CONTENT } from "@/content/summit";

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

// Carefully composed, constrained cinematic camera positions
const CAMERA_PRESETS: Record<string, CameraPreset> = {
  landing: {
    position: [0.0, 7.2, 23.2],
    target: [0.0, 6.2, -0.5],
  },
  landingMobile: {
    position: [0.0, 7.6, 27.5],
    target: [0.0, 6.2, -0.5],
  },
  professional: {
    position: [-11.8, 9.2, 16.2],
    target: [-3.4, 6.4, 2.5],
  },
  personal: {
    position: [11.8, 9.2, 16.2],
    target: [3.4, 6.4, 2.5],
  },
  basecamp: {
    position: [0.6, 4.4, 15.6],
    target: [0.0, 2.0, 8.2],
  },
  summit: {
    position: SUMMIT_CONTENT.coords.cameraPosition,
    target: SUMMIT_CONTENT.coords.cameraTarget,
  },
};

interface CameraControllerProps {
  characterWorldPosRef: React.MutableRefObject<THREE.Vector3>;
}

export function CameraController({ characterWorldPosRef }: CameraControllerProps) {
  const { camera, size } = useThree();
  const mode = useExpeditionStore((s) => s.mode);
  const activeMilestoneId = useExpeditionStore((s) => s.activeMilestoneId);
  const journalOpen = useExpeditionStore((s) => s.journalOpen);
  const animState = useExpeditionStore((s) => s.animState);
  const hoveredFace = useExpeditionStore((s) => s.hoveredFace);
  const reducedMotion = useExpeditionStore((s) => s.reducedMotion);

  const lookTargetRef = useRef(new THREE.Vector3(0, 6.2, -0.5));
  const tweenRef = useRef<gsap.core.Timeline | null>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const isCompact = size.width < 768;

  // Subtle constrained mouse parallax only on landing desktop
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointerOffset.current.x = (e.clientX / window.innerWidth - 0.5) * 0.7;
      pointerOffset.current.y = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Transition camera smoothly when state/route/milestone/journal changes
  useEffect(() => {
    const isClimbing =
      animState === "WALK_OR_CLIMB" ||
      animState === "TURN_TOWARDS_ROUTE" ||
      animState === "APPROACH_CAMP";

    // While actively climbing, useFrame smoothly tracks the mountaineer
    if (isClimbing && !reducedMotion) {
      tweenRef.current?.kill();
      return;
    }

    let nextPos: [number, number, number];
    let nextTarget: [number, number, number];

    if (activeMilestoneId) {
      const m = getMilestoneById(activeMilestoneId);
      if (m) {
        if (journalOpen && !isCompact) {
          nextPos = m.coords.journalCameraPosition;
          nextTarget = m.coords.journalCameraTarget;
        } else {
          nextPos = m.coords.cameraPosition;
          nextTarget = m.coords.cameraTarget;
        }
      } else {
        nextPos = CAMERA_PRESETS.landing.position;
        nextTarget = CAMERA_PRESETS.landing.target;
      }
    } else if (mode === "landing") {
      const preset = isCompact
        ? CAMERA_PRESETS.landingMobile
        : CAMERA_PRESETS.landing;
      nextPos = preset.position;
      nextTarget = preset.target;
    } else {
      const preset = CAMERA_PRESETS[mode] ?? CAMERA_PRESETS.landing;
      nextPos = isCompact
        ? [preset.position[0] * 1.1, preset.position[1] + 0.6, preset.position[2] + 3.8]
        : preset.position;
      nextTarget = preset.target;
    }

    tweenRef.current?.kill();

    const duration = reducedMotion ? 0.01 : 1.45;
    const tl = gsap.timeline();
    tl.to(
      camera.position,
      {
        x: nextPos[0],
        y: nextPos[1],
        z: nextPos[2],
        duration,
        ease: "power3.inOut",
      },
      0
    );
    tl.to(
      lookTargetRef.current,
      {
        x: nextTarget[0],
        y: nextTarget[1],
        z: nextTarget[2],
        duration,
        ease: "power3.inOut",
      },
      0
    );
    tweenRef.current = tl;

    return () => {
      tl.kill();
    };
  }, [mode, activeMilestoneId, journalOpen, animState, isCompact, reducedMotion, camera]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const isClimbing =
      animState === "WALK_OR_CLIMB" ||
      animState === "TURN_TOWARDS_ROUTE" ||
      animState === "APPROACH_CAMP";

    if (isClimbing && !reducedMotion) {
      const cPos = characterWorldPosRef.current;
      const sideSign = cPos.x < -0.2 ? -1 : cPos.x > 0.2 ? 1 : -0.4;
      const desiredPos = new THREE.Vector3(
        cPos.x + sideSign * 3.6,
        cPos.y + 2.35,
        cPos.z + 5.6
      );
      const desiredTarget = new THREE.Vector3(cPos.x, cPos.y + 0.75, cPos.z);

      camera.position.lerp(desiredPos, dt * 2.6);
      lookTargetRef.current.lerp(desiredTarget, dt * 3.4);
      camera.lookAt(lookTargetRef.current);
      return;
    }

    // Subtle hover framing bias on landing landscape
    if (mode === "landing" && !isCompact && !reducedMotion) {
      const hoverBiasX =
        hoveredFace === "professional" ? -0.95 : hoveredFace === "personal" ? 0.95 : 0;
      const targetLookX = hoverBiasX + pointerOffset.current.x * 0.45;
      const targetLookY = 6.2 - pointerOffset.current.y * 0.35;

      lookTargetRef.current.x = THREE.MathUtils.lerp(
        lookTargetRef.current.x,
        targetLookX,
        dt * 2.4
      );
      lookTargetRef.current.y = THREE.MathUtils.lerp(
        lookTargetRef.current.y,
        targetLookY,
        dt * 2.4
      );
    }

    camera.lookAt(lookTargetRef.current);
  });

  return null;
}
