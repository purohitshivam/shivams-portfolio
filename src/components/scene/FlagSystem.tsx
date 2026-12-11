"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { ALL_MILESTONES } from "@/content/milestones";
import type { AnyMilestone } from "@/content/types";
import { getMilestoneWorldPosition } from "./terrainMath";
import { getFlagTexture } from "./flagTextures";
import { useExpeditionStore } from "@/store/expeditionStore";

interface SingleFlagProps {
  milestone: AnyMilestone;
  plantingProgress: number; // 0 = hidden, 0..0.5 = pole plunging into snow, 0.5..1.0 = cloth unfurling
}

function SingleExpeditionFlag({ milestone, plantingProgress }: SingleFlagProps) {
  const reducedMotion = useExpeditionStore((s) => s.reducedMotion);
  const clothMeshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const worldPos = useMemo(
    () => getMilestoneWorldPosition(milestone.id, true),
    [milestone.id]
  );

  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    return getFlagTexture(milestone.flag);
  }, [milestone.flag]);

  // Subdivided flag cloth geometry anchored at hoist (x = 0 .. width) for realistic wind wave
  const clothGeo = useMemo(() => {
    const width = 0.92;
    const height = 0.56;
    const geo = new THREE.PlaneGeometry(width, height, 18, 8);
    // Shift geometry so x = 0 attaches directly to the flagpole
    geo.translate(width / 2, 0, 0);
    return geo;
  }, []);

  const basePositions = useMemo(() => {
    const arr = clothGeo.attributes.position.array as Float32Array;
    return new Float32Array(arr);
  }, [clothGeo]);

  // Orient West-face flags gently eastward/forward and East-face flags gently westward/forward for silhouette clarity
  const flagYaw = milestone.route === "personal" ? -0.35 : 0.35;

  useFrame(({ clock }) => {
    if (!clothMeshRef.current || !groupRef.current) return;

    // 1. Pole planting plunge height (drops from +0.85m into the snow during 0..0.5)
    const polePhase = THREE.MathUtils.clamp(plantingProgress / 0.5, 0, 1);
    const easedPole = 1 - Math.pow(1 - polePhase, 3);
    const verticalDrop = (1 - easedPole) * 0.72;
    groupRef.current.position.set(worldPos.x, worldPos.y + verticalDrop, worldPos.z);

    // 2. Cloth unfurl scale during 0.45..1.0
    const unfurlPhase = THREE.MathUtils.clamp((plantingProgress - 0.45) / 0.55, 0, 1);
    const easedUnfurl = 1 - Math.pow(1 - unfurlPhase, 2.2);
    clothMeshRef.current.scale.set(Math.max(0.06, easedUnfurl), 1, 1);

    // 3. Organic alpine wind wave across cloth vertices (stronger toward free fly edge)
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    const posAttr = clothGeo.attributes.position as THREE.BufferAttribute;
    const count = posAttr.count;
    const phaseOffset = milestone.coords.x * 0.7 + milestone.coords.z * 0.4;

    for (let i = 0; i < count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const distFromPole = bx / 0.92; // 0 at pole, 1 at trailing edge

      const primaryWave = Math.sin(distFromPole * 5.8 - t * 4.4 + phaseOffset) * 0.085;
      const secondaryFlutter =
        Math.sin(distFromPole * 11.5 - t * 7.6 + by * 4.0 + phaseOffset) * 0.028;
      const droop = -distFromPole * distFromPole * 0.035;

      const zDisp = (primaryWave + secondaryFlutter) * Math.pow(distFromPole, 1.15);
      posAttr.setXYZ(i, bx, by + droop, zDisp);
    }

    posAttr.needsUpdate = true;
    clothGeo.computeVertexNormals();
  });

  if (plantingProgress <= 0.01) return null;

  return (
    <group ref={groupRef} position={[worldPos.x, worldPos.y, worldPos.z]} rotation={[0, flagYaw, 0]}>
      {/* Ground snow anchor contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.18, 16]} />
        <meshBasicMaterial color="#0A1218" transparent opacity={0.42} />
      </mesh>

      {/* Snow base mound where flagpole is driven into the ground */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.13, 0.09, 10]} />
        <meshStandardMaterial color="#E6E3DC" roughness={0.92} />
      </mesh>

      {/* Tapered expedition flagpole (driven below y=0 slightly so it never floats on slopes) */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.026, 1.56, 10]} />
        <meshStandardMaterial color="#25333D" metalness={0.55} roughness={0.38} />
      </mesh>

      {/* Subtle Sunrise Amber / Brass pole finial */}
      <mesh position={[0, 1.52, 0]} castShadow>
        <sphereGeometry args={[0.036, 12, 12]} />
        <meshStandardMaterial color="#FFB647" metalness={0.65} roughness={0.3} />
      </mesh>

      {/* Wind-animated flag cloth */}
      <mesh
        ref={clothMeshRef}
        geometry={clothGeo}
        position={[0.02, 1.18, 0]}
        castShadow
      >
        <meshStandardMaterial
          map={texture}
          side={THREE.DoubleSide}
          roughness={0.78}
          metalness={0.04}
        />
      </mesh>
    </group>
  );
}

interface FlagSystemProps {
  plantingProgressRef: React.MutableRefObject<{
    milestoneId: string | null;
    progress: number;
  }>;
}

