"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useExpeditionStore } from "@/store/expeditionStore";

interface CloudPuff {
  x: number;
  y: number;
  z: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  speed: number;
  tint: string;
}

export function CloudSystem({ reduced = false }: { reduced?: boolean }) {
  const reducedMotion = useExpeditionStore((s) => s.reducedMotion);
  const groupRef = useRef<THREE.Group>(null);

  // Soft procedural mist billboard texture (no harsh polygon edges)
  const cloudTex = useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, size, size);

    const drawBlob = (cx: number, cy: number, r: number, alpha: number) => {
      const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
      grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
      grad.addColorStop(0.45, `rgba(245,238,230,${alpha * 0.52})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    };

    drawBlob(128, 128, 108, 0.55);
    drawBlob(88, 134, 72, 0.42);
    drawBlob(168, 136, 76, 0.42);
    drawBlob(124, 102, 66, 0.38);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const clouds = useMemo<CloudPuff[]>(() => {
    const summitVeil: CloudPuff[] = [
      // Delicate atmospheric clouds partially concealing the unexplored summit
      { x: -1.6, y: 13.5, z: -0.2, scaleX: 6.8, scaleY: 2.3, opacity: 0.44, speed: 0.12, tint: "#F3E4D5" },
      { x: 1.8, y: 13.9, z: -0.7, scaleX: 7.4, scaleY: 2.5, opacity: 0.48, speed: 0.09, tint: "#FFD2A1" },
      { x: 0.1, y: 14.3, z: -1.4, scaleX: 8.6, scaleY: 2.8, opacity: 0.42, speed: 0.07, tint: "#EAE6DC" },
      { x: -0.5, y: 13.1, z: 0.4, scaleX: 5.2, scaleY: 1.8, opacity: 0.28, speed: 0.14, tint: "#F8F7F4" },
    ];

    const distantAtmosphere: CloudPuff[] = [
      { x: -12.5, y: 9.8, z: -8.5, scaleX: 16, scaleY: 5.2, opacity: 0.28, speed: 0.08, tint: "#D99B82" },
      { x: 11.8, y: 10.6, z: -9.5, scaleX: 17, scaleY: 5.5, opacity: 0.34, speed: 0.1, tint: "#FFB97A" },
      { x: -9.2, y: 3.4, z: 3.2, scaleX: 10, scaleY: 2.8, opacity: 0.16, speed: 0.11, tint: "#9CAFB8" },
      { x: 9.8, y: 3.8, z: 2.8, scaleX: 11, scaleY: 3.0, opacity: 0.16, speed: 0.09, tint: "#B6C7D1" },
      { x: 0.0, y: 1.2, z: 12.8, scaleX: 18, scaleY: 3.4, opacity: 0.18, speed: 0.06, tint: "#8AA1AE" },
    ];

    return reduced ? summitVeil : [...summitVeil, ...distantAtmosphere];
  }, [reduced]);

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const puff = clouds[idx];
      if (!puff) return;
      // Gentle horizontal wind drift oscillating smoothly so clouds stay in composition
      child.position.x = puff.x + Math.sin(t * puff.speed + idx * 1.7) * 1.45;
      child.position.y = puff.y + Math.cos(t * puff.speed * 0.7 + idx) * 0.18;
    });
  });

  if (!cloudTex) return null;

  return (
    <group ref={groupRef}>
      {clouds.map((c, idx) => (
        <sprite
          key={idx}
          position={[c.x, c.y, c.z]}
          scale={[c.scaleX, c.scaleY, 1]}
        >
          <spriteMaterial
            map={cloudTex}
            color={c.tint}
            transparent
            opacity={c.opacity}
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  );
}
