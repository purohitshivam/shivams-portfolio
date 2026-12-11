"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  buildTravelCurve,
  getMilestoneWorldPosition,
  getMountainHeight,
} from "./terrainMath";
import { useExpeditionStore } from "@/store/expeditionStore";

interface MountaineerCharacterProps {
  characterWorldPosRef: React.MutableRefObject<THREE.Vector3>;
  plantingProgressRef: React.MutableRefObject<{
    milestoneId: string | null;
    progress: number;
  }>;
}

/**
 * Articulated adult-proportioned 3D mountaineer matching Reference Image 2 & 3:
 * - Orange technical alpine expedition jacket + charcoal forearms/trousers
 * - Slate-blue expedition backpack, climbing harness, boots, gloves, hood & goggles, ice axe
 * - Stride-matched terrain-aware walking/uphill/steep-climbing kinematics (zero sliding)
 * - Synchronized physical flag-planting ceremony with safe interruption & Skip support
 */
export function MountaineerCharacter({
  characterWorldPosRef,
  plantingProgressRef,
}: MountaineerCharacterProps) {
  const currentCampId = useExpeditionStore((s) => s.currentCampId);
  const targetCampId = useExpeditionStore((s) => s.targetCampId);
  const animState = useExpeditionStore((s) => s.animState);
  const animGeneration = useExpeditionStore((s) => s.animGeneration);
  const skipSignal = useExpeditionStore((s) => s.skipSignal);
  const plantedFlags = useExpeditionStore((s) => s.plantedFlags);
  const replayFlagForId = useExpeditionStore((s) => s.replayFlagForId);
  const reducedMotion = useExpeditionStore((s) => s.reducedMotion);

  const setAnimState = useExpeditionStore((s) => s.setAnimState);
  const completeClimbArrival = useExpeditionStore((s) => s.completeClimbArrival);
  const markFlagPlanted = useExpeditionStore((s) => s.markFlagPlanted);
  const finishSequenceAndOpenJournal = useExpeditionStore(
    (s) => s.finishSequenceAndOpenJournal
  );

  // Articulated limb refs
  const rootRef = useRef<THREE.Group>(null);
  const pelvisRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const leftHipRef = useRef<THREE.Group>(null);
  const leftKneeRef = useRef<THREE.Group>(null);
  const rightHipRef = useRef<THREE.Group>(null);
  const rightKneeRef = useRef<THREE.Group>(null);

  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);

  // Travel & animation state machine runtime refs (zero re-render per frame)
  const curveRef = useRef<THREE.CatmullRomCurve3 | null>(null);
  const curveLengthRef = useRef(0);
  const travelDistanceRef = useRef(0);
  const stridePhaseRef = useRef(0);
  const currentYawRef = useRef(Math.PI); // Facing the mountain initially
  const stageTimerRef = useRef(0);
  const activeGenRef = useRef(0);
  const activeTargetIdRef = useRef<string | null>(null);
  const needsFlagCeremonyRef = useRef(false);

  // Snap to initial base camp / current camp immediately on mount or Skip
  useEffect(() => {
    const startPos = getMilestoneWorldPosition(currentCampId, false);
    characterWorldPosRef.current.copy(startPos);
    if (rootRef.current) {
      rootRef.current.position.copy(startPos);
    }
    plantingProgressRef.current = { milestoneId: null, progress: 0 };
  }, [skipSignal]); // eslint-disable-line react-hooks/exhaustive-deps

  // Initialize new climb / ceremony whenever targetCampId or animGeneration changes
  useEffect(() => {
    activeGenRef.current = animGeneration;

    if (!targetCampId) {
      const pos = getMilestoneWorldPosition(currentCampId, false);
      characterWorldPosRef.current.copy(pos);
      if (rootRef.current) rootRef.current.position.copy(pos);
      curveRef.current = null;
      return;
    }

    const shouldPlant =
      !plantedFlags[targetCampId] || replayFlagForId === targetCampId;
    needsFlagCeremonyRef.current = shouldPlant;
    activeTargetIdRef.current = targetCampId;

    if (reducedMotion) {
      const dest = getMilestoneWorldPosition(targetCampId, false);
      characterWorldPosRef.current.copy(dest);
      if (rootRef.current) rootRef.current.position.copy(dest);
      plantingProgressRef.current = { milestoneId: targetCampId, progress: 1 };
      finishSequenceAndOpenJournal(targetCampId);
      return;
    }

    const fromId = currentCampId;
    const curve = buildTravelCurve(fromId, targetCampId);
    const len = curve.getLength();
    curveRef.current = curve;
    curveLengthRef.current = len;
    travelDistanceRef.current = 0;
    stageTimerRef.current = 0;
    plantingProgressRef.current = { milestoneId: targetCampId, progress: 0 };

    if (len < 0.25) {
      // Already at this camp (e.g. Replay Flag Ceremony)
      if (shouldPlant) {
        setAnimState("PREPARE_FLAG");
      } else {
        finishSequenceAndOpenJournal(targetCampId);
      }
    } else {
      setAnimState("TURN_TOWARDS_ROUTE");
    }
  }, [targetCampId, animGeneration]); // eslint-disable-line react-hooks/exhaustive-deps

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    if (!rootRef.current || !pelvisRef.current || !torsoRef.current || !headRef.current)
      return;

    const state = useExpeditionStore.getState();
    const phase = state.animState;
    const targetId = activeTargetIdRef.current;

    // 1. Movement & State Machine Progression
    let moveSpeed = 0;
    let localSlope = 0; // positive = uphill, negative = downhill
    let plantingPoseWeight = 0;
    let plungeOffset = 0;

    if (phase === "TURN_TOWARDS_ROUTE" && curveRef.current) {
      stageTimerRef.current += dt;
      const tangent = curveRef.current.getTangentAt(0.02);
      const desiredYaw = Math.atan2(tangent.x, tangent.z);
      currentYawRef.current = lerpAngle(currentYawRef.current, desiredYaw, dt * 8);
      if (stageTimerRef.current >= 0.28) {
        stageTimerRef.current = 0;
        setAnimState("WALK_OR_CLIMB");
      }
    } else if (
      (phase === "WALK_OR_CLIMB" || phase === "APPROACH_CAMP") &&
      curveRef.current &&
      targetId
    ) {
      const totalLen = Math.max(curveLengthRef.current, 0.01);
      // Pace climb cleanly: ~1.8s–3.4s depending on distance (cinematic, never tedious)
      const desiredDuration = THREE.MathUtils.clamp(totalLen * 0.28, 1.5, 3.2);
      const baseSpeed = totalLen / desiredDuration;
      const remaining = totalLen - travelDistanceRef.current;

      // Smooth arrival deceleration on last 12%
      const decel = remaining < 0.9 ? Math.max(0.35, remaining / 0.9) : 1.0;
      moveSpeed = baseSpeed * decel;
      travelDistanceRef.current = Math.min(
        totalLen,
        travelDistanceRef.current + moveSpeed * dt
      );

      const u = travelDistanceRef.current / totalLen;
      const pos = curveRef.current.getPointAt(u);
      const exactY = getMountainHeight(pos.x, pos.z);
      pos.y = exactY;

      const uNext = Math.min(1, u + 0.02);
      const nextPt = curveRef.current.getPointAt(uNext);
      const nextY = getMountainHeight(nextPt.x, nextPt.z);
      const horizDist = Math.hypot(nextPt.x - pos.x, nextPt.z - pos.z);
      localSlope = horizDist > 0.001 ? (nextY - exactY) / horizDist : 0;

      // Orient cleanly along movement heading
      if (horizDist > 0.001) {
        const desiredYaw = Math.atan2(nextPt.x - pos.x, nextPt.z - pos.z);
        currentYawRef.current = lerpAngle(currentYawRef.current, desiredYaw, dt * 10);
      }

      rootRef.current.position.copy(pos);
      characterWorldPosRef.current.copy(pos);

      // Stride phase strictly proportional to distance travelled (prevents foot sliding!)
      const strideLength = 0.62;
      stridePhaseRef.current += (moveSpeed * dt / strideLength) * Math.PI * 2;

      if (u > 0.88 && phase === "WALK_OR_CLIMB") {
        setAnimState("APPROACH_CAMP");
      }

      if (u >= 0.999) {
        stageTimerRef.current = 0;
        completeClimbArrival(targetId);
      }
    } else if (phase === "ARRIVE" && targetId) {
      stageTimerRef.current += dt;
      // Turn toward the camp's flag anchor point
      const campPos = getMilestoneWorldPosition(targetId, false);
      const flagPos = getMilestoneWorldPosition(targetId, true);
      const desiredYaw = Math.atan2(flagPos.x - campPos.x, flagPos.z - campPos.z);
      currentYawRef.current = lerpAngle(currentYawRef.current, desiredYaw, dt * 8);

      if (stageTimerRef.current >= 0.28) {
        stageTimerRef.current = 0;
        if (needsFlagCeremonyRef.current) {
          setAnimState("PREPARE_FLAG");
        } else {
          // Revisited camp: open journal directly
          finishSequenceAndOpenJournal(targetId);
        }
      }
    } else if (phase === "PREPARE_FLAG" && targetId) {
      stageTimerRef.current += dt;
      const p = THREE.MathUtils.clamp(stageTimerRef.current / 0.48, 0, 1);
      plantingPoseWeight = p;
      plantingProgressRef.current = {
        milestoneId: targetId,
        progress: p * 0.14,
      };
      if (p >= 1) {
        stageTimerRef.current = 0;
        setAnimState("PLANT_FLAG");
      }
    } else if (phase === "PLANT_FLAG" && targetId) {
      stageTimerRef.current += dt;
      const p = THREE.MathUtils.clamp(stageTimerRef.current / 0.65, 0, 1);
      plantingPoseWeight = 1;
      plungeOffset = p;
      plantingProgressRef.current = {
        milestoneId: targetId,
        progress: 0.14 + p * 0.42,
      };
      if (p >= 1) {
        stageTimerRef.current = 0;
        markFlagPlanted(targetId);
        setAnimState("UNFURL_FLAG");
      }
    } else if (phase === "UNFURL_FLAG" && targetId) {
      stageTimerRef.current += dt;
      const p = THREE.MathUtils.clamp(stageTimerRef.current / 0.65, 0, 1);
      plantingPoseWeight = 1 - p * 0.7;
      plungeOffset = 1;
      plantingProgressRef.current = {
        milestoneId: targetId,
        progress: 0.56 + p * 0.44,
      };
      if (p >= 1) {
        stageTimerRef.current = 0;
        setAnimState("REST");
      }
    } else if (phase === "REST" && targetId) {
      stageTimerRef.current += dt;
      if (stageTimerRef.current >= 0.35) {
        stageTimerRef.current = 0;
        finishSequenceAndOpenJournal(targetId);
      }
    }

    rootRef.current.rotation.y = currentYawRef.current;

    // 2. Skeletal / Articulated Joint Kinematics
    const isMoving = moveSpeed > 0.05;
    const steepness = THREE.MathUtils.clamp(localSlope, -0.8, 1.1);
    const isSteepClimb = isMoving && steepness > 0.42;
    const isDescending = isMoving && steepness < -0.15;

    // Breathing + stride vertical bounce
    const breath = Math.sin(t * 2.1) * 0.012;
    const stepBob = isMoving
      ? Math.abs(Math.sin(stridePhaseRef.current)) * (isSteepClimb ? 0.065 : 0.04)
      : 0;

    // Pelvis height & forward slope lean
    const targetPelvisY = 0.47 + stepBob + breath - plungeOffset * 0.06;
    pelvisRef.current.position.y = THREE.MathUtils.lerp(
      pelvisRef.current.position.y,
      targetPelvisY,
      dt * 14
    );

    const targetTorsoPitch = isMoving
      ? isSteepClimb
        ? 0.42
        : isDescending
        ? -0.12
        : 0.22
      : plantingPoseWeight > 0
      ? 0.14 + plungeOffset * 0.22
      : 0.04;

    torsoRef.current.rotation.x = THREE.MathUtils.lerp(
      torsoRef.current.rotation.x,
      targetTorsoPitch,
      dt * 10
    );

    // Subtle reflective head glance toward summit when idle/resting
    const targetHeadYaw = isMoving
      ? 0
      : plantingPoseWeight > 0
      ? -0.15
      : Math.sin(t * 0.55) * 0.28;
    const targetHeadPitch = isMoving ? -0.15 : -0.12 + Math.sin(t * 0.8) * 0.05;
    headRef.current.rotation.y = THREE.MathUtils.lerp(
      headRef.current.rotation.y,
      targetHeadYaw,
      dt * 5
    );
    headRef.current.rotation.x = THREE.MathUtils.lerp(
      headRef.current.rotation.x,
      targetHeadPitch,
      dt * 5
    );

    // Legs (hips & knees)
    if (leftHipRef.current && leftKneeRef.current && rightHipRef.current && rightKneeRef.current) {
      const s = stridePhaseRef.current;
      const swingAmp = isSteepClimb ? 0.72 : isDescending ? 0.38 : 0.54;
      const lHipTarget = isMoving ? Math.sin(s) * swingAmp : plungeOffset * 0.18;
      const rHipTarget = isMoving ? Math.sin(s + Math.PI) * swingAmp : -plungeOffset * 0.12;
      const lKneeTarget = isMoving
        ? Math.max(0.08, Math.sin(s - 0.8) * (isSteepClimb ? 0.95 : 0.65) + 0.25)
        : 0.06 + plungeOffset * 0.22;
      const rKneeTarget = isMoving
        ? Math.max(0.08, Math.sin(s + Math.PI - 0.8) * (isSteepClimb ? 0.95 : 0.65) + 0.25)
        : 0.06 + plungeOffset * 0.16;

      leftHipRef.current.rotation.x = THREE.MathUtils.lerp(leftHipRef.current.rotation.x, lHipTarget, dt * 14);
      rightHipRef.current.rotation.x = THREE.MathUtils.lerp(rightHipRef.current.rotation.x, rHipTarget, dt * 14);
      leftKneeRef.current.rotation.x = THREE.MathUtils.lerp(leftKneeRef.current.rotation.x, lKneeTarget, dt * 14);
      rightKneeRef.current.rotation.x = THREE.MathUtils.lerp(rightKneeRef.current.rotation.x, rKneeTarget, dt * 14);
    }

    // Arms (coordinated climb swing OR synchronized two-handed flag planting)
    if (
      leftShoulderRef.current &&
      leftElbowRef.current &&
      rightShoulderRef.current &&
      rightElbowRef.current
    ) {
      const s = stridePhaseRef.current;
      let lShTarget = 0.08;
      let lElTarget = -0.22;
      let rShTarget = 0.08;
      let rElTarget = -0.22;

      if (plantingPoseWeight > 0.02) {
        // Prepare -> raise flagpole -> plunge downward into snow
        const raise = -1.35 + plungeOffset * 0.85;
        rShTarget = THREE.MathUtils.lerp(0.08, raise, plantingPoseWeight);
        rElTarget = THREE.MathUtils.lerp(-0.22, -0.55 + plungeOffset * 0.25, plantingPoseWeight);
        lShTarget = THREE.MathUtils.lerp(0.08, -0.85 + plungeOffset * 0.55, plantingPoseWeight);
        lElTarget = THREE.MathUtils.lerp(-0.22, -0.6, plantingPoseWeight);
      } else if (isMoving) {
        const armAmp = isSteepClimb ? 0.78 : 0.48;
        lShTarget = Math.sin(s + Math.PI) * armAmp - (isSteepClimb ? 0.55 : 0.1);
        rShTarget = Math.sin(s) * armAmp - (isSteepClimb ? 0.55 : 0.1);
        lElTarget = isSteepClimb ? -0.95 : -0.42;
        rElTarget = isSteepClimb ? -0.95 : -0.38;
      }

      leftShoulderRef.current.rotation.x = THREE.MathUtils.lerp(leftShoulderRef.current.rotation.x, lShTarget, dt * 12);
      rightShoulderRef.current.rotation.x = THREE.MathUtils.lerp(rightShoulderRef.current.rotation.x, rShTarget, dt * 12);
      leftElbowRef.current.rotation.x = THREE.MathUtils.lerp(leftElbowRef.current.rotation.x, lElTarget, dt * 12);
      rightElbowRef.current.rotation.x = THREE.MathUtils.lerp(rightElbowRef.current.rotation.x, rElTarget, dt * 12);
    }
  });

  // Scale slightly above strict 1:18 so the mountaineer reads crisply against a 14-unit peak while preserving monumental mountain scale
  return (
    <group ref={rootRef} scale={[0.92, 0.92, 0.92]}>
      {/* Grounded snow contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[0.26, 16]} />
        <meshBasicMaterial color="#0A1218" transparent opacity={0.44} />
      </mesh>

      {/* Pelvis / Hip Root */}
      <group ref={pelvisRef} position={[0, 0.47, 0]}>
        {/* Climbing harness waist belt & hip gear loops */}
        <mesh castShadow>
          <boxGeometry args={[0.23, 0.11, 0.15]} />
          <meshStandardMaterial color="#1F2A33" roughness={0.85} />
        </mesh>

        {/* Torso + Jacket + Backpack + Head + Arms */}
        <group ref={torsoRef} position={[0, 0.06, 0]}>
          {/* Orange technical down expedition jacket */}
          <mesh position={[0, 0.19, 0]} castShadow>
            <capsuleGeometry args={[0.125, 0.18, 8, 12]} />
            <meshStandardMaterial color="#E66924" roughness={0.76} metalness={0.05} />
          </mesh>

          {/* Chest harness webbing straps */}
          <mesh position={[0, 0.2, 0.01]} castShadow>
            <boxGeometry args={[0.25, 0.045, 0.22]} />
            <meshStandardMaterial color="#1A242B" roughness={0.9} />
          </mesh>

          {/* Slate-Blue Technical Expedition Backpack (Reference Image 2) */}
          <group position={[0, 0.2, -0.16]}>
            <mesh castShadow>
              <boxGeometry args={[0.22, 0.34, 0.14]} />
              <meshStandardMaterial color="#274366" roughness={0.82} />
            </mesh>
            {/* Top sleeping-pad roll */}
            <mesh position={[0, 0.18, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.055, 0.055, 0.23, 10]} />
              <meshStandardMaterial color="#314F75" roughness={0.86} />
            </mesh>
            {/* Coiled climbing rope strapped to left side of pack */}
            <mesh position={[-0.12, -0.02, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
              <torusGeometry args={[0.075, 0.016, 8, 16]} />
              <meshStandardMaterial color="#9CAFB8" roughness={0.9} />
            </mesh>
          </group>

          {/* Hooded Head + Alpine Goggles */}
          <group ref={headRef} position={[0, 0.42, 0.01]}>
            {/* Insulated hood */}
            <mesh castShadow>
              <sphereGeometry args={[0.105, 14, 12]} />
              <meshStandardMaterial color="#3A454C" roughness={0.84} />
            </mesh>
            {/* Orange fur/collar trim */}
            <mesh position={[0, -0.04, 0.03]} castShadow>
              <torusGeometry args={[0.085, 0.028, 8, 14]} />
              <meshStandardMaterial color="#E66924" roughness={0.8} />
            </mesh>
            {/* Ski / Alpine Goggles */}
            <mesh position={[0, 0.015, 0.088]}>
              <boxGeometry args={[0.11, 0.048, 0.035]} />
              <meshStandardMaterial color="#162936" metalness={0.6} roughness={0.22} />
            </mesh>
          </group>

          {/* Left Arm + Ice Axe */}
          <group ref={leftShoulderRef} position={[-0.165, 0.31, 0]}>
            {/* Upper arm — Orange shell */}
            <mesh position={[0, -0.1, 0]} castShadow>
              <capsuleGeometry args={[0.045, 0.13, 6, 8]} />
              <meshStandardMaterial color="#E66924" roughness={0.78} />
            </mesh>
            {/* Forearm — Charcoal reinforcement */}
            <group ref={leftElbowRef} position={[0, -0.2, 0]}>
              <mesh position={[0, -0.09, 0]} castShadow>
                <capsuleGeometry args={[0.038, 0.12, 6, 8]} />
                <meshStandardMaterial color="#27323B" roughness={0.84} />
              </mesh>
              {/* Gloved hand */}
              <mesh position={[0, -0.19, 0]} castShadow>
                <sphereGeometry args={[0.038, 8, 8]} />
                <meshStandardMaterial color="#18222A" roughness={0.85} />
              </mesh>
              {/* Technical Ice Axe */}
              <group position={[0, -0.2, 0.04]} rotation={[0.45, 0, 0]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.011, 0.011, 0.44, 6]} />
                  <meshStandardMaterial color="#8A9CA6" metalness={0.65} roughness={0.35} />
                </mesh>
                <mesh position={[0, 0.21, 0.055]} rotation={[0.3, 0, 0]} castShadow>
                  <boxGeometry args={[0.016, 0.024, 0.16]} />
                  <meshStandardMaterial color="#D6DFE4" metalness={0.78} roughness={0.28} />
                </mesh>
              </group>
            </group>
          </group>

          {/* Right Arm (Flag Planting Hand) */}
          <group ref={rightShoulderRef} position={[0.165, 0.31, 0]}>
            <mesh position={[0, -0.1, 0]} castShadow>
              <capsuleGeometry args={[0.045, 0.13, 6, 8]} />
              <meshStandardMaterial color="#E66924" roughness={0.78} />
            </mesh>
            <group ref={rightElbowRef} position={[0, -0.2, 0]}>
              <mesh position={[0, -0.09, 0]} castShadow>
                <capsuleGeometry args={[0.038, 0.12, 6, 8]} />
                <meshStandardMaterial color="#27323B" roughness={0.84} />
              </mesh>
              <mesh position={[0, -0.19, 0]} castShadow>
                <sphereGeometry args={[0.038, 8, 8]} />
                <meshStandardMaterial color="#18222A" roughness={0.85} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Left Leg */}
        <group ref={leftHipRef} position={[-0.075, -0.04, 0]}>
          <mesh position={[0, -0.11, 0]} castShadow>
            <capsuleGeometry args={[0.056, 0.14, 6, 10]} />
            <meshStandardMaterial color="#25313A" roughness={0.86} />
          </mesh>
          <group ref={leftKneeRef} position={[0, -0.22, 0]}>
            {/* Lower leg & expedition gaiter */}
            <mesh position={[0, -0.11, 0]} castShadow>
              <capsuleGeometry args={[0.046, 0.14, 6, 10]} />
              <meshStandardMaterial color="#D9A02B" roughness={0.82} />
            </mesh>
            {/* Mountaineering boot */}
            <mesh position={[0, -0.22, 0.035]} castShadow>
              <boxGeometry args={[0.085, 0.075, 0.165]} />
              <meshStandardMaterial color="#141C22" roughness={0.88} />
            </mesh>
          </group>
        </group>

        {/* Right Leg */}
        <group ref={rightHipRef} position={[0.075, -0.04, 0]}>
          <mesh position={[0, -0.11, 0]} castShadow>
            <capsuleGeometry args={[0.056, 0.14, 6, 10]} />
            <meshStandardMaterial color="#25313A" roughness={0.86} />
          </mesh>
          <group ref={rightKneeRef} position={[0, -0.22, 0]}>
            <mesh position={[0, -0.11, 0]} castShadow>
              <capsuleGeometry args={[0.046, 0.14, 6, 10]} />
              <meshStandardMaterial color="#D9A02B" roughness={0.82} />
            </mesh>
            <mesh position={[0, -0.22, 0.035]} castShadow>
              <boxGeometry args={[0.085, 0.075, 0.165]} />
              <meshStandardMaterial color="#141C22" roughness={0.88} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * Math.min(1, t);
}