export function FlagSystem({ plantingProgressRef }: FlagSystemProps) {
  const plantedFlags = useExpeditionStore((s) => s.plantedFlags);
  const activeMilestoneId = useExpeditionStore((s) => s.activeMilestoneId);
  const animState = useExpeditionStore((s) => s.animState);
  const replayFlagForId = useExpeditionStore((s) => s.replayFlagForId);

  return (
    <group>
      {ALL_MILESTONES.map((milestone) => {
        const isCurrentlyPlanting =
          (animState === "PREPARE_FLAG" ||
            animState === "PLANT_FLAG" ||
            animState === "UNFURL_FLAG") &&
          activeMilestoneId === milestone.id;

        const isPlanted = Boolean(plantedFlags[milestone.id]);
        const isReplaying = replayFlagForId === milestone.id;

        if (!isPlanted && !isCurrentlyPlanting) return null;

        return (
          <AnimatedFlagWrapper
            key={milestone.id}
            milestone={milestone}
            isCurrentlyPlanting={isCurrentlyPlanting}
            isPlanted={isPlanted && !isReplaying}
            plantingProgressRef={plantingProgressRef}
          />
        );
      })}
    </group>
  );
}

function AnimatedFlagWrapper({
  milestone,
  isCurrentlyPlanting,
  isPlanted,
  plantingProgressRef,
}: {
  milestone: AnyMilestone;
  isCurrentlyPlanting: boolean;
  isPlanted: boolean;
  plantingProgressRef: React.MutableRefObject<{
    milestoneId: string | null;
    progress: number;
  }>;
}) {
  const progressRef = useRef(isPlanted ? 1 : 0);

  // Sync live progress inside animation frame without triggering React re-renders
  const clothContainerRef = useRef<THREE.Group>(null);
  const clothMeshRef = useRef<THREE.Mesh>(null);
  const poleGroupRef = useRef<THREE.Group>(null);
  const reducedMotion = useExpeditionStore((s) => s.reducedMotion);

  const worldPos = useMemo(
    () => getMilestoneWorldPosition(milestone.id, true),
    [milestone.id]
  );

  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    return getFlagTexture(milestone.flag);
  }, [milestone.flag]);

  const clothGeo = useMemo(() => {
    const width = 0.92;
    const height = 0.56;
    const geo = new THREE.PlaneGeometry(width, height, 18, 8);
    geo.translate(width / 2, 0, 0);
    return geo;
  }, []);

  const basePositions = useMemo(
    () => new Float32Array(clothGeo.attributes.position.array as Float32Array),
    [clothGeo]
  );

  const flagYaw = milestone.route === "personal" ? -0.35 : 0.35;

  useFrame(({ clock }) => {
    const p = isCurrentlyPlanting
      ? plantingProgressRef.current.milestoneId === milestone.id
        ? plantingProgressRef.current.progress
        : 0
      : isPlanted
      ? 1
      : 0;

    progressRef.current = p;

    if (!poleGroupRef.current || !clothMeshRef.current || !clothContainerRef.current)
      return;

    clothContainerRef.current.visible = p > 0.02;
    if (p <= 0.02) return;

    const polePhase = THREE.MathUtils.clamp(p / 0.5, 0, 1);
    const easedPole = 1 - Math.pow(1 - polePhase, 3);
    const verticalDrop = (1 - easedPole) * 0.78;
    poleGroupRef.current.position.set(worldPos.x, worldPos.y + verticalDrop, worldPos.z);

    const unfurlPhase = THREE.MathUtils.clamp((p - 0.42) / 0.58, 0, 1);
    const easedUnfurl = 1 - Math.pow(1 - unfurlPhase, 2.2);
    clothMeshRef.current.scale.set(Math.max(0.05, easedUnfurl), 1, 1);

    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    const posAttr = clothGeo.attributes.position as THREE.BufferAttribute;
    const count = posAttr.count;
    const phaseOffset = milestone.coords.x * 0.7 + milestone.coords.z * 0.4;

    for (let i = 0; i < count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const distFromPole = bx / 0.92;

      const primaryWave = Math.sin(distFromPole * 5.8 - t * 4.4 + phaseOffset) * 0.085;
      const secondaryFlutter =
        Math.sin(distFromPole * 11.5 - t * 7.6 + by * 4.0 + phaseOffset) * 0.028;
      const droop = -distFromPole * distFromPole * 0.035;

      const zDisp = (primaryWave + secondaryFlutter) * Math.pow(distFromPole, 1.15);
      posAttr.setXYZ(i, bx, by + droop, zDisp);
    }

    posAttr.needsUpdate = true;
    clothGeo.computeVertexNormals();
  });

  return (
    <group ref={clothContainerRef}>
      <group
        ref={poleGroupRef}
        position={[worldPos.x, worldPos.y, worldPos.z]}
        rotation={[0, flagYaw, 0]}
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <circleGeometry args={[0.18, 16]} />
          <meshBasicMaterial color="#0A1218" transparent opacity={0.42} />
        </mesh>

        <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
          <coneGeometry args={[0.13, 0.09, 10]} />
          <meshStandardMaterial color="#E6E3DC" roughness={0.92} />
        </mesh>

        <mesh position={[0, 0.72, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.026, 1.56, 10]} />
          <meshStandardMaterial color="#25333D" metalness={0.55} roughness={0.38} />
        </mesh>

        <mesh position={[0, 1.52, 0]} castShadow>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshStandardMaterial color="#FFB647" metalness={0.65} roughness={0.3} />
        </mesh>

        <mesh
          ref={clothMeshRef}
          geometry={clothGeo}
          position={[0.02, 1.18, 0]}
          castShadow
        >
          <meshStandardMaterial
            map={texture}
            side={THREE.DoubleSide}
            roughness={0.78}
            metalness={0.04}
          />
        </mesh>
      </group>
    </group>
  );
}

// Keep unused export referenced cleanly if needed externally
export { SingleExpeditionFlag };
