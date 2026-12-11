"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { getMountainHeight, getMountainNormal, fbm } from "./terrainMath";
import { createAlpinePBRTextures } from "./TerrainMaterials";
import { useExpeditionStore } from "@/store/expeditionStore";

interface MountainTerrainProps {
  detailLevel?: "high" | "medium";
}

export function MountainTerrain({ detailLevel = "high" }: MountainTerrainProps) {
  const mode = useExpeditionStore((s) => s.mode);
  const hoveredFace = useExpeditionStore((s) => s.hoveredFace);
  const setHoveredFace = useExpeditionStore((s) => s.setHoveredFace);
  const selectRoute = useExpeditionStore((s) => s.selectRoute);

  const westLightRef = useRef<THREE.PointLight>(null);
  const eastLightRef = useRef<THREE.PointLight>(null);

  const textures = useMemo(() => {
    if (typeof document === "undefined") return null;
    return createAlpinePBRTextures();
  }, []);

  // Build continuous high-resolution mountain geometry with geological slope-blended vertex colors
  const geometry = useMemo(() => {
    const size = 48;
    const segments = detailLevel === "high" ? 210 : 128;
    const geo = new THREE.PlaneGeometry(size, size, segments, segments);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    // Palette colours matched to The Cinematic Ascent & Reference Image 1
    const deepRock = new THREE.Color("#14222B");
    const graniteSlate = new THREE.Color("#324450");
    const glacierShadow = new THREE.Color("#6D8594");
    const alpineSnow = new THREE.Color("#F1EFEA");
    const warmSnowHighlight = new THREE.Color("#FBF6ED");
    const warmRockScree = new THREE.Color("#4B4745");

    const normal = new THREE.Vector3();
    const tmpColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getMountainHeight(x, z);
      pos.setY(i, y);

      getMountainNormal(x, z, normal);
      const slope = 1.0 - normal.y; // 0 = flat, ~1 = sheer vertical cliff
      const altNorm = Math.max(0, Math.min(1, y / 13.8));
      const noiseVar = fbm(x * 0.35, z * 0.35, 3) * 0.14;

      // Snow accumulation threshold: snow sticks on shallower slopes, higher altitudes, & sheltered bowls
      const snowFactor = THREE.MathUtils.smoothstep(
        (1.0 - slope * 2.45) + altNorm * 0.55 + noiseVar,
        0.18,
        0.62
      );

      // Rock color blends deep granite crevices with exposed slate and subtle warm scree on sun-facing rock
      const rockMix = THREE.MathUtils.clamp(altNorm * 0.7 + noiseVar * 2.0, 0, 1);
      tmpColor.copy(deepRock).lerp(graniteSlate, rockMix);
      if (normal.x > 0.15) {
        tmpColor.lerp(warmRockScree, normal.x * 0.32);
      }

      // Snow color shifts between cool glacier shadow on shaded ridges & sunlit alpine snow
      const snowColor = tmpColor
        .clone()
        .copy(glacierShadow)
        .lerp(alpineSnow, THREE.MathUtils.clamp(0.45 + altNorm * 0.45 + normal.y * 0.25, 0, 1));

      if (normal.x > 0.05 && altNorm > 0.35) {
        snowColor.lerp(warmSnowHighlight, Math.min(0.45, normal.x * 0.55));
      }

      tmpColor.lerp(snowColor, snowFactor);

      // Darken base valley floor slightly for cinematic depth
      const valleyFade = THREE.MathUtils.smoothstep(y, -0.5, 2.2);
      tmpColor.multiplyScalar(0.76 + 0.24 * valleyFade);

      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, [detailLevel]);

  // Subtle directional emphasis lighting when hovering/focusing left (Professional) or right (Personal) face
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const westTarget =
      hoveredFace === "professional" || mode === "professional" ? 28 : 4;
    const eastTarget =
      hoveredFace === "personal" || mode === "personal" ? 24 : 4;

    if (westLightRef.current) {
      westLightRef.current.intensity = THREE.MathUtils.lerp(
        westLightRef.current.intensity,
        westTarget,
        dt * 4.5
      );
    }
    if (eastLightRef.current) {
      eastLightRef.current.intensity = THREE.MathUtils.lerp(
        eastLightRef.current.intensity,
        eastTarget,
        dt * 4.5
      );
    }
  });

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (mode !== "landing") return;
    const pt = e.point;
    // Ignore far valley edges; only react on the mountain flanks
    if (pt.y < 1.2 || Math.abs(pt.x) > 13 || pt.z < -6) {
      if (hoveredFace !== null) setHoveredFace(null);
      return;
    }
    if (pt.x < -0.7) {
      if (hoveredFace !== "professional") setHoveredFace("professional");
    } else if (pt.x > 0.7) {
      if (hoveredFace !== "personal") setHoveredFace("personal");
    } else if (hoveredFace !== null) {
      setHoveredFace(null);
    }
  };

  const handlePointerOut = () => {
    if (mode === "landing" && hoveredFace !== null) {
      setHoveredFace(null);
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (mode !== "landing") return;
    e.stopPropagation();
    const pt = e.point;
    if (pt.y < 1.2 || Math.abs(pt.x) > 13) return;
    if (pt.x < -0.7) {
      selectRoute("professional");
    } else if (pt.x > 0.7) {
      selectRoute("personal");
    }
  };

  return (
    <group>
      <mesh
        geometry={geometry}
        receiveShadow
        castShadow
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <meshStandardMaterial
          vertexColors
          roughness={0.86}
          metalness={0.04}
          normalMap={textures?.normalMap ?? null}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          roughnessMap={textures?.roughnessMap ?? null}
          bumpMap={textures?.bumpMap ?? null}
          bumpScale={0.12}
        />
      </mesh>

      {/* Directional face accent lights — warm orange-amber for Professional, cool glacier-blue for Personal */}
      <pointLight
        ref={westLightRef}
        position={[-9.5, 9.0, 7.5]}
        color="#FF944D"
        intensity={4}
        distance={26}
        decay={1.8}
      />
      <pointLight
        ref={eastLightRef}
        position={[9.5, 9.0, 7.5]}
        color="#9CAFB8"
        intensity={4}
        distance={26}
        decay={1.8}
      />
    </group>
  );
}
