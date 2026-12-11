"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function SunriseLighting() {
  // Large luminous orange-to-amber sunrise sun disc behind the upper mountain shoulder
  const sunMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColorInner: { value: new THREE.Color("#FFE09B") },
        uColorMid: { value: new THREE.Color("#FFB647") },
        uColorOuter: { value: new THREE.Color("#FF7628") },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform vec3 uColorInner;
        uniform vec3 uColorMid;
        uniform vec3 uColorOuter;
        void main() {
          float dist = length(vUv - vec2(0.5)) * 2.0;
          // Crisp bright solar core + soft sunrise atmospheric corona
          float core = 1.0 - smoothstep(0.28, 0.34, dist);
          float glow = exp(-dist * 2.75) * 0.72;
          vec3 col = mix(uColorOuter, uColorMid, smoothstep(0.95, 0.25, dist));
          col = mix(col, uColorInner, core * 0.85);
          float alpha = clamp(core * 0.98 + glow, 0.0, 1.0);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }, []);

  return (
    <group>
      {/* Warm directional sunrise key light casting crisp alpine shadows */}
      <directionalLight
        position={[18, 17, -10]}
        intensity={3.1}
        color="#FFB86C"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={2}
        shadow-camera-far={65}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={20}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
      />

      {/* Secondary warm front-fill bounce from alpine horizon */}
      <directionalLight
        position={[-12, 10, 18]}
        intensity={0.95}
        color="#DCE6EE"
      />

      {/* Cool glacier-blue sky / deep midnight alpine ground hemisphere light */}
      <hemisphereLight args={["#9DB6C8", "#182B36", 1.15]} />

      {/* Subtle ambient lift so dark granite crags retain geological detail */}
      <ambientLight intensity={0.28} color="#9CAFB8" />

      {/* Monumental sunrise sun disc positioned behind the mountain shoulder */}
      <mesh position={[3.2, 11.4, -22]} material={sunMaterial}>
        <planeGeometry args={[28, 28]} />
      </mesh>
    </group>
  );
}
