"use client";

import { useMemo } from "react";
import { getMountainHeight } from "./terrainMath";
import { BASE_CAMP } from "@/content/milestones";

/**
 * Shared Base Camp physical outpost at the lower central glacial spur.
 * Features a low-profile alpine dome expedition tent, anchor stakes, and stone cairn.
 */
export function SharedBaseCamp() {
  const position = useMemo<[number, number, number]>(() => {
    const x = BASE_CAMP.coords.x - 0.85;
    const z = BASE_CAMP.coords.z + 0.25;
    return [x, getMountainHeight(x, z), z];
  }, []);

  const cairnPos = useMemo<[number, number, number]>(() => {
    const x = BASE_CAMP.coords.x + 0.55;
    const z = BASE_CAMP.coords.z + 0.45;
    return [x, getMountainHeight(x, z), z];
  }, []);

  return (
    <group>
      {/* Alpine geodesic dome expedition tent */}
      <group position={position} rotation={[0, 0.35, 0]}>
        {/* Ground footprint contact shadow */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
          <circleGeometry args={[0.56, 20]} />
          <meshBasicMaterial color="#0A1218" transparent opacity={0.35} />
        </mesh>

        {/* Main tent shell — Summit Orange expedition ripstop fabric */}
        <mesh position={[0, 0.14, 0]} scale={[1.15, 0.72, 0.85]} castShadow receiveShadow>
          <sphereGeometry args={[0.36, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color="#E06422" roughness={0.78} metalness={0.05} />
        </mesh>

        {/* Dark vestibule & charcoal tent fly rim */}
        <mesh position={[0, 0.05, 0.24]} rotation={[0.25, 0, 0]} castShadow>
          <boxGeometry args={[0.28, 0.22, 0.18]} />
          <meshStandardMaterial color="#182B36" roughness={0.85} />
        </mesh>

        {/* Warm interior lantern glow peeking from vestibule */}
        <pointLight
          position={[0, 0.22, 0.12]}
          color="#FFB647"
          intensity={1.6}
          distance={3.2}
          decay={2}
        />
      </group>

      {/* Stacked alpine trail cairn marking the shared starting point of both routes */}
      <group position={cairnPos}>
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial color="#3B4D59" roughness={0.95} />
        </mesh>
        <mesh position={[0.02, 0.18, -0.01]} castShadow>
          <dodecahedronGeometry args={[0.095, 0]} />
          <meshStandardMaterial color="#4C5F6B" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.27, 0]} castShadow>
          <dodecahedronGeometry args={[0.06, 0]} />
          <meshStandardMaterial color="#677A86" roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
}
